const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});
const owner = () => Netlify.env.get("GITHUB_OWNER");
const repo = () => Netlify.env.get("GITHUB_REPO");
const branch = () => Netlify.env.get("GITHUB_BRANCH") || "main";
const token = () => Netlify.env.get("GITHUB_TOKEN");
const secret = () => Netlify.env.get("PUBLISH_API_KEY");

async function github(path, init = {}) {
  const response = await fetch(`https://api.github.com/repos/${owner()}/${repo()}/contents/${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token()}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      ...(init.headers || {})
    }
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok && response.status !== 404) throw new Error(body.message || `GitHub HTTP ${response.status}`);
  return { response, body };
}
const configPath = site => `easy-publish/${site}/site-config.json`;
async function readConfig(site) {
  const { response, body } = await github(configPath(site));
  if (response.status === 404) return { config: {}, sha: null };
  return { config: JSON.parse(Buffer.from(body.content, "base64").toString("utf8")), sha: body.sha };
}
async function writeFile(path, content, message, sha = null) {
  const payload = { message, content: Buffer.from(content).toString("base64"), branch: branch() };
  if (sha) payload.sha = sha;
  const { response, body } = await github(path, { method: "PUT", body: JSON.stringify(payload) });
  if (!response.ok) throw new Error(body.message || `GitHub write failed: ${response.status}`);
  return body;
}
export default async request => {
  if (request.method !== "POST") return json({ ok: false, error: "POST required." }, 405);
  if (!owner() || !repo() || !token()) return json({ ok: false, error: "GitHub environment variables are missing in Netlify." }, 503);
  if (!secret()) return json({ ok: false, error: "PUBLISH_API_KEY is missing in Netlify." }, 503);
  if (request.headers.get("x-admin-key") !== secret()) return json({ ok: false, error: "Admin access denied." }, 401);
  try {
    const input = await request.json();
    const site = String(input.site || "parfaitransit").toLowerCase().replace(/[^a-z0-9-]/g, "");
    if (!site) return json({ ok: false, error: "Invalid site identifier." }, 400);

    if (input.action === "get") {
      const { config } = await readConfig(site);
      return json({ ok: true, config });
    }

    if (input.action === "save") {
      if (!input.config || typeof input.config !== "object" || Array.isArray(input.config))
        return json({ ok: false, error: "Invalid configuration." }, 400);
      const { sha } = await readConfig(site);
      const saved = await writeFile(configPath(site), JSON.stringify(input.config, null, 2), `EASY PUBLISH: update ${site} config`, sha);
      return json({ ok: true, config: input.config, commit: saved.commit?.sha || null });
    }

    if (input.action === "history") {
      const path = configPath(site);
      const response = await fetch(`https://api.github.com/repos/${owner()}/${repo()}/commits?path=${encodeURIComponent(path)}&per_page=20`, {
        headers: { Authorization: `Bearer ${token()}`, Accept: "application/vnd.github+json" }
      });
      const commits = await response.json();
      if (!response.ok) throw new Error(commits.message || "Unable to read history.");
      return json({ ok: true, history: Array.isArray(commits) ? commits.map(c => ({
        id: c.sha, message: c.commit?.message, date: c.commit?.author?.date
      })) : [] });
    }

    if (input.action === "restore") {
      const version = String(input.version || "");
      if (!/^[a-f0-9]{40}$/i.test(version)) return json({ ok: false, error: "Invalid version id." }, 400);
      const path = configPath(site);
      const response = await fetch(`https://api.github.com/repos/${owner()}/${repo()}/contents/${path}?ref=${version}`, {
        headers: { Authorization: `Bearer ${token()}`, Accept: "application/vnd.github+json" }
      });
      const file = await response.json();
      if (!response.ok) throw new Error(file.message || "Version not found.");
      const restored = JSON.parse(Buffer.from(file.content, "base64").toString("utf8"));
      const current = await readConfig(site);
      await writeFile(path, JSON.stringify(restored, null, 2), `EASY PUBLISH: restore ${site} config`, current.sha);
      return json({ ok: true, config: restored });
    }

    if (input.action === "publishMedia") {
      const bytes = Buffer.from(String(input.fileBase64 || ""), "base64");
      if (!bytes.length || bytes.length > 4 * 1024 * 1024)
        return json({ ok: false, error: "Media is empty or exceeds 4 MB." }, 413);
      const mime = String(input.mimeType || "application/octet-stream");
      const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : mime === "video/mp4" ? "mp4" : "jpg";
      const mediaPath = `easy-publish/${site}/media/${Date.now()}.${ext}`;
      const mediaSaved = await writeFile(mediaPath, String(input.fileBase64), `EASY PUBLISH: upload media to ${site}`);
      const indexPath = `easy-publish/${site}/media-index.json`;
      const index = await github(indexPath);
      const entries = index.response.status === 404 ? [] : JSON.parse(Buffer.from(index.body.content, "base64").toString("utf8"));
      entries.unshift({
        path: mediaPath, title: String(input.title || ""), description: String(input.description || ""),
        category: String(input.category || ""), mimeType: mime, createdAt: new Date().toISOString(),
        commit: mediaSaved.commit?.sha || null
      });
      const indexSaved = await writeFile(indexPath, JSON.stringify(entries, null, 2), `EASY PUBLISH: update media index for ${site}`, index.body.sha || null);
      return json({ ok: true, mediaPath, commit: indexSaved.commit?.sha || null,
        note: "Media and index saved to GitHub. Public gallery integration is a separate site update." });
    }

    return json({ ok: false, error: "Unknown action." }, 400);
  } catch (error) {
    return json({ ok: false, error: error.message || "Server error." }, 500);
  }
};
