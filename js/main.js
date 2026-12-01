const COMPANY_EMAIL="info@parfaitransit.com"; // À confirmer avant publication
const WHATSAPP_NUMBER="971557736803";
const PHONE_NUMBER="+971568689788";
const translations={
fr:{home:"Accueil",about:"À propos",buy:"Achat de véhicules",transport:"Transport international",customs:"Transit et douane",gallery:"Nos réalisations",contact:"Contact",heroTitle:"Vos véhicules,<br><em>de l'achat à la livraison.</em>",heroText:"Achat de véhicules fiables, transport international sécurisé, transit et dédouanement simplifié vers la RDC, le Gabon, la Tanzanie, le Kenya et d'autres pays.",whatsapp:"Discuter sur WhatsApp",call:"Nous appeler",corridors:"Nos corridors <em>de transport internationaux</em>",andMore:"et autres pays",services:"Nos <em>services</em>",buyText:"Nous vous accompagnons dans la recherche et l'achat de véhicules adaptés à vos besoins et à votre budget.",transportText:"Transport maritime et aérien fiable et sécurisé depuis Dubai, la Corée du Sud, la Chine, le Japon et les États-Unis.",customsText:"Gestion du transit, des formalités douanières et du dédouanement dans les pays de destination.",gallerySub:"Véhicules, expéditions et opérations en images et vidéos",aboutTitle:"Votre partenaire, <em>à chaque étape.</em>",aboutText:"PARFAITRANSIT accompagne particuliers et professionnels dans leurs projets d'achat de véhicules et de transport international. Depuis Dubai et nos corridors partenaires, nous facilitons chaque étape, de la recherche à la livraison.",mission:"Notre mission",missionText:"Rendre l'achat et l'expédition plus simples, transparents et fiables.",vision:"Notre vision",visionText:"Relier les marchés internationaux aux clients en Afrique et ailleurs.",values:"Nos valeurs",valuesText:"Confiance, rigueur, disponibilité et accompagnement personnalisé.",ctaTitle:"Un projet d'achat ou de transport ?",ctaText:"Parlons de votre besoin. Notre équipe est disponible pour vous accompagner.",contactUs:"Contactez-nous",contactTitle:"Parlons de <em>votre projet.</em>",contactText:"Décrivez-nous votre besoin. Nous vous répondrons sur WhatsApp.",always:"Disponible 24h/24 et 7j/7",office:"Bureau : lundi – vendredi (horaires à confirmer)",name:"Nom complet",destination:"Pays de destination",vehicle:"Véhicule recherché",message:"Votre message",send:"Envoyer sur WhatsApp ↗",privacy:"Le formulaire ouvre WhatsApp avec votre message prérempli.",confirm:"Horaires à confirmer",rights:"Tous droits réservés."},
en:{home:"Home",about:"About us",buy:"Vehicle purchase",transport:"International transport",customs:"Transit & customs",gallery:"Our work",contact:"Contact",heroTitle:"Your vehicles,<br><em>from purchase to delivery.</em>",heroText:"Reliable vehicle sourcing, secure international shipping, transit and simplified customs clearance to DRC, Gabon, Tanzania, Kenya and other destinations.",whatsapp:"Chat on WhatsApp",call:"Call us",corridors:"Our international <em>shipping corridors</em>",andMore:"and other destinations",services:"Our <em>services</em>",buyText:"We help you find and purchase vehicles tailored to your needs and budget.",transportText:"Reliable and secure sea and air freight from Dubai, South Korea, China, Japan and the United States.",customsText:"Transit management, customs formalities and clearance in destination countries.",gallerySub:"Vehicles, shipments and operations in photos and videos",aboutTitle:"Your partner, <em>at every step.</em>",aboutText:"PARFAITRANSIT supports individuals and businesses with vehicle sourcing and international shipping. From Dubai and our partner corridors, we make every step easier, from search to delivery.",mission:"Our mission",missionText:"Make vehicle sourcing and shipping simpler, clearer and more reliable.",vision:"Our vision",visionText:"Connect international markets with customers across Africa and beyond.",values:"Our values",valuesText:"Trust, precision, availability and personal support.",ctaTitle:"Planning a purchase or shipment?",ctaText:"Tell us what you need. Our team is ready to assist.",contactUs:"Contact us",contactTitle:"Let's discuss <em>your project.</em>",contactText:"Tell us about your needs. We will reply on WhatsApp.",always:"Available 24/7",office:"Office: Monday – Friday (hours to be confirmed)",name:"Full name",destination:"Destination country",vehicle:"Vehicle of interest",message:"Your message",send:"Send on WhatsApp ↗",privacy:"This form opens WhatsApp with your message pre-filled.",confirm:"Hours to be confirmed",rights:"All rights reserved."}};
let lang=localStorage.getItem("pt-lang")||"fr";
function setLang(next){lang=next;localStorage.setItem("pt-lang",lang);document.documentElement.lang=lang;document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(translations[lang][k])el.innerHTML=translations[lang][k]});document.getElementById("langToggle").innerHTML=lang==="fr"?"FR <i></i> EN":"EN <i></i> FR";document.title=lang==="fr"?"PARFAITRANSIT | Achats véhicules, transport & douane":"PARFAITRANSIT | Vehicle sourcing, shipping & customs";document.querySelector('meta[name="description"]').content=lang==="fr"?"Achat de véhicules, transport international, transit et douane depuis Dubai.":"Vehicle sourcing, international shipping, transit and customs from Dubai."}
document.getElementById("langToggle").addEventListener("click",()=>setLang(lang==="fr"?"en":"fr"));setLang(lang);
const burger=document.getElementById("burger"),nav=document.getElementById("nav");burger.addEventListener("click",()=>{const open=nav.classList.toggle("open");burger.setAttribute("aria-expanded",String(open));burger.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");burger.setAttribute("aria-expanded","false");burger.textContent="☰"}));
document.getElementById("year").textContent=new Date().getFullYear();
const track=document.getElementById("vehicleTrack");const prevButton=document.getElementById("prev");const nextButton=document.getElementById("next");if(track&&prevButton&&nextButton){prevButton.addEventListener("click",()=>track.scrollBy({left:-track.clientWidth*.7,behavior:"smooth"}));nextButton.addEventListener("click",()=>track.scrollBy({left:track.clientWidth*.7,behavior:"smooth"}));}
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);const msg=(lang==="fr"?"Bonjour PARFAITRANSIT, je souhaite avoir des informations.":"Hello PARFAITRANSIT, I would like more information.")+"\n"+(lang==="fr"?"Nom":"Name")+": "+d.get("name")+"\n"+(lang==="fr"?"Destination":"Destination")+": "+d.get("destination")+"\n"+(lang==="fr"?"Véhicule recherché":"Vehicle of interest")+": "+(d.get("vehicle")||"—")+"\n"+(lang==="fr"?"Message":"Message")+": "+d.get("message")+"\n"+(COMPANY_EMAIL?"Email: "+COMPANY_EMAIL:"");window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg),"_blank","noopener")});
/* Real photo and video library — show the 3 latest photos and 3 latest videos first */
(function(){
 const data=window.PT_MEDIA||{photos:[],videos:[]};
 const grid=document.getElementById('mediaGrid');
 if(!grid)return;
 const photos=[...(data.photos||[])].slice(-3).reverse();
 const videos=[...(data.videos||[])].slice(-3).reverse();
 const latest=[...photos,...videos];
 const all=[...(data.photos||[])].reverse().concat([...(data.videos||[])].reverse());
 if(!all.length){
  const empty=document.createElement('p');
  empty.className='media-note';
  empty.textContent='Les photos et vidéos réelles seront affichées ici dès que les archives seront ajoutées au dépôt.';
  grid.appendChild(empty);return;
 }
 let expanded=false;
 const more=document.getElementById('mediaShowMore');
 function render(){
  grid.innerHTML='';
  const visible=expanded?all:latest;
  visible.forEach(item=>{
   const card=document.createElement('article');
   card.className='media-card';
   card.dataset.category=item.category;
   card.dataset.type=item.type;
   const visual=document.createElement('div');visual.className='media-visual';
   if(item.type==='video'){
    const v=document.createElement('video');v.controls=true;v.preload='none';v.playsInline=true;v.poster=item.poster;
    const source=document.createElement('source');source.src=item.src;source.type='video/mp4';v.appendChild(source);visual.appendChild(v);
   }else{
    const img=document.createElement('img');img.src=item.src;img.alt=item.title;img.loading='lazy';visual.appendChild(img);
   }
   const tag=document.createElement('span');tag.className='media-type';tag.textContent=item.type==='video'?'VIDÉO':'PHOTO';visual.appendChild(tag);
   const title=document.createElement('h3');title.textContent=item.title;card.append(visual,title);grid.appendChild(card);
  });
  if(more){
   more.hidden=all.length<=latest.length;
   more.textContent=expanded?'Voir moins':'Voir plus';
   more.setAttribute('aria-expanded',String(expanded));
  }
 }
 if(more)more.addEventListener('click',()=>{expanded=!expanded;render();});
 render();
 document.querySelectorAll('.media-filter').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.media-filter').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const filter=btn.dataset.filter;
  grid.querySelectorAll('.media-card').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter});
 }));
})();

/* Structured quote request: no database or paid form service required */
const quoteForm=document.getElementById("quoteForm");
if(quoteForm){quoteForm.addEventListener("submit",e=>{e.preventDefault();if(!quoteForm.reportValidity())return;const d=new FormData(quoteForm);const labels={name:"Nom",phone:"Téléphone / WhatsApp",service:"Service demandé",origin:"Départ",destination:"Destination",item:"Véhicule / marchandises",quantity:"Quantité",budget:"Budget indicatif",details:"Détails"};const lines=["DEMANDE DE DEVIS — PARFAITRANSIT",""];for(const key of Object.keys(labels)){const value=(d.get(key)||"").toString().trim();if(value)lines.push(labels[key]+": "+value)}lines.push("","Merci de me transmettre un devis détaillé.");window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener")})}
