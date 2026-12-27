/* Gemeinsame Hilfsfunktionen für Index und Einstellungsseite.
   Reihenfolge der Klassenzuordnung: 1. Änderungen auf diesem Gerät (localStorage),
   2. Datei einstellungen.js (gilt für alle), 3. Meta-Angabe der Simulation (katalog.js). */
(function(){
var KEY='physikdigital-einstellungen-v1',KEYA='physikdigital-aufgaben-v1',KEYK='physikdigital-kurzlinks-v1';
function has(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
function fileMap(){return (window.EINSTELLUNGEN&&window.EINSTELLUNGEN.klassen)||{}}
function localMap(){try{var s=localStorage.getItem(KEY);var o=s?JSON.parse(s):null;return o&&typeof o==='object'?o:null}catch(e){return null}}
function fileAuf(){var a=window.EINSTELLUNGEN&&window.EINSTELLUNGEN.aufgaben;return a&&typeof a==='object'?a:{}}
function localAuf(){try{var s=localStorage.getItem(KEYA);var o=s?JSON.parse(s):null;return o&&typeof o==='object'?o:null}catch(e){return null}}
/* Kurzlinks (YOURLS). Zugangsdaten und neue Kurzlinks liegen nur auf diesem Gerät (localStorage).
   Fertige Kurzlinks stehen in einstellungen.js (kurzlinks), die Signatur nie. */
function fileK(){var k=window.EINSTELLUNGEN&&window.EINSTELLUNGEN.kurzlinks;return k&&typeof k==='object'?k:{}}
function localK(){try{var s=localStorage.getItem(KEYK);var o=s?JSON.parse(s):null;return o&&typeof o==='object'?o:{}}catch(e){return {}}}
function slug(t){return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')}
function jsonp(cfg,params){return new Promise(function(res,rej){
 if(!/^https?:\/\//i.test(cfg.api||'')){rej(new Error('Die Adresse der YOURLS-API fehlt oder beginnt nicht mit https://.'));return}
 var cb='pdcb'+Date.now()+Math.floor(Math.random()*1e6),s=document.createElement('script'),p=Object.assign({signature:cfg.sig,format:'jsonp',callback:cb},params),q=[],k,t;
 for(k in p)q.push(encodeURIComponent(k)+'='+encodeURIComponent(p[k]));
 function done(){clearTimeout(t);try{delete window[cb]}catch(e){window[cb]=undefined}if(s.parentNode)s.parentNode.removeChild(s)}
 window[cb]=function(r){done();res(r)};
 s.onerror=function(){done();rej(new Error('Der Kurzlink-Dienst antwortet nicht. Prüfe Adresse, HTTPS und Verbindung.'))};
 t=setTimeout(function(){done();rej(new Error('Zeitüberschreitung beim Kurzlink-Dienst.'))},12000);
 s.src=cfg.api+(cfg.api.indexOf('?')<0?'?':'&')+q.join('&');document.head.appendChild(s)})}
function sortK(a){return a.slice().sort(function(x,y){return x.localeCompare(y,'de',{numeric:true})})}
window.PD={
 KEY:KEY,
 fileMap:fileMap,localMap:localMap,
 saveLocal:function(o){try{if(o&&Object.keys(o).length)localStorage.setItem(KEY,JSON.stringify(o));else localStorage.removeItem(KEY);return true}catch(e){return false}},
 base:function(e){return String(e.klasse||'').split(/[,;\/\s]+/).filter(Boolean)},
 fromFile:function(e){var f=fileMap();return has(f,e.id)?f[e.id].map(String):this.base(e)},
 klassen:function(e){var l=localMap();if(l&&has(l,e.id))return sortK(l[e.id].map(String));return sortK(this.fromFile(e))},
 hasLocal:function(){var l=localMap(),a=localAuf(),k=localK().links;return !!((l&&Object.keys(l).length)||(a&&Object.keys(a).length)||(k&&Object.keys(k).length))},
 fileAuf:fileAuf,localAuf:localAuf,
 kurzFile:fileK,kurzCfg:localK,
 saveKurzCfg:function(o){try{localStorage.setItem(KEYK,JSON.stringify(o));return true}catch(e){return false}},
 kurz:function(key){var l=localK().links;if(l&&has(l,key)&&l[key])return String(l[key]);var f=fileK();return has(f,key)&&f[key]?String(f[key]):''},
 kw:function(cfg,key){return (cfg.prefix||'pd-')+(slug(key)||'alle')},
 kurzTest:function(cfg){return jsonp(cfg,{action:'db-stats'}).then(function(r){if(r&&r.statusCode===200||r&&r['db-stats'])return r['db-stats']||{};throw new Error((r&&r.message)||'Zugang abgelehnt. Prüfe die Signatur.')})},
 /* Ablauf (Plugin YOURLS-Expiry): nach "tage" Tagen leitet der Kurzlink auf "ersatz" um */
 kurzAblauf:function(cfg,keyword,tage,ersatz){var p={action:'expiry',shorturl:keyword,expiry:'clock',age:String(tage),ageMod:'day'};if(ersatz)p.postx=ersatz;
  return jsonp(cfg,p).then(function(r){if(r&&(r.statusCode===200||r.status==='success'||r.expiry||r.message==='success'))return r;throw new Error('Das Ablaufdatum konnte nicht gesetzt werden'+(r&&r.message?' ('+r.message+')':'')+'. Ist das Plugin YOURLS-Expiry aktiv?')})},
 kurzErzeugen:function(cfg,key,url,keyword,title){
  return jsonp(cfg,{action:'shorturl',url:url,keyword:keyword,title:title||''}).then(function(r){
   if(r&&r.shorturl&&(r.status==='success'||r.code==='error:url'))return String(r.shorturl);
   if(r&&r.code==='error:keyword')return jsonp(cfg,{action:'expand',shorturl:keyword}).then(function(x){
    if(x&&x.longurl===url&&x.shorturl)return String(x.shorturl);
    throw new Error('Das Kürzel „'+keyword+'“ ist schon für eine andere Adresse vergeben'+(x&&x.longurl?' ('+x.longurl+')':'')+'.')});
   throw new Error((r&&r.message)||'Unbekannter Fehler des Kurzlink-Dienstes.')})},
 saveAuf:function(o){try{if(o&&Object.keys(o).length)localStorage.setItem(KEYA,JSON.stringify(o));else localStorage.removeItem(KEYA);return true}catch(e){return false}},
 /* Arbeitsaufträge beim Öffnen einblenden? Reihenfolge: einzeln (Gerät, Datei), dann Standard (Gerät, Datei), sonst ja */
 aufStandardFile:function(){var f=fileAuf();return typeof f.standard==='boolean'?f.standard:true},
 aufStandard:function(){var l=localAuf();return l&&typeof l.standard==='boolean'?l.standard:this.aufStandardFile()},
 aufFile:function(e){var f=fileAuf().einzeln;return f&&has(f,e.id)&&typeof f[e.id]==='boolean'?f[e.id]:null},
 aufAn:function(e){var l=localAuf(),z=l&&l.einzeln;if(z&&has(z,e.id)&&typeof z[e.id]==='boolean')return z[e.id];var f=this.aufFile(e);return f===null?this.aufStandard():f}
};
})();
