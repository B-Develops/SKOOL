(function(){
 const data=window.SKOOL_DATA;
 const user=JSON.parse(sessionStorage.getItem("skoolUser")||"null");
 const pageRole=document.body.dataset.role;
 if(!user && pageRole!=="login"){location.href="login.html";return;}
 if(user && pageRole && pageRole!=="login" && user.role!==pageRole){location.href=user.role+".html";return;}
 window.SKOOL_USER=user;
 window.SKOOL={
  logout(){sessionStorage.removeItem("skoolUser");location.href="login.html";},
  go(id){document.querySelectorAll(".content-section").forEach(s=>s.classList.remove("active"));document.querySelectorAll(".nav a").forEach(a=>a.classList.remove("active"));const sec=document.getElementById(id);if(sec)sec.classList.add("active");const link=document.querySelector(`[data-section="${id}"]`);if(link)link.classList.add("active");const title=document.querySelector("#pageTitle");if(title&&link)title.textContent=link.dataset.label||link.textContent.trim();},
  notify(message){const box=document.getElementById("toast");if(!box)return;box.textContent=message;box.classList.add("show");setTimeout(()=>box.classList.remove("show"),2600);},
  table(rows,cols){return `<div class="table-wrap"><table><thead><tr>${cols.map(c=>`<th>${c.label}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${cols.map(c=>`<td>${c.render?c.render(r[c.key],r):r[c.key]}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;}
 };
 document.addEventListener("DOMContentLoaded",()=>{
  const name=document.getElementById("userName"),title=document.getElementById("userTitle"),initial=document.getElementById("userInitial");
  if(user){if(name)name.textContent=user.name;if(title)title.textContent=user.title;if(initial)initial.textContent=user.name.split(" ").map(x=>x[0]).slice(0,2).join("");}
  document.querySelectorAll("[data-section]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();SKOOL.go(a.dataset.section);document.querySelector(".sidebar")?.classList.remove("open");}));
  document.querySelectorAll("[data-logout]").forEach(b=>b.addEventListener("click",SKOOL.logout));
  document.querySelectorAll("[data-mobile-menu]").forEach(b=>b.addEventListener("click",()=>document.querySelector(".sidebar")?.classList.toggle("open")));
 });
})();
