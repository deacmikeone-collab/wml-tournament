/* WML: page colors follow the team of the 1st-place owner (shared by every page) */
(function(){
  var T={ARI:["97233F","FFB612"],ATL:["A71930","A5ACAF"],BAL:["241773","9E7C0C"],BUF:["00338D","C60C30"],CAR:["0085CA","BFC0BF"],
    CHI:["0B162A","C83803"],CIN:["1A1A1A","FB4F14"],CLE:["311D00","FF3C00"],DAL:["041E42","869397"],DEN:["002244","FB4F14"],
    DET:["0076B6","B0B7BC"],GB:["203731","FFB612"],HOU:["03202F","A71930"],IND:["002C5F","A2AAAD"],JAX:["006778","D7A22A"],
    KC:["E31837","FFB81C"],LV:["000000","A5ACAF"],LAC:["0080C6","FFC20E"],LAR:["003594","FFA300"],MIA:["008E97","FC4C02"],
    MIN:["4F2683","FFC62F"],NE:["002244","C60C30"],NO:["101820","D3BC8D"],NYG:["0B2265","A71930"],NYJ:["125740","FFFFFF"],
    PHI:["004C54","A5ACAF"],PIT:["101820","FFB612"],SF:["AA0000","B3995D"],SEA:["002244","69BE28"],TB:["D50A0A","B1BABF"],
    TEN:["0C2340","4B92DB"],WAS:["5A1414","FFB612"]};
  function rgb(h){return [0,2,4].map(function(i){return parseInt(h.substr(i,2),16);});}
  function hex(c){return "#"+c.map(function(v){return ("0"+Math.round(Math.max(0,Math.min(255,v))).toString(16)).slice(-2);}).join("");}
  function lum(c){c=c.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);});return .2126*c[0]+.7152*c[1]+.0722*c[2];}
  function con(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
  function mix(c,t,f){return c.map(function(v,i){return v+(t[i]-v)*f;});}
  var W=[255,255,255],K=[0,0,0],DK=[15,21,18],LT=[246,247,244];
  function fit(c,bg,to,min){for(var f=0;f<=1&&con(c,bg)<min;f+=.05)c=mix(c,to,.05);return c;}
  function colors(ab){
    var t=T[ab];if(!t)return null;
    var p=fit(rgb(t[0]),W,K,5),a=rgb(t[1]);           /* primary: white text stays readable */
    if(con(a,p)<2.2)a=fit(a,p,lum(p)>.2?K:W,2.2);     /* accent must stand out on primary */
    var aDark=fit(a.slice(),DK,W,4.5),pLight=fit(p.slice(),LT,K,4.5);
    return {turf:hex(p),turf2:hex(mix(p,K,.25)),gold:hex(a),pts:"light-dark("+hex(pLight)+","+hex(aDark)+")",glow:"rgba("+a.join(",")+",.6)"};
  }
  function set(c){
    if(!c)return;var r=document.documentElement.style;
    r.setProperty("--turf",c.turf);r.setProperty("--turf2",c.turf2);r.setProperty("--gold",c.gold);r.setProperty("--pts",c.pts);
    var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",c.turf);
  }
  window.WMLTheme={
    apply:function(ab,team){var c=colors(ab);if(!c)return false;set(c);try{localStorage.setItem("wmlTheme",JSON.stringify({ab:ab,team:team}));}catch(e){}return true;},
    names:T
  };
  try{var s=JSON.parse(localStorage.getItem("wmlTheme")||"null");if(s)set(colors(s.ab));}catch(e){}
})();
