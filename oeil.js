(function(){
  function ajouterOeil(champ){
    if(champ.dataset.oeil)return;
    champ.dataset.oeil="1";
    const wrap=document.createElement("div");
    wrap.style.cssText="position:relative";
    champ.parentNode.insertBefore(wrap,champ);
    wrap.appendChild(champ);
    champ.style.paddingRight="44px";
    const b=document.createElement("button");
    b.type="button";
    b.textContent="👁";
    b.setAttribute("aria-label","Afficher ou cacher le mot de passe");
    b.style.cssText="position:absolute;right:6px;top:50%;transform:translateY(-50%);width:34px;height:34px;padding:0;border:0;border-radius:50%;background:transparent;font-size:1.1rem;cursor:pointer;color:inherit";
    b.addEventListener("click",function(){
      const voir=champ.type==="password";
      champ.type=voir?"text":"password";
      b.textContent=voir?"🙈":"👁";
    });
    wrap.appendChild(b);
  }
  function tous(){
    document.querySelectorAll('input[type="password"]').forEach(ajouterOeil);
  }
  tous();
  new MutationObserver(tous).observe(document.body,{childList:true,subtree:true});
})();
