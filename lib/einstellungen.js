/* Gemeinsame Hilfsfunktionen für Index und Einstellungsseite.
   Reihenfolge der Klassenzuordnung: 1. Änderungen auf diesem Gerät (localStorage),
   2. Datei einstellungen.js (gilt für alle), 3. Meta-Angabe der Simulation (katalog.js). */
(function(){
var KEY='physikdigital-einstellungen-v1';
function has(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
function fileMap(){return (window.EINSTELLUNGEN&&window.EINSTELLUNGEN.klassen)||{}}
function localMap(){try{var s=localStorage.getItem(KEY);var o=s?JSON.parse(s):null;return o&&typeof o==='object'?o:null}catch(e){return null}}
function sortK(a){return a.slice().sort(function(x,y){return x.localeCompare(y,'de',{numeric:true})})}
window.PD={
 KEY:KEY,
 fileMap:fileMap,localMap:localMap,
 saveLocal:function(o){try{if(o&&Object.keys(o).length)localStorage.setItem(KEY,JSON.stringify(o));else localStorage.removeItem(KEY);return true}catch(e){return false}},
 base:function(e){return String(e.klasse||'').split(/[,;\/\s]+/).filter(Boolean)},
 fromFile:function(e){var f=fileMap();return has(f,e.id)?f[e.id].map(String):this.base(e)},
 klassen:function(e){var l=localMap();if(l&&has(l,e.id))return sortK(l[e.id].map(String));return sortK(this.fromFile(e))},
 hasLocal:function(){var l=localMap();return !!(l&&Object.keys(l).length)}
};
})();
