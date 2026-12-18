/* Ouvrio Pro : outils partagés (lien de signature, rendu du devis). Aucune donnée n'est envoyée à un serveur : tout tient dans le lien. */
const OV={
  org:'d9e4980a-d422-4f78-8353-82f993e573d0',
  benefit:'c6587090-bee3-4985-92f3-3e792b4b318e',
  checkout:'https://buy.polar.sh/polar_cl_37H50Mf0KJtwbk8COsIdCieRmEIfVhwDHhepe3GDDsr',
  esc:s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
  eur:x=>(+x||0).toLocaleString('fr-FR',{style:'currency',currency:'EUR'}),
  async pack(obj){const s=new Blob([JSON.stringify(obj)]).stream().pipeThrough(new CompressionStream('deflate-raw'));const b=new Uint8Array(await new Response(s).arrayBuffer());let bin='';for(const x of b)bin+=String.fromCharCode(x);return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
  async unpack(str){const bin=atob(str.replace(/-/g,'+').replace(/_/g,'/'));const b=Uint8Array.from(bin,c=>c.charCodeAt(0));const s=new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return JSON.parse(await new Response(s).text())},
  totals(d){const ht=(d.lines||[]).reduce((s,l)=>s+(+l.q||0)*(+l.p||0),0),t=d.e_franchise?0:+d.tva||0,tva=Math.round(ht*t*100)/100,ttc=ht+tva,ac=Math.round(ttc*(+d.acompte||0)*100)/100;return{ht,t,tva,ttc,ac}},
  async validate(key){const r=await fetch('https://api.polar.sh/v1/customer-portal/license-keys/validate',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({key:key.trim(),organization_id:OV.org})});if(r.status===404||r.status===422)return{ok:false,reason:'Clé introuvable. Vérifiez qu\'elle commence par OUVRIO- et qu\'il n\'y a pas d\'espace en trop.'};if(!r.ok)throw new Error('réseau '+r.status);const j=await r.json();const ok=j.status==='granted'&&(!j.expires_at||new Date(j.expires_at)>new Date());return{ok,reason:ok?'':'Cet abonnement n\'est plus actif ('+j.status+').'}}
};
