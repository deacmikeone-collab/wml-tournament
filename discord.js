/* WML: Discord quick-access button + channel menu (shared by every page) */
(function(){
  var G="1412532973101781055", base="https://discord.com/channels/"+G+"/";
  var INV="https://discord.gg/hMggMXh3RA";
  var CH=[
    ["➕","Join WML","New here? Get your invite",INV,1],
    ["💬","General chat","Talk with the league",base+"1412532974171455551"],
    ["📅","WML1 game schedule","Set up your WML1 games",base+"1542368658632998912"],
    ["📅","WML2 game schedule","Set up your WML2 games",base+"1546639357614497953"],
    ["🏆","Tournament registration","Register or pledge",base+"1586588191245209794"],
    ["🏠","WML server","Open the whole server",base.slice(0,-1)]
  ];
  var css=document.createElement("style");
  css.textContent=
  "#wmlDc{position:fixed;left:16px;bottom:16px;z-index:60;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 18px;border-radius:999px;border:2px solid #fff;background:#5865F2;color:#fff;font:700 16px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)}"+
  "#wmlDc:focus-visible,#wmlDcBox a:focus-visible,#wmlDcBox button:focus-visible{outline:3px solid #f6c445;outline-offset:3px}"+
  "#wmlDcBox{border:0;border-radius:18px;padding:0;max-width:420px;width:calc(100% - 32px);background:#10261b;color:#fff;box-shadow:0 10px 40px rgba(0,0,0,.5)}"+
  "#wmlDcBox::backdrop{background:rgba(0,0,0,.6)}"+
  "#wmlDcBox .h{display:flex;justify-content:space-between;align-items:center;padding:16px 18px;border-bottom:1px solid rgba(255,255,255,.15)}"+
  "#wmlDcBox h2{margin:0;font:700 20px system-ui,sans-serif}"+
  "#wmlDcBox .x{min-width:44px;min-height:44px;border:0;border-radius:12px;background:rgba(255,255,255,.12);color:#fff;font-size:22px;cursor:pointer}"+
  "#wmlDcBox ul{list-style:none;margin:0;padding:10px}"+
  "#wmlDcBox a{display:flex;gap:14px;align-items:center;min-height:56px;padding:10px 12px;border-radius:12px;color:#fff;text-decoration:none}"+
  "#wmlDcBox a:hover{background:rgba(255,255,255,.08)}"+
  "#wmlDcBox a.join{background:#f6c445;color:#10261b;margin-bottom:6px}#wmlDcBox a.join small{color:#3a3a1a}#wmlDcBox a.join:hover{background:#ffd35c}"+
  "#wmlDcBox .i{font-size:24px;width:32px;text-align:center}"+
  "#wmlDcBox b{display:block;font-size:17px}#wmlDcBox small{color:#c9d8cf;font-size:14px}"+
  "#wmlDcBox p{margin:0;padding:0 20px 16px;color:#c9d8cf;font-size:14px}"+
  "body{padding-bottom:80px}"+
  "@media print{#wmlDc{display:none}}";
  document.head.appendChild(css);

  var btn=document.createElement("button");
  btn.id="wmlDc";btn.type="button";
  btn.setAttribute("aria-haspopup","dialog");
  btn.innerHTML='<span aria-hidden="true">💬</span> Discord';
  btn.setAttribute("aria-label","Open WML Discord channels");

  var dlg=document.createElement("dialog");
  dlg.id="wmlDcBox";dlg.setAttribute("aria-labelledby","wmlDcT");
  dlg.innerHTML='<div class="h"><h2 id="wmlDcT">WML Discord</h2><button class="x" type="button" aria-label="Close">✕</button></div><ul>'+
    CH.map(function(c){return '<li><a'+(c[4]?' class="join"':'')+' href="'+c[3]+'" target="_blank" rel="noopener"><span class="i" aria-hidden="true">'+c[0]+'</span><span><b>'+c[1]+'</b><small>'+c[2]+'</small></span></a></li>';}).join("")+
    '</ul><p>Opens in the Discord app if it is installed. Channel links work once you are in the server. New owners: tap Join WML first.</p>';

  function open(){ if(dlg.showModal){dlg.showModal();} else {location.href=CH[0][3];} }
  btn.addEventListener("click",function(e){e.stopPropagation();open();});
  btn.addEventListener("pointerdown",function(e){e.stopPropagation();});
  dlg.querySelector(".x").addEventListener("click",function(){dlg.close();btn.focus();});
  dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close();});
  dlg.addEventListener("pointerdown",function(e){e.stopPropagation();});
  dlg.addEventListener("close",function(){btn.focus();});

  function mount(){document.body.appendChild(btn);document.body.appendChild(dlg);
    document.querySelectorAll("[data-discord]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();open();});});}
  if(document.body)mount();else document.addEventListener("DOMContentLoaded",mount);
})();
