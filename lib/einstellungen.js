/* Gemeinsame Hilfsfunktionen für Index und Einstellungsseite.
   Reihenfolge der Klassenzuordnung: 1. Änderungen auf diesem Gerät (localStorage),
   2. Datei einstellungen.js (gilt für alle), 3. Meta-Angabe der Simulation (katalog.js). */
(function(){
var KEY='physikdigital-einstellungen-v1',KEYA='physikdigital-aufgaben-v1';
function has(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
function fileMap(){return (window.EINSTELLUNGEN&&window.EINSTELLUNGEN.klassen)||{}}
function localMap(){try{var s=localStorage.getItem(KEY);var o=s?JSON.parse(s):null;return o&&typeof o==='object'?o:null}catch(e){return null}}
function fileAuf(){var a=window.EINSTELLUNGEN&&window.EINSTELLUNGEN.aufgaben;return a&&typeof a==='object'?a:{}}
function localAuf(){try{var s=localStorage.getItem(KEYA);var o=s?JSON.parse(s):null;return o&&typeof o==='object'?o:null}catch(e){return null}}
function sortK(a){return a.slice().sort(function(x,y){return x.localeCompare(y,'de',{numeric:true})})}
window.PD={
 KEY:KEY,
 fileMap:fileMap,localMap:localMap,
 saveLocal:function(o){try{if(o&&Object.keys(o).length)localStorage.setItem(KEY,JSON.stringify(o));else localStorage.removeItem(KEY);return true}catch(e){return false}},
 base:function(e){return String(e.klasse||'').split(/[,;\/\s]+/).filter(Boolean)},
 fromFile:function(e){var f=fileMap();return has(f,e.id)?f[e.id].map(String):this.base(e)},
 klassen:function(e){var l=localMap();if(l&&has(l,e.id))return sortK(l[e.id].map(String));return sortK(this.fromFile(e))},
 hasLocal:function(){var l=localMap(),a=localAuf();return !!((l&&Object.keys(l).length)||(a&&Object.keys(a).length))},
 fileAuf:fileAuf,localAuf:localAuf,
 saveAuf:function(o){try{if(o&&Object.keys(o).length)localStorage.setItem(KEYA,JSON.stringify(o));else localStorage.removeItem(KEYA);return true}catch(e){return false}},
 /* Arbeitsaufträge beim Öffnen einblenden? Reihenfolge: einzeln (Gerät, Datei), dann Standard (Gerät, Datei), sonst ja */
 aufStandardFile:function(){var f=fileAuf();return typeof f.standard==='boolean'?f.standard:true},
 aufStandard:function(){var l=localAuf();return l&&typeof l.standard==='boolean'?l.standard:this.aufStandardFile()},
 aufFile:function(e){var f=fileAuf().einzeln;return f&&has(f,e.id)&&typeof f[e.id]==='boolean'?f[e.id]:null},
 aufAn:function(e){var l=localAuf(),z=l&&l.einzeln;if(z&&has(z,e.id)&&typeof z[e.id]==='boolean')return z[e.id];var f=this.aufFile(e);return f===null?this.aufStandard():f}
};
})();
