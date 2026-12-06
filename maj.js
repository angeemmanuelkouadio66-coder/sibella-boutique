(function(){
  const st=document.createElement("style");
  st.textContent=".reas{display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:700px;margin:26px auto;padding:0 16px;text-align:center}"
   +".reas div{background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.8);border-radius:16px;padding:16px 10px;font-size:.88rem;font-weight:500;box-shadow:0 6px 18px rgba(176,18,91,.1)}"
   +".reas b{display:block;font-size:1.4rem;margin-bottom:4px}";
  document.head.appendChild(st);
  const box=document.createElement("section");
  box.className="reas";
  box.setAttribute("aria-label","Nos engagements");
  box.innerHTML='<div><b>🚗</b>Livraison à Abidjan, par commune</div>'
   +'<div><b>💬</b>Commande simple sur WhatsApp</div>'
   +'<div><b>👠</b>Pointures et couleurs indiquées</div>'
   +'<div><b>📍</b>Cocody Angré 22e</div>';
  const loc=document.querySelector(".loc");
  if(loc)loc.insertAdjacentElement("afterend",box);
})();
