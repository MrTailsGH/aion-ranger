/* ================= pets / genus ================= */
// Kanon (global BIS lines, all classes) and DaevaOS (Chanter page, credits Kanon) — they match except Cogni slot 4.
const GJ_ATK="Max Attack > Attack Bonus", GJ_HP="HP Increase % (дорого — можно пропустить)", GJ_ACC="Critical Hit / Accuracy > Power Shard Bonus (пока не в капе)";
const GENUS={
  Cogni:{s4J:"Damage Boost, PvE Damage Boost, Critical Damage Boost", s4A:"Critical Damage Boost > Damage Boost, PvE Damage Boost", s7A:"Damage Tolerance, PvE Damage Tolerance > Endurance", pet:"Коллекция: +1 Might за каждого питомца Cogni (Kanon)", d4:"другой порядок"},
  Fera:{s4J:"Weapon Damage Boost > Damage Boost, PvE Damage Boost", s4A:"Weapon Damage Boost > Damage Boost, PvE Damage Boost", s7A:"Damage Tolerance, PvE Damage Tolerance > Endurance", pet:""},
  Natura:{s4J:"PvE Damage Boost > Multi-hit > Perfect Chance", s4A:"PvE Damage Boost > Multi-hit > Perfect Chance", s7A:"PvE Damage Tolerance > Endurance", pet:"Коллекция: +1 Precision за каждого питомца Natura (Kanon)"},
  Varian:{s4J:"Front / Back Damage Boost > PvE Damage Boost", s4A:"Front / Back Damage Boost > PvE Damage Boost", s7A:"PvE Damage Tolerance > Endurance", pet:""},
  Special:{s4J:"Double Chance (только он)", s4A:"Double Chance (роллить, пока не встанет первым)", s7A:"Damage Tolerance > Endurance", pet:"Эту доску качать первой (Kanon)"}
};
function genusRows(g){ const G=GENUS[g];
  return [
    [1,GJ_ATK,"Max Attack > Attack"],[2,GJ_HP,"HP Increase %"],[3,GJ_ACC,"Accuracy / Crit"],[4,G.s4J,G.s4A],[5,GJ_ATK,"Max Attack > Attack"],
    [6,GJ_ACC,"Accuracy / Crit"],[7,G.s7A,G.s7A],[8,GJ_HP,"HP Increase %"],[9,GJ_ACC,"Accuracy / Crit"]];
}
const GKEY="chanter-genus"; let GCUR="Special", GHAVE={};
try{ GHAVE=JSON.parse(localStorage.getItem(GKEY)||"{}")||{}; }catch(e){}
try{ GCUR=localStorage.getItem(GKEY+"-tab")||"Special"; }catch(e){}

function renderPets(){
  const names=Object.keys(GENUS);
  const done=g=>genusRows(g).filter(r=>GHAVE[g+r[0]]).length;
  const rows=genusRows(GCUR).map(([n,j,a])=>{ const d=n===4?GENUS[GCUR].d4:null; const id=GCUR+n;
    return `<tr class="${n===4||n===7?"key":""}"><td class="sl">Slot ${n}${n===4?" ★":n===7?" ☆":""}</td><td>${esc(j)}</td><td>${esc(a)}${d?`<span class="diff">${d}</span>`:""}</td><td class="gbox"><input type="checkbox" id="g-${id}" data-g="${id}" ${GHAVE[id]?"checked":""} aria-label="Slot ${n}: нужный стат уже есть"></td></tr>`; }).join("");
  const matrix=names.map(g=>`<tr><td><b>${g}</b></td><td>${esc(GENUS[g].s4J)}</td><td>${esc(GENUS[g].s4A)}${GENUS[g].d4?`<span class="diff">${GENUS[g].d4}</span>`:""}</td></tr>`).join("");
  $("#pane-pets").innerHTML=`
  <section class="box"><h2>Genus Insight: что ролить</h2>
    <p class="lead">Слева — глобальные BIS-строки из гайда Kanon (для всех классов), справа — страница Chanter на DaevaOS. Они почти совпадают. Отметьте слоты, где нужный стат уже выпал: отметки хранятся в этом браузере. ★ — главный слот, ☆ — второй по важности.</p>
    <div class="gchips">${names.map(g=>`<button type="button" data-gen="${g}" aria-pressed="${g===GCUR}">${g}<small>${done(g)}/9</small></button>`).join("")}</div>
    ${GENUS[GCUR].pet?`<p class="lead">${esc(GENUS[GCUR].pet)}</p>`:""}
    <div class="tw"><table class="gn"><tr><th>Слот</th><th>Kanon</th><th>DaevaOS (Chanter)</th><th style="text-align:center">Есть</th></tr>${rows}</table></div>
  </section>
  <section class="box"><h2>Slot 4 во всех досках</h2><p class="lead">Самый важный слот. Kanon: важнее всего Special (Double Chance) и Varian (Front/Back Damage Boost), потом Fera и Cogni.</p>
    <div class="tw"><table class="gn matrix"><tr><th>Genus</th><th>Kanon</th><th>DaevaOS</th></tr>${matrix}</table></div></section>
  <section class="box"><h2>Правила роллинга</h2>
    <ul class="dont" style="margin:0;padding:0;display:flex;flex-direction:column;gap:8px;list-style:none">
      <li><b>Ничего не фиксировать</b>, пока все доски не дойдут до 9 уровня через «Analyze» <small class="muted">Kanon</small></li>
      <li><b>На 9 уровне — Auto Analyze</b> на BIS-стат в слоте 4, грейд Unique (жёлтый) <small class="muted">Kanon</small></li>
      <li><b>Special — первой</b>; Rainbow Crystals можно в любую доску, если их много <small class="muted">Kanon</small></li>
      <li><b>Порядок слотов:</b> 4 → 1, 5 → 6, 9, 7 → 2, 8. Слоты 2 и 8 (HP%) можно не трогать — слишком дорого <small class="muted">Kanon</small></li>
      <li><b>Crit/Accuracy лучше Power Shard</b>, пока не дошли до капов (Ludra ≈1200 Accuracy, ≈1750 Crit) <small class="muted">Kanon</small></li>
      <li><b>Питомцы:</b> коллекция до 3 уровня; сначала Might (Cogni) и Precision (Natura) <small class="muted">Kanon</small></li>
    </ul></section>`;
  $("#pane-pets").querySelectorAll("[data-gen]").forEach(b=>b.onclick=()=>{ GCUR=b.dataset.gen; try{localStorage.setItem(GKEY+"-tab",GCUR);}catch(e){} renderPets(); });
  $("#pane-pets").querySelectorAll("input[data-g]").forEach(i=>i.onchange=()=>{ GHAVE[i.dataset.g]=i.checked; try{localStorage.setItem(GKEY,JSON.stringify(GHAVE));}catch(e){} renderPets(); });
}

