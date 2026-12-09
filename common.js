(function(){
  let lang=localStorage.getItem("lang")||"ar";
  function apply(){
    document.documentElement.lang=lang; document.documentElement.dir=lang==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-ar]").forEach(e=>{ const v=e.getAttribute("data-"+lang)||e.getAttribute("data-ar"); if(e.tagName==="INPUT"&&e.placeholder!==undefined&&e.hasAttribute("data-ph")) e.placeholder=v; else e.innerHTML=v; });
    const b=document.getElementById("lang"); if(b) b.textContent=lang==="ar"?"English":"عربي";
    document.dispatchEvent(new CustomEvent("langchange",{detail:lang}));
  }
  window.L=()=>lang;
  window.setLang=l=>{lang=l;localStorage.setItem("lang",l);apply();};
  document.addEventListener("DOMContentLoaded",()=>{ const b=document.getElementById("lang"); if(b) b.onclick=()=>setLang(lang==="ar"?"en":"ar"); apply(); });
  window.fmt=n=>Number(n).toLocaleString(lang==="ar"?"ar-EG":"en-US");
  window.b64e=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  window.b64d=s=>JSON.parse(decodeURIComponent(escape(atob(s))));
})();
