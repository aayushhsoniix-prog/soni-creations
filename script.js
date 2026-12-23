/* SONI CREATIONS — browser-storage starter.
   Change ADMIN_PASSWORD before using. This front-end password is NOT secure for a public production site.
   Bookings and edits are stored only in this browser (localStorage). Add a backend for shared bookings. */
const ADMIN_PASSWORD = "ChangeMe123!";
const KEYS = {services:"sc_services_v1", portfolio:"sc_portfolio_v1", bookings:"sc_bookings_v1"};
const defaultServices = [
 {id:"edit-basic",name:"Basic Reel Editing",price:199,description:"Clean cuts, music sync and captions for a crisp social-ready reel.",icon:"✂"},
 {id:"edit-cinematic",name:"Cinematic Reel Editing",price:399,description:"Colour grading, transitions and a polished cinematic finish.",icon:"◈"},
 {id:"edit-advanced",name:"Advanced Reel Editing",price:699,description:"Detailed storytelling, effects, sound design and premium finishing.",icon:"▣"},
 {id:"shoot",name:"Professional Reel Shoot",price:999,description:"A planned shoot session to capture content that feels like you.",icon:"◉"},
 {id:"shoot-edit",name:"Shoot + Edit Package",price:1499,description:"From filming to final edit — one complete content package.",icon:"✦"},
 {id:"promotion",name:"Business / Brand Promotion",price:1999,description:"Creative promotional reel for a product, service or local business.",icon:"↗"}
];
const defaultPortfolio = [
 {id:"work-1",title:"Cinematic Visual",category:"REEL EDITING",image:""},
 {id:"work-2",title:"Creator Story",category:"CONTENT SHOOT",image:""},
 {id:"work-3",title:"Brand Spotlight",category:"PROMOTION",image:""}
];
const read=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key));return Array.isArray(v)?v:fallback}catch{return fallback}};
const save=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
let services=read(KEYS.services,defaultServices), portfolio=read(KEYS.portfolio,defaultPortfolio), bookings=read(KEYS.bookings,[]);
const money=n=>"₹"+Number(n||0).toLocaleString("en-IN");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const serviceById=id=>services.find(s=>s.id===id);
function renderServices(){
 document.getElementById("serviceCards").innerHTML=services.slice(0,3).map((s,i)=>`<article class="service-card"><div class="service-icon">${esc(s.icon||"✦")}</div><small>0${i+1} / SERVICE</small><h3>${esc(s.name)}</h3><p>${esc(s.description||"Creative service tailored to your project.")}</p><div class="service-price">FROM <span>${money(s.price)}</span></div><a class="card-arrow" href="#book" aria-label="Book ${esc(s.name)}">↗</a></article>`).join("");
 document.getElementById("priceList").innerHTML=services.map((s,i)=>`<div class="price-row"><span class="price-number">0${i+1}</span><div><h3>${esc(s.name)}</h3><p>Starting price • Final quote depends on project scope</p></div><div class="price-amount">${money(s.price)} <small> onwards</small></div><a class="price-book" href="#book">BOOK ↗</a></div>`).join("");
 document.getElementById("bookingService").innerHTML='<option value="">Choose a service</option>'+services.map(s=>`<option value="${esc(s.id)}">${esc(s.name)} — from ${money(s.price)}</option>`).join("");
}
function renderPortfolio(){
 document.getElementById("portfolioGrid").innerHTML=portfolio.map(p=>`<article class="work-card" ${p.image?`style="background-image:linear-gradient(0deg,#08080beF,transparent 75%),url('${esc(p.image)}')"`:""}><div class="work-info"><small>${esc(p.category)}</small><h3>${esc(p.title)}</h3></div></article>`).join("")||'<div class="empty-state">Portfolio items will appear here.</div>';
}
function renderAdmin(){
 document.getElementById("adminBookings").innerHTML=bookings.length?bookings.slice().reverse().map(b=>`<article class="booking-item"><strong>${esc(b.name)} — ${esc(b.serviceName)}</strong><p>${esc(b.phone)} ${b.email?" • "+esc(b.email):""}<br>${esc(b.date)} • ${esc(b.time)}<br>${esc(b.details||"No extra project details.")}<br><span style="color:${b.status==="Confirmed"?"#7bd99a":"#f3b66d"}">Status: ${esc(b.status||"Pending")}</span></p><div class="item-actions"><button data-status="${esc(b.id)}" data-value="Confirmed">Mark confirmed</button><button data-status="${esc(b.id)}" data-value="Completed">Mark completed</button><button class="danger-btn" data-delete-booking="${esc(b.id)}">Delete</button></div></article>`).join(""):'<div class="empty-state">No booking requests yet. New requests submitted in this browser will appear here.</div>';
 document.getElementById("adminServices").innerHTML=services.map(s=>`<div class="editable-item" data-service="${esc(s.id)}"><label>Service name<input data-field="name" value="${esc(s.name)}"></label><label>Price (₹)<input data-field="price" type="number" min="0" value="${Number(s.price)}"></label><div class="item-actions"><button data-save-service="${esc(s.id)}">Save</button><button class="danger-btn" data-delete-service="${esc(s.id)}">Delete</button></div></div>`).join("");
 document.getElementById("adminPortfolio").innerHTML=portfolio.map(p=>`<div class="portfolio-admin-item"><div><strong>${esc(p.title)}</strong><br><span>${esc(p.category)}</span></div><button class="danger-btn" data-delete-portfolio="${esc(p.id)}">Delete</button></div>`).join("")||'<div class="empty-state">No portfolio cards yet.</div>';
}
function refresh(){renderServices();renderPortfolio();renderAdmin()}
document.getElementById("year").textContent=new Date().getFullYear();
const dateInput=document.getElementById("bookingDate");dateInput.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
refresh();
document.getElementById("bookingForm").addEventListener("submit",e=>{
 e.preventDefault();const form=e.currentTarget,data=Object.fromEntries(new FormData(form).entries()),svc=serviceById(data.service);
 if(!svc){return}
 const booking={...data,id:"SC"+Date.now(),serviceName:svc.name,startingPrice:svc.price,status:"Pending",createdAt:new Date().toISOString()};
 bookings.push(booking);save(KEYS.bookings,bookings);form.reset();
 document.getElementById("formMessage").textContent="Request saved in this browser. This is not a confirmed appointment. Please contact the studio to confirm.";
});
const modal=document.getElementById("adminModal");
function openModal(){modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";document.getElementById("loginMessage").textContent=""}
document.getElementById("adminOpen").onclick=openModal;document.getElementById("adminClose").onclick=closeModal;
modal.addEventListener("click",e=>{if(e.target.dataset.close)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
document.getElementById("loginForm").addEventListener("submit",e=>{
 e.preventDefault();if(document.getElementById("adminPassword").value!==ADMIN_PASSWORD){document.getElementById("loginMessage").textContent="Incorrect password.";return}
 document.getElementById("adminLoginView").hidden=true;document.getElementById("dashboardView").hidden=false;renderAdmin();
});
document.getElementById("logoutBtn").onclick=()=>{document.getElementById("dashboardView").hidden=true;document.getElementById("adminLoginView").hidden=false;document.getElementById("adminPassword").value=""};
document.querySelector(".admin-tabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(!b)return;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".tab-content").forEach(x=>x.hidden=x.id!=="tab-"+b.dataset.tab)});
document.getElementById("dashboardView").addEventListener("click",e=>{
 const t=e.target;
 if(t.dataset.status){const b=bookings.find(x=>x.id===t.dataset.status);if(b){b.status=t.dataset.value;save(KEYS.bookings,bookings);renderAdmin()}}
 if(t.dataset.deleteBooking){bookings=bookings.filter(x=>x.id!==t.dataset.deleteBooking);save(KEYS.bookings,bookings);renderAdmin()}
 if(t.dataset.deleteService){services=services.filter(x=>x.id!==t.dataset.deleteService);save(KEYS.services,services);refresh()}
 if(t.dataset.saveService){const wrap=t.closest(".editable-item"),s=services.find(x=>x.id===t.dataset.saveService);if(s){s.name=wrap.querySelector('[data-field="name"]').value.trim()||s.name;s.price=Math.max(0,Number(wrap.querySelector('[data-field="price"]').value)||0);save(KEYS.services,services);refresh()}}
 if(t.dataset.deletePortfolio){portfolio=portfolio.filter(x=>x.id!==t.dataset.deletePortfolio);save(KEYS.portfolio,portfolio);refresh()}
});
document.getElementById("addServiceForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));services.push({id:"svc"+Date.now(),name:d.name.trim(),price:Math.max(0,Number(d.price)),description:"A creative service tailored to your project.",icon:"✦"});save(KEYS.services,services);e.currentTarget.reset();refresh()});
document.getElementById("addPortfolioForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));portfolio.push({id:"p"+Date.now(),title:d.title.trim(),category:d.category.trim(),image:d.image.trim()});save(KEYS.portfolio,portfolio);e.currentTarget.reset();refresh()});
document.getElementById("exportBookings").onclick=()=>{
 if(!bookings.length){alert("There are no bookings to export yet.");return}
 const cols=["name","phone","email","serviceName","startingPrice","date","time","details","status","createdAt"];
 const csv=[cols.join(","),...bookings.map(b=>cols.map(k=>'"'+String(b[k]??"").replace(/"/g,'""')+'"').join(","))].join("\n");
 const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const a=document.createElement("a");a.href=url;a.download="soni-creations-bookings.csv";a.click();URL.revokeObjectURL(url);
};
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("open");
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
