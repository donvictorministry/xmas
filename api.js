/* DV Christmas Card - api.js: backend calls (text/plain POST, no preflight) and IndexedDB storage */
'use strict';
/* ===== IndexedDB: reply state and offline queue ===== */
var dbp=null;
function dvIdbOpen(){if(!dbp)dbp=new Promise(function(res,rej){try{var r=indexedDB.open('dvCard',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej()}}catch(e){rej()}});return dbp}
function dvIdb(op,k,v){return dvIdbOpen().then(function(db){return new Promise(function(res,rej){var t=db.transaction('kv',op==='get'||op==='keys'?'readonly':'readwrite'),s=t.objectStore('kv'),q=op==='get'?s.get(k):op==='set'?s.put(v,k):op==='del'?s.delete(k):s.getAllKeys();q.onsuccess=function(){res(q.result)};q.onerror=function(){rej()}})}).catch(function(){return null})}

/* ===== Backend (text/plain POST, no preflight) ===== */
async function dvPost(x){
  if(!DV_CFG.api)return{ok:false,code:'NET'};
  try{var f=await fetch(DV_CFG.api,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(x),redirect:'follow'});return JSON.parse(await f.text())}
  catch(e){return{ok:false,code:'NET'}}
}
