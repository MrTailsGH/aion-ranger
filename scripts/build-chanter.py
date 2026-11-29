# Builds chanter/index.html from the Ranger page (index.html): same layout and tools, Chanter guide data.
# Run after changing index.html:  python3 scripts/build-chanter.py
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
s = (ROOT / "index.html").read_text(encoding="utf-8")
DATA = (ROOT / "scripts/chanter/data.js").read_text(encoding="utf-8")
PETS = (ROOT / "scripts/chanter/pets.js").read_text(encoding="utf-8")

def rep(old, new, count=1):
    global s
    n = s.count(old)
    if n != count:
        sys.exit(f"build-chanter: expected {count}× but found {n}×:\n{old[:160]}")
    s = s.replace(old, new)

def cut(start, end, new):
    global s
    a = s.index(start); b = s.index(end, a)
    s = s[:a] + new + s[b:]

# ---- page shell ----
rep("<title>Оружейная Стрелка</title>", "<title>Оружейная Chanter</title>")
rep('<div class="crest" aria-hidden="true">Т</div>', '<div class="crest" aria-hidden="true">C</div>')
rep('<a href="./" aria-current="page">Tails · Ranger</a><a href="chanter/">TailsChanter · Chanter</a>',
    '<a href="../">Tails · Ranger</a><a href="./" aria-current="page">TailsChanter · Chanter</a>')
cut("  <footer>", "  </footer>", """  <footer>
    <span>Данные персонажа — официальная оружейная AION 2 (aion2.plaync.com), обновляются автоматически через GitHub Actions. Советы — по гайдам Chanter: aion2-meta (данные топ-игроков), Game8, aion2.gg, Mobalytics, DaevaOS и гайд Kanon; источники — на вкладке «План».</span>
    <span>Где источники расходятся, обе строки считаются хорошими. Оценка вещи — доля «правильных» строк по этим гайдам.</span>
""")

# ---- guide data ----
cut("/* ================= guide data", "/* ================= analysis", DATA + "\n")
rep('const setOk=(d.name||"").includes(a.set);', 'const setOk=a.set.some(x=>(d.name||"").includes(x));')
rep('return {d,cat,ru:a.ru,setWant:a.set,setOk,', 'return {d,cat,ru:a.ru,setWant:a.set.join(" / "),setOk,')
rep('const lv=k=>sk[k]?.skillLevel||0; const cur=[lv("vaizel"),lv("sf"),lv("bob"),lv("griffon")];',
    'const lv=k=>sk[k]?.skillLevel||0; const cur=STIG_NAMES.map(lv);')

# ---- actions() ----
rep('if(sn){ const names=["vaizel","sf","bob","griffon"]; const i=sn.miss.findIndex(m=>m>0);',
    'if(sn){ const names=STIG_NAMES; const i=sn.miss.findIndex(m=>m>0);')
rep('s:"Следующая ступень Johnpal ("+sn.row[0]+" Stigma points): "+', 's:sn.row[0]+" по гайдам: "+')
rep('s:"Нужны Front/Back Attack Damage, Attack, Weapon Damage Boost, Critical Hit, Accuracy. Лук уже финальный — сюда можно вкладывать."',
    's:"Нужны Attack, HP, Accuracy, Critical Hit (aion2-meta). Superior-камни — только на финальный Staff."')
rep('s:"Johnpal: Belt и Amulet заточить до максимума и улучшить до Unique."', 's:"У топ-40 глобала Noble Belt +10 и Revelation Amulet +10 (aion2-meta)."')
rep('if(br.some(b=>(b.d?.level||0)<80)) out.push({p:3,tag:"Bracelets",t:"Заменить Bracelets на браслеты из Sanctuary",s:"Строки у браслетов фиксированные; ценятся Divine Stats: Wisdom > Destruction > Time."});',
    'if(br.some(b=>!/abyssal|ascension/i.test(b.d?.name||""))) out.push({p:3,tag:"Bracelets",t:"Bracelets: Abyssal или Ascension",s:"У топ-40 глобала Abyssal Bracelet (49%) или Ascension (29%); Divine Stats на них — Time, Destruction, Wisdom, Illusion (aion2-meta)."});')
cut("  const dv=DIVINE.slice(0,5)", "  const syncs=", "")

# ---- quick checks ----
cut("function quickChecks(R,snap){", "function renderGear(R){", r'''function quickChecks(R,snap){
  const c=[]; const o=R.other;
  const belt=o.Belt, am=o.Amulet;
  if(belt) c.push([belt.e.enchantLevel>=10?"ok":"no","Belt +"+belt.e.enchantLevel,"Цель: Noble Belt +10 (aion2-meta)"]);
  if(am) c.push([am.e.enchantLevel>=10?"ok":"no","Amulet +"+am.e.enchantLevel,"Цель: Revelation Amulet +10 (aion2-meta)"]);
  const runes=["Rune1","Rune2"].map(k=>o[k]).filter(Boolean);
  if(runes.length) c.push([runes.every(r=>r.e.enchantLevel>=5)?"ok":"mid","Clash Runes "+runes.map(r=>"+"+r.e.enchantLevel).join(" / "),"У топ-40 глобала Clash Rune +5 (aion2-meta)"]);
  if(!R.arc.length) c.push(["no","Арканы не надеты","Пять слотов открываются на 45 уровне; пустые — занять чем угодно (aion2.gg)"]);
  else { const vig=R.arc.filter(a=>(a.cat==="Chalice"||a.cat==="Parchment")&&a.setOk).length;
    c.push([vig===2?"ok":"no","Chalice и Parchment of Vigor: "+vig+" из 2","Так у 90–97% топ-игроков (aion2-meta), то же в aion2.gg и Game8"]);
    const nu=R.arc.filter(a=>a.d.grade!=="Unique").length; c.push([nu?"no":"ok",nu?"Arcana не Unique: "+nu:"Все Arcana — Unique","Unique дают 4 строки скиллов"]); }
  const tl=snap.info.titles?.list||[]; const want=["Empty Closet","Unbound by Genus","Rule All Creation"]; const has=want.filter(w=>tl.some(t=>t.name===w)).length;
  c.push([has===3?"ok":"mid","Titles: "+has+" из 3 популярных","Empty Closet · Unbound by Genus · Rule All Creation / Saint of Altgard (aion2-meta)"]);
  const wing=snap.info.petwing?.wing?.name||""; c.push([/abyssal|talisra/i.test(wing)?"ok":"mid","Wings: "+(wing||"—"),"Abyssal Waves (рейд) или Talisra (aion2-meta, Kanon)"]);
  const um=R.skills.undefeated?.skillLevel||0; c.push([um>=20?"ok":"no","Undefeated Mantra "+um,"Главная стигма — первой до 20"]);
  const dk=R.skills.darkcrush?.skillLevel||0; c.push([dk>=16?"ok":"no","Dark Crush "+dk,"С 16 уровня у Dark Crush нет отката"]);
  const unb=R.gear.filter(g=>g.bind<100).length; c.push([unb?"mid":"ok",unb?"Soul Binding < 100%: "+unb+" вещей":"Soul Binding 100% на всех вещах","После Sync — Bind до 100%"]);
  return c;
}
''')

# ---- texts on the tabs ----
rep('<p class="lead">Список собран из данных персонажа и приоритетов двух гайдов.', '<p class="lead">Список собран из данных персонажа и приоритетов гайдов Chanter.')
rep('<p class="lead">Для вещи с N строками цель — первые N строк из списка приоритетов слота. Списки Allyria и Johnpal почти совпадают; где расходятся, засчитываются оба варианта.</p>',
    '<p class="lead">Для вещи с N строками цель — первые N строк из списка приоритетов слота. Списки — aion2-meta (что ролят топ-игроки KR) и Game8; где расходятся, засчитываются оба. Строки +1 к Attack Preparation, Impact Hit и Wind\'s Promise на броне и бижутерии тоже хорошие.</p>')
rep('${g.kind==="weapon"?"Когда Soul Binding 100% — Soul Fuse: добавить Precision.":"Bind до 100%."}', 'Bind до 100%.')
cut('<section class="box"><h2>Manastones и Soulstones</h2>', "`;\n}\nconst tierTitle",
    '<section class="box"><h2>Manastones</h2><p class="lead">aion2-meta (724 игрока KR): на всех вещах Attack › HP › MP; у оружия часто Accuracy Bonus и Critical Hit. Game8: на Staff и Guard — Attack, Crit, HP, Critical Hit Resist; на броне — Evasion, Critical Hit Resist, Block или Defense. Superior-камни ставить только на финальные вещи.</p></section>')
rep('<section class="box"><h2>Active Skills</h2><p class="lead">Цели по Allyria: Tier 1 до +20, Tier 2 до +16, Tier 3 до +12. Пороги Specialty — 8 / 12 / 16 / 20 (засечки на шкале, золотая — цель). Johnpal: Arcana — сначала +16, потом +20 для Deadshot, Gale Arrow, Tempest Shot и Drill Dart.</p>',
    '<section class="box"><h2>Active Skills</h2><p class="lead">Tier 1 до +20: Dark Crush, Onslaught, Spinning Strike, Recuperation — так у топ-игроков (aion2-meta) и в Game8/aion2.gg. Сначала всё главное до 16, потом 20. Пороги Specialty — 8 / 12 / 16 / 20 (засечки на шкале, золотая — цель). База: 10 очков + 4 с Daevanion, остальное — кольца и арканы.</p>')
rep('<section class="box"><h2>Passive Skills</h2><p class="lead">Allyria: S — Focused Eye > Hunter\'s Resolve; Tier 1 — Hunter\'s Soul. Именно эти строки оба гайда ставят высоко на броне и бижутерии.</p>',
    '<section class="box"><h2>Passive Skills</h2><p class="lead">Attack Preparation, Wind\'s Promise и Impact Hit — их ищут на вещах 74–79% топ-игроков (aion2-meta); Mobalytics ставит Wind\'s Promise первым, aion2.gg и aion2codex — Attack Preparation.</p>')
rep('const names=["vaizel","sf","bob","griffon"]; const sn=stigmaNext(R.skills);', 'const names=STIG_NAMES; const sn=stigmaNext(R.skills);')
rep('<td class="n">${row[0]}</td>', '<td>${row[0]}</td>')
rep('''<section class="box"><h2>Stigma</h2><p class="lead">Сейчас: ${names.map((n,i)=>esc(ru(n))+" <b class=\\"num\\">"+cur[i]+"</b>").join(" · ")}. Лестница Johnpal по сумме Stigma points (Explosive Arrow меняют на Griffon Arrow с 15 уровня).</p>
    <div class="tw"><table class="sk"><tr><th class="n">Points</th>''',
    '''<section class="box"><h2>Stigma</h2><p class="lead">Сейчас: ${names.map((n,i)=>esc(ru(n))+" <b class=\\"num\\">"+cur[i]+"</b>").join(" · ")}. Ядро у всех источников — Undefeated Mantra (первой до 20), Power of the Storm, Sprint Mantra и Marchutan's Wrath (перезапускает Dark Crush). Шаги собраны из Game8, gegebase, Goffmeta и Mobalytics.</p>
    <div class="tw"><table class="sk"><tr><th>Шаг</th>''')
rep('''<th></th></tr>${ladder}</table></div></section>`;''',
    '''<th></th></tr>${ladder}</table></div>
    <ul class="dont" style="margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:6px;list-style:none">${STIG_ALT.map(([k,t])=>`<li><b>${esc(ru(k))} ${R.skills[k]?.skillLevel||0}</b> — ${esc(t.replace(/^[^—]+— /,""))}</li>`).join("")}</ul></section>`;''')
rep('<section class="box"><h2>Arcana</h2><p class="lead">Оба гайда: 2 карты Vigor (Chalice, Parchment) + 3 карты Magic (Compass, Bell, Mirror) — ради правильных Divine Stats. Зелёным отмечены скиллы, которые гайды советуют на этой карте.</p></section>',
    '<section class="box"><h2>Arcana</h2><p class="lead">Chalice и Parchment — of Vigor у всех источников. Compass, Bell и Mirror у топ-игроков KR чаще of Magic (aion2-meta), а aion2.gg и Game8 берут больше Vigor — засчитываются оба. Зелёным — скиллы, которые советуют на этой карте.${R.arc.length?"":" <b>Сейчас арканы не надеты.</b>"}</p></section>')
rep('<div class="track" title="Пример Allyria для эндгейма: ${ex}"><i class="${i<5?"hi":""}" style="width:${v/max*100}%"></i><u style="position:absolute;top:0;bottom:0;left:${ex/max*100}%;width:2px;background:var(--fg);opacity:.35"></u></div>',
    '<div class="track"><i class="${i<5?"hi":""}" style="width:${max?v/max*100:0}%"></i></div>')
rep('<section class="box"><h2>Divine Stats</h2><p class="lead">Порядок важности для урона по Allyria. Полоса — твоё значение, тонкая черта — её пример эндгейм-персонажа. Главные пять подсвечены.</p>',
    '<section class="box"><h2>Divine Stats</h2><p class="lead">Порядок: браслеты топ-игроков (Time, Destruction, Wisdom, Illusion — aion2-meta) и приоритет Pantheon в Game8 (Destruction, Illusion, Death, Space, Time). Полоса — твоё значение; главные пять подсвечены.</p>')
rep('<section class="box"><h2>Primary Stats и Daevanion</h2><p class="lead">Allyria: в фокусе Might и Precision (в её примере эндгейма по 309). Daevanion: оранжевые > синие > зелёные > белые; из белых — Attack > Critical Hit > HP. Иногда синий узел важнее оранжевого, если он доводит скилл до порога.</p>',
    '<section class="box"><h2>Primary Stats и Daevanion</h2><p class="lead">aion2.gg: Might › Precision › Dexterity › Constitution. Daevanion: сначала узлы +1 Dark Crush, Spinning Strike, Onslaught, Incandescent Blow и Recuperation, потом +1 пассивок, потом углы урона (Nezekan — Combat Speed и Cooldown, Zikel — Damage Boost, Vaizel — Critical Damage Boost, Triniel — Multi-hit), защитные — в конце. Azphel — только PvP.</p>')
rep('<section class="box"><h2>Путь 2100 → 2800</h2><p class="lead">Дела из гайда Johnpal «Road to 2800+» и правил Allyria. Отметки сохраняются.</p>',
    '<section class="box"><h2>План развития</h2><p class="lead">Что делать по гайдам Chanter и данным топ-игроков. Отметки сохраняются в этом браузере.</p>')

# ---- sources instead of the Ranger guide watch ----
cut("function guidesBlock(){", "/* ---------- refresh button", r'''function guidesBlock(){
  return `<section class="box"><h2>Источники</h2><p class="lead">Отдельного большого гайда по Chanter уровня Allyria пока нет, поэтому советы сведены из нескольких источников и сверены между собой.</p>
    <div class="checks">${SOURCES.map(([n,u,d])=>`<div class="check ok"><i>✓</i><div><a href="${esc(u)}" target="_blank" rel="noopener" style="color:var(--fg);font-weight:600">${esc(n)}</a><small>${esc(d)}</small></div></div>`).join("")}</div></section>`;
}
''')
rep('try{ const g=await fetch("guides/status.json?"+Date.now(),{cache:"no-store"}); if(g.ok) GSTAT=await g.json(); }catch(e){}', '')

# ---- pets / genus ----
cut("/* ================= pets / genus", "/* ================= arcana constructor", PETS)

# ---- arcana constructor ----
rep('const A_ACT=["Snipe","Tempest Shot","Deadshot","Gale Arrow","Drill Dart","Burst Arrow","Marking Shot","Snare Shot","Suppressing Arrow","Arrow Scattershot","Explosion Trap","Defiance"];',
    'const A_ACT=["Dark Crush","Onslaught","Spinning Strike","Recuperation","Incandescent Blow","Impactful Crush","Rushing Smash","Heat Wave Blow","Wave Blow","Gust Rampage","Tremor Crush","Defiance"];')
rep('''const A_PAS=["Focused Eye","Hunter's Resolve","Hunter's Soul","Concentrated Fire","Rooting Eye","Melee Fire","Vigilant Eye","Unyielding Resolve","Revitalization Contract","Wind Vigor"];''',
    '''const A_PAS=["Attack Preparation","Wind's Promise","Impact Hit","Inspiring Spell","Earth's Promise","Blessing of Life","Survival Willpower","Protection Circle","Raging Spell","Crossguard"];''')
rep('const A_PARCH=["Snipe","Snare Shot","Drill Dart","Burst Arrow","Explosion Trap","Tempest Shot"];          // from the in-game "Select Effects" lists',
    'const A_PARCH=["Dark Crush","Spinning Strike","Onslaught","Rushing Smash","Heat Wave Blow","Wave Blow"];          // aion2.gg; matches Metaroad and DaevaOS')
rep('const A_COMP=["Deadshot","Marking Shot","Suppressing Arrow","Gale Arrow","Arrow Scattershot","Defiance"];',
    'const A_COMP=["Incandescent Blow","Impactful Crush","Tremor Crush","Recuperation","Gust Rampage","Defiance"];')
rep('''const A_BELL=["Vigilant Eye","Wind Vigor","Hunter's Resolve","Rooting Eye","Revitalization Contract"];''',
    '''const A_BELL=["Blessing of Life","Protection Circle","Attack Preparation","Raging Spell","Survival Willpower"];''')
rep('''const A_MIRR=["Concentrated Fire","Focused Eye","Unyielding Resolve","Melee Fire","Hunter's Soul"];''',
    '''const A_MIRR=["Crossguard","Inspiring Spell","Impact Hit","Earth's Promise","Wind's Promise"];''')
rep('"6 активных: Snipe, Snare, Drill, Burst, Explosion Trap, Tempest"', '"6 активных: Dark Crush, Spinning, Onslaught, Rushing Smash, Heat Wave, Wave Blow"')
rep('"6 активных: Deadshot, Marking, Suppressing, Gale, Scattershot, Defiance"', '"6 активных: Incandescent, Impactful, Tremor, Recuperation, Gust Rampage, Defiance"')
rep('''"5 пассивных: Vigilant Eye, Wind Vigor, Hunter's Resolve, Rooting Eye, Revitalization"''', '''"5 пассивных: Blessing of Life, Protection Circle, Attack Preparation, Raging Spell, Survival Willpower"''')
rep('''"5 пассивных: Concentrated Fire, Focused Eye, Unyielding, Melee Fire, Hunter's Soul"''', '''"5 пассивных: Crossguard, Inspiring Spell, Impact Hit, Earth's Promise, Wind's Promise"''')
rep('A_KEY="aion-ranger-arcana"', 'A_KEY="aion-chanter-arcana"')
rep('const A_PRESET=[["Snipe",20],["Tempest Shot",20],["Deadshot",20],["Gale Arrow",20],["Drill Dart",20]];',
    'const A_PRESET=[["Dark Crush",20],["Onslaught",20],["Spinning Strike",20],["Recuperation",20],["Incandescent Blow",16]];')
rep('data-preset="5x20"', 'data-preset="5x20"')
rep('>5 скиллов на 20</button>', '>Dark Crush, Onslaught, Spinning, Recuperation на 20 + Incandescent 16</button>')
rep('<img src="img/arcana/${id}.webp"', '<img src="../img/arcana/${id}.webp"')
rep('inputs:{data:JSON.stringify({v:1,savedAt:stamp,target:ARCT.target,goal:ARCT.goal,rings:ARCT.rings})}',
    'inputs:{char:"chanter",data:JSON.stringify({v:1,savedAt:stamp,target:ARCT.target,goal:ARCT.goal,rings:ARCT.rings})}')

# ---- storage keys ----
rep('"ranger-armory-plan"', '"chanter-armory-plan"', 2)

out = ROOT / "chanter/index.html"
out.write_text(s, encoding="utf-8")
left = [w for w in ["Allyria", "Johnpal", "Snipe", "Tempest", "Deadshot", "Gale Arrow", "vaizel", "griffon", "Focused Eye"] if w in s]
print("chanter/index.html written;", "leftover Ranger words: " + ", ".join(left) if left else "no Ranger words left")
