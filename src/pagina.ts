export const pageHTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1933 — Pickling Lab</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 10% -10%,#f472b638,transparent),radial-gradient(820px 520px at 112% 112%,#4ade802e,transparent),#070b14;color:#eef4fb}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#dbe7f3;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#f472b6,#4ade80);color:#0a0e16}
h1{font-size:clamp(30px,5vw,52px);margin:18px 0 4px;line-height:1.08}.sub{color:#a9bccd;max-width:780px;line-height:1.55}
.layout{display:grid;gap:18px;margin-top:20px;grid-template-columns:.85fr 1.15fr}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);min-width:0}
.hero{background:linear-gradient(150deg,#f472b624,rgba(255,255,255,.04) 55%)}
.hero svg{width:100%;height:auto;display:block}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
label{display:flex;flex-direction:column;gap:6px;color:#a9bccd;font-size:13px;text-transform:uppercase;letter-spacing:.06em;min-width:0}
input,select{border-radius:14px;border:1px solid rgba(255,255,255,.22);background:#050a12;color:#eef4fb;padding:12px;font-size:16px;min-width:0;width:100%}
.btn{border:0;border-radius:999px;padding:13px 26px;font-weight:800;background:linear-gradient(90deg,#f472b6,#4ade80);color:#0a0e16;cursor:pointer;margin-top:16px;font-size:16px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:18px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px;min-width:0}
.kpi b{font-size:32px;display:block;overflow-wrap:anywhere}.kpi span{color:#a9bccd;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px;border-left:6px solid #f472b6}
.row.warn{border-left-color:#f87171}.row b{overflow-wrap:anywhere}.row span{color:#a9bccd}
.note{color:#93a7ba;font-size:14px;line-height:1.55;margin-top:18px}
@media(max-width:760px){.layout{grid-template-columns:1fr!important}.wrap{padding:14px}}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1933</strong><span style="padding:8px 4px;color:#a9bccd" data-i18n="local"></span></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<div class="layout">
<section class="card hero"><h2 data-i18n="hero"></h2><div id="hero"></div></section>
<section class="card"><h2 data-i18n="plan"></h2><form id="form"><label><span data-i18n="f_vegetable"></span><select id="in-vegetable"><option value="cucumber" selected>cucumber</option><option value="carrot">carrot</option><option value="red-onion">red-onion</option><option value="cauliflower">cauliflower</option><option value="green-bean">green-bean</option><option value="radish">radish</option></select></label><label><span data-i18n="f_vegetable_g"></span><input id="in-vegetable_g" type="number" step="100" value="800"></label><label><span data-i18n="f_vinegar_parts"></span><input id="in-vinegar_parts" type="number" step="0.5" value="1"></label><label><span data-i18n="f_water_parts"></span><input id="in-water_parts" type="number" step="0.5" value="1"></label><label><span data-i18n="f_salt_pct"></span><input id="in-salt_pct" type="number" step="0.5" value="2.5"></label><label><span data-i18n="f_flavor"></span><select id="in-flavor"><option value="dill" selected>dill</option><option value="spicy">spicy</option><option value="sweet">sweet</option><option value="turmeric">turmeric</option><option value="herb">herb</option></select></label></form>
<button class="btn" id="run" data-i18n="run"></button><p id="msg" class="note"></p></section>
</div>
<div class="kpis"><div class="kpi"><span data-i18n="k_vinegar_ml"></span><b id="k-vinegar_ml">–</b></div><div class="kpi"><span data-i18n="k_water_ml"></span><b id="k-water_ml">–</b></div><div class="kpi"><span data-i18n="k_salt_g"></span><b id="k-salt_g">–</b></div><div class="kpi"><span data-i18n="k_fridge_days"></span><b id="k-fridge_days">–</b></div></div>
<section class="card" style="margin-top:18px"><h2 data-i18n="results"></h2><div id="rows"></div>
<h2 data-i18n="warnings" style="margin-top:22px"></h2><div id="warns"></div></section>
<p class="note" data-i18n="limits"></p>
</div>
<script>
const I18N={"en": {"title": "Pickling Lab", "subtitle": "Quick-pickle brine ratios and flavor combinations — a tangy lab on your machine only.", "hero": "Pickle jar spears", "plan": "Mix the brine", "results": "Notebook rows", "run": "Plan pickles", "ok": "Plan updated locally.", "err": "Check the values and try again.", "limits": "Food-safety note: these are refrigerator quick pickles, NOT shelf-stable canning. Keep refrigerated, use clean jars, and do not store at room temperature. This does not replace tested canning recipes or official food-safety guidance.", "warnings": "Honest warnings", "local": "127.0.0.1 · offline · EN / PT / ES", "f_vegetable": "Vegetable", "f_vegetable_g": "Vegetable (g)", "f_vinegar_parts": "Vinegar parts", "f_water_parts": "Water parts", "f_salt_pct": "Salt (% brine)", "f_flavor": "Flavor", "k_vinegar_ml": "Vinegar", "k_water_ml": "Water", "k_salt_g": "Salt", "k_fridge_days": "Fridge life"}, "pt": {"title": "Laboratório de Picles", "subtitle": "Proporções de salmoura para picles rápidos e combinações de sabor — um laboratório azedinho só na sua máquina.", "hero": "Pote de picles", "plan": "Misture a salmoura", "results": "Linhas do caderno", "run": "Planejar picles", "ok": "Plano atualizado localmente.", "err": "Confira os valores e tente de novo.", "limits": "Nota de segurança alimentar: são picles rápidos de geladeira, NÃO conserva de prateleira. Mantenha refrigerado, use potes limpos e não guarde em temperatura ambiente. Isso não substitui receitas testadas de conserva nem orientação oficial de segurança alimentar.", "warnings": "Avisos honestos", "local": "127.0.0.1 · offline · EN / PT / ES", "f_vegetable": "Vegetal", "f_vegetable_g": "Vegetal (g)", "f_vinegar_parts": "Partes de vinagre", "f_water_parts": "Partes de água", "f_salt_pct": "Sal (% salmoura)", "f_flavor": "Sabor", "k_vinegar_ml": "Vinagre", "k_water_ml": "Água", "k_salt_g": "Sal", "k_fridge_days": "Vida de geladeira"}, "es": {"title": "Laboratorio de Encurtidos", "subtitle": "Proporciones de salmuera para encurtidos rápidos y combinaciones de sabor — un laboratorio ácido solo en tu máquina.", "hero": "Frasco de encurtidos", "plan": "Mezcla la salmuera", "results": "Filas del cuaderno", "run": "Planificar encurtidos", "ok": "Plan actualizado localmente.", "err": "Revisa los valores e inténtalo otra vez.", "limits": "Nota de seguridad alimentaria: son encurtidos rápidos de refrigerador, NO conserva de estante. Mantén refrigerado, usa frascos limpios y no guardes a temperatura ambiente. Esto no sustituye recetas probadas de conserva ni la guía oficial de seguridad alimentaria.", "warnings": "Avisos honestos", "local": "127.0.0.1 · offline · EN / PT / ES", "f_vegetable": "Vegetal", "f_vegetable_g": "Vegetal (g)", "f_vinegar_parts": "Partes de vinagre", "f_water_parts": "Partes de agua", "f_salt_pct": "Sal (% salmuera)", "f_flavor": "Sabor", "k_vinegar_ml": "Vinagre", "k_water_ml": "Agua", "k_salt_g": "Sal", "k_fridge_days": "Vida en refrigerador"}};
let lang=localStorage.getItem("ara1933-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function el(id){return document.getElementById(id);}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]||"");
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function render(){const d=data;
 [["vinegar_ml", "ml"], ["water_ml", "ml"], ["salt_g", "g"], ["fridge_days", "d"]].forEach(function(kv){el("k-"+kv[0]).textContent=(d[kv[0]]===undefined?"–":d[kv[0]])+(kv[1]?" "+kv[1]:"");});
 el("rows").innerHTML=(d.rows||[]).map(function(r){return '<div class="row"><b>'+r.label+'</b><span>'+r.value+'</span><span>'+(r.note||"")+'</span></div>';}).join("");
 el("warns").innerHTML=(d.warnings||[]).map(function(w){return '<div class="row warn"><b>'+w+'</b></div>';}).join("");
 el("hero").innerHTML=heroSVG(d);}
function heroSVG(d){let s='<svg viewBox="0 0 520 340" role="img">';
 s+='<rect x="170" y="66" width="180" height="252" rx="26" fill="rgba(255,255,255,.08)" stroke="#4ade80" stroke-width="4"/>';
 s+='<rect x="162" y="38" width="196" height="34" rx="12" fill="#f472b6"/>';
 const cols=["#4ade80","#22c55e","#86efac","#16a34a"];
 for(let i=0;i<4;i++){const x=196+i*36;
  s+='<rect x="'+x+'" y="'+(96+(i%2)*16)+'" width="26" height="204" rx="13" fill="'+cols[i]+'"/>';
  for(let y=130;y<290;y+=42){s+='<circle cx="'+(x+13)+'" cy="'+(y+(i%2)*10)+'" r="4" fill="#dcfce7"/>';}}
 for(let i=0;i<8;i++){s+='<circle cx="'+(150+i*32)+'" cy="'+(316-(i*37)%120)+'" r="6" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2"/>';}
 s+='<text x="260" y="336" text-anchor="middle" fill="#c8d6e4" font-size="16" font-weight="700">'+d.vegetable+' · '+d.flavor+'</text></svg>';
 return s;}
function val(id){const e=el("in-"+id);return e.type==="number"?parseFloat(e.value):e.value;}
function buildReq(){return {vegetable:val("vegetable"),vegetable_g:val("vegetable_g"),vinegar_parts:val("vinegar_parts"),water_parts:val("water_parts"),salt_pct:val("salt_pct"),flavor:val("flavor")};}
async function load(){try{const r=await fetch("/api/demo");data=await r.json();render();}catch(e){}}
el("run").addEventListener("click",async function(){
 try{const r=await fetch("/api/pickle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(buildReq())});
  const j=await r.json(); if(!r.ok)throw new Error(j.error||"bad"); data=j; render(); el("msg").textContent=I18N[lang].ok;}
 catch(e){el("msg").textContent=I18N[lang].err;}});
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",function(){lang=b.dataset.lang;localStorage.setItem("ara1933-lang",lang);apply();}));
apply(); load();
</script></body></html>
`;
