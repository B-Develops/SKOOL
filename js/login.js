document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("loginForm"),error=document.getElementById("loginError");
 if(!form)return;
 form.addEventListener("submit",e=>{
  e.preventDefault();
  const email=document.getElementById("email").value.trim().toLowerCase();
  const password=document.getElementById("password").value;
  const account=window.SKOOL_DATA.accounts[email];
  if(!account || password!=="Skool123!"){
   error.textContent="That email or password is not recognised. Use one of the four demo accounts.";error.style.display="block";return;
  }
  sessionStorage.setItem("skoolUser",JSON.stringify({...account,email}));
  const base=location.pathname.includes("/joint/")?"../html/":"";
  location.href=base+account.role+".html";
 });
});
