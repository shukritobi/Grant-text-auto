/* Local artwork, only enabled by the validated importer manifest. */
(()=>{"use strict";
let available=new Set();const pad=n=>String(n).padStart(2,"0");
const path=(cat,stem,id)=>"artwork/"+cat+"/"+stem+(id===undefined?"":"-"+pad(id))+".webp";
function attach(host,file,alt,first=false){
 if(!host||!available.has(file))return null;
 const img=document.createElement("img");img.className="game-art";img.alt=alt;img.loading="lazy";img.decoding="async";img.src=file;
 img.onerror=()=>img.remove();
 if(first)host.prepend(img);else host.append(img);return img
}
function replace(host,file,alt){const img=attach(host,file,alt);if(img){img.addEventListener("load",()=>{for(const e of [...host.children])if(e!==img)e.hidden=true},{once:true});if(img.complete&&img.naturalWidth)for(const e of [...host.children])if(e!==img)e.hidden=true}return img}
globalThis.GTXArt={path,has:p=>available.has(p),attach,replace};
fetch("artwork/manifest.json",{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(m=>{if(m?.count!==318||!Array.isArray(m.assets)||m.assets.length!==318)return;available=new Set(m.assets.map(x=>x.path).filter(p=>/^artwork\/[a-z]+\/[a-z0-9-]+\.webp$/.test(p)));if(available.size===318&&typeof render==="function")render()}).catch(()=>{});
})();