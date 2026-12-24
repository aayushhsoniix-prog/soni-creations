// Demo-only admin password. Change this before sharing the site.
let ADMIN_PASSWORD = "VENUE SX ";
const $ = (id) => document.getElementById(id);
const get = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const set = (key, value) => localStorage.setItem(key, JSON.stringify(value));
let projects = get("sc_projects", []);
let requests = get("sc_requests", []);
let visits = Number(localStorage.getItem("sc_visits") || 0) + 1;
localStorage.setItem("sc_visits", String(visits));
$("year").textContent = new Date().getFullYear();
$("visitorCount").textContent = visits;
$("viewCount").textContent = visits;
$("requestCount").textContent = requests.length;

$("menuBtn").addEventListener("click", () => $("navLinks").classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach(a => a.addEventListener("click", () => $("navLinks").classList.remove("open")));
document.querySelectorAll(".choose").forEach(b => b.addEventListener("click", () => { $("serviceSelect").value = b.dataset.service; location.hash = "#booking"; }));

function renderProjects(filter="All") {
  const list = filter === "All" ? projects : projects.filter(p => p.category === filter);
  $("portfolioGrid").innerHTML = list.length ? list.map((p,i) => `<article class="project">${p.image ? `<img src="${escapeAttr(p.image)}" alt="">` : `<div class="project-placeholder"></div>`}<div class="project-body"><small>${escapeHtml(p.category)}</small><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description || "")}</p>${p.link ? `<a class="text-btn" href="${escapeAttr(p.link)}" target="_blank" rel="noopener">View project ↗</a>` : ""}</div></article>`).join("") : `<div class="empty">No projects in this category yet. Add real work through Admin.</div>`;
  $("adminProjects").innerHTML = projects.map((p,i)=>`<div class="admin-project"><b>${escapeHtml(p.title)}</b> · ${escapeHtml(p.category)} <button class="text-btn" data-delete-project="${i}">Delete</button></div>`).join("");
  document.querySelectorAll("[data-delete-project]").forEach(b=>b.addEventListener("click",()=>{projects.splice(Number(b.dataset.deleteProject),1);set("sc_projects",projects);renderProjects(document.querySelector("#filters .active").dataset.filter);}));
}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s=""){return escapeHtml(s);}
renderProjects();
document.querySelectorAll("#filters button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("#filters button").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProjects(b.dataset.filter);}));

$("#bookingForm").addEventListener("submit", e => {
  e.preventDefault();

  const data = Object.fromEntries(
    new FormData(e.target).entries()
  );

  data.created = new Date().toISOString();

  requests.push(data);
  set("sc_requests", requests);

  $("#requestCount").textContent = requests.length;

  const message =
    "Hello SONI CREATIONS! 💙 I want to book a service.\n\n" +
    Object.entries(data)
      .filter(([key]) => key !== "created")
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");

  navigator.clipboard.writeText(message).catch(() => {});

  window.open("https://ig.me/m/aayushsoniix", "_blank");

  $("#formStatus").textContent =
    "Booking details copied! Paste them in our Instagram DM.";

  e.target.reset();
});
});
$("adminOpen").onclick=()=>{$("adminModal").classList.remove("hidden");};
$("adminClose").onclick=()=>{$("adminModal").classList.add("hidden");};
$("loginBtn").onclick=()=>{if($("adminPassword").value===ADMIN_PASSWORD){$("adminLogin").classList.add("hidden");$("adminApp").classList.remove("hidden");renderRequests();}else alert("Incorrect password.");};
document.querySelectorAll(".admin-tabs button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".admin-tabs button").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.querySelectorAll(".tab-pane").forEach(x=>x.classList.add("hidden"));$("tab-"+b.dataset.tab).classList.remove("hidden");});
$("addProject").onclick=()=>{const title=$("projectTitle").value.trim();if(!title){alert("Enter a project title.");return;}projects.push({title,category:$("projectCategory").value,image:$("projectImage").value.trim(),link:$("projectLink").value.trim(),description:$("projectDescription").value.trim()});set("sc_projects",projects);$("projectTitle").value=$("projectImage").value=$("projectLink").value=$("projectDescription").value="";renderProjects(document.querySelector("#filters .active").dataset.filter);};
function renderRequests(){$("adminRequests").innerHTML=requests.length?requests.map((r,i)=>`<div class="admin-request"><b>${escapeHtml(r.name)}</b> · ${escapeHtml(r.service)}<p>${escapeHtml(r.contact)} · ${escapeHtml(r.budget)}</p><p>${escapeHtml(r.details)}</p><small>${escapeHtml(r.created)}</small> <button class="text-btn" data-delete-request="${i}">Delete</button></div>`).join(""):"<p>No requests saved in this browser yet.</p>";document.querySelectorAll("[data-delete-request]").forEach(b=>b.onclick=()=>{requests.splice(Number(b.dataset.deleteRequest),1);set("sc_requests",requests);$("requestCount").textContent=requests.length;renderRequests();});}
$("exportRequests").onclick=()=>{const rows=[["Name","Contact","Service","Budget","Details","Reference","Created"],...requests.map(r=>[r.name,r.contact,r.service,r.budget,r.details,r.reference,r.created])];const csv=rows.map(row=>row.map(v=>`"${String(v||"").replace(/"/g,'""')}"`).join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="soni-creations-requests.csv";a.click();URL.revokeObjectURL(a.href);};
$("clearRequests").onclick=()=>{if(confirm("Clear all requests saved in this browser?")){requests=[];set("sc_requests",requests);$("requestCount").textContent=0;renderRequests();}};
$("changePassword").onclick=()=>{const p=$("newPassword").value;if(p.length<8){alert("Use at least 8 characters.");return;}ADMIN_PASSWORD=p;$("newPassword").value="";alert("Password changed for this browser session. Update script.js too if you want it to persist after reload.");};
