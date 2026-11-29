/* ================= guide data (Chanter) ================= */
// Sources: aion2-meta.com (KR top-player data + global top-40, 23.11.2026), Game8 Dark Crush Chanter PvE build (19.10.2026),
// aion2.gg Chanter PvE build, Mobalytics (Ulvier, 16.10.2026), DaevaOS Chanter quick guide, Kanon's PvE guide (Google Doc, 05.11.2026).
const L = { // stat & skill keys → labels (game terms in English, as in the client)
  wdb:["Weapon Damage Boost","Weapon Damage Boost"], cs:["Combat Speed","Combat Speed"], might:["Might","Might"], prec:["Precision","Precision"],
  dmg:["Damage Boost","Damage Boost"], multi:["Multi-hit Chance","Multi-hit Chance"], atk:["Attack","Attack"], perfect:["Perfect Chance","Perfect Chance"],
  crit:["Critical Hit","Critical Hit"], acc:["Accuracy","Accuracy"], dc:["Double Chance","Double Chance"], atkinc:["Attack increase","Attack increase"],
  cdb:["Critical Damage Boost","Critical Damage Boost"], ms:["Move Speed","Move Speed"], tol:["Damage Tolerance","Damage Tolerance"], heal:["Incoming Heal","Incoming Heal"],
  pvedmg:["PvE Damage Boost","PvE Damage Boost"], definc:["Defense increase","Defense increase"], hp:["HP","HP"],
  onslaught:["Onslaught","Onslaught"], incand:["Incandescent Blow","Incandescent Blow"], rushing:["Rushing Smash","Rushing Smash"], impactful:["Impactful Crush","Impactful Crush"],
  darkcrush:["Dark Crush","Dark Crush"], gust:["Gust Rampage","Gust Rampage"], heatwave:["Heat Wave Blow","Heat Wave Blow"], recup:["Recuperation","Recuperation"],
  tremor:["Tremor Crush","Tremor Crush"], waveblow:["Wave Blow","Wave Blow"], spinning:["Spinning Strike","Spinning Strike"], defiance:["Defiance","Defiance"],
  bless:["Blessing of Life","Blessing of Life"], crossguard:["Crossguard","Crossguard"], protcircle:["Protection Circle","Protection Circle"], inspiring:["Inspiring Spell","Inspiring Spell"],
  atkprep:["Attack Preparation","Attack Preparation"], impact:["Impact Hit","Impact Hit"], raging:["Raging Spell","Raging Spell"], earths:["Earth's Promise","Earth's Promise"],
  survival:["Survival Willpower","Survival Willpower"], windp:["Wind's Promise","Wind's Promise"],
  undefeated:["Undefeated Mantra","Undefeated Mantra"], storm:["Power of the Storm","Power of the Storm"], sprint:["Sprint Mantra","Sprint Mantra"], marchutan:["Marchutan's Wrath","Marchutan's Wrath"],
  guardian:["Guardian Blessing","Guardian Blessing"], focused:["Focused Defense","Focused Defense"], fracturing:["Fracturing Blow","Fracturing Blow"], impeding:["Impeding Authority","Impeding Authority"],
  healtouch:["Healing Touch","Healing Touch"], barrier:["Barrier Spell","Barrier Spell"], ensnaring:["Ensnaring Mark","Ensnaring Mark"], obliterate:["Obliterate","Obliterate"]
};
const STAT_RX = [["wdb",/weapon damage boost/],["pvedmg",/pve damage boost/],["cdb",/critical damage boost|crit(ical)? damage/],["dmg",/^damage boost/],
  ["cs",/combat speed/],["might",/^might/],["prec",/^precision/],["multi",/multi-?hit/],["perfect",/perfect/],["dc",/double chance/],["atkinc",/attack increase/],
  ["atk",/^attack( bonus)?$/],["crit",/^critical hit$/],["acc",/^accuracy/],["ms",/move speed/],["tol",/^damage tolerance/],["heal",/heal/],["definc",/defense increase/],["hp",/^hp$/]];
const SKILL_RX = [["onslaught",/onslaught/],["incand",/incandescent/],["rushing",/rushing smash/],["impactful",/impactful crush/],["darkcrush",/dark crush/],["gust",/gust rampage/],
  ["heatwave",/heat wave/],["recup",/recuperation/],["tremor",/tremor crush/],["waveblow",/^wave blow/],["spinning",/spinning strike/],["defiance",/defiance/],
  ["bless",/blessing of life/],["crossguard",/crossguard/],["protcircle",/protection circle/],["inspiring",/inspiring spell/],["atkprep",/attack preparation/],["impact",/impact hit/],
  ["raging",/raging spell/],["earths",/earth.s promise/],["survival",/survival willpower/],["windp",/wind.s promise/],
  ["undefeated",/undefeated mantra/],["storm",/power of the storm/],["sprint",/sprint mantra/],["marchutan",/marchutan/],["guardian",/guardian blessing/],["focused",/focused defense/],
  ["fracturing",/fracturing blow/],["impeding",/impeding authority/],["healtouch",/healing touch/],["barrier",/barrier spell/],["ensnaring",/ensnaring mark/],["obliterate",/obliterate/]];
const statKey = n => { const s=(n||"").toLowerCase().trim(); for(const [k,r] of STAT_RX) if(r.test(s)) return k; return null; };
const skillKey = n => { const s=(n||"").toLowerCase(); for(const [k,r] of SKILL_RX) if(r.test(s)) return k; return null; };
const ru = k => (L[k]||[k,k])[1], en = k => "";
const otherRu = n => n;

// Soul-binding line priority per slot. A = aion2-meta (what top Korean PvE Chanters roll), J = Game8 build.
// Passive +1 lines (Attack Preparation, Impact Hit, Wind's Promise) count on armour/jewellery: aion2.gg puts +1 skill lines first,
// aion2-meta shows 74–79% of top players carry them.
const PRI = {
  weapon:{A:["wdb","might","cs","dmg","darkcrush","incand","atk"], J:["cs","dmg","wdb","darkcrush","incand","might","atk"]},
  guard:{A:["wdb","might","cs","dmg","darkcrush","incand","atk"], J:["might","cs","darkcrush","incand","wdb","dmg","atk"]},
  helm:{A:["dc","atkinc","atkprep","impact","windp","atk","heal"], J:["atkinc","atk","crit","atkprep","impact","windp","dc"]},
  shoulder:{A:["cdb","atk","atkprep","impact","windp","atkinc","definc"], J:["cdb","atk","crit","atkprep","impact","windp","atkinc"]},
  torso:{A:["dmg","atk","atkprep","impact","windp","dc","definc"], J:["dmg","atk","crit","atkprep","impact","windp","dc"]},
  pants:{A:["atkinc","tol","perfect","atkprep","impact","windp","atk"], J:["atkinc","crit","atk","atkprep","impact","windp","perfect"]},
  gloves:{A:["cs","perfect","atk","atkprep","impact","windp","definc"], J:["cs","crit","atk","atkprep","impact","windp","perfect"]},
  boots:{A:["ms","perfect","atk","atkprep","impact","windp","definc"], J:["ms","crit","atk","atkprep","impact","windp","perfect"]},
  cape:{A:["dc","atkinc","perfect","atkprep","impact","windp","atk"], J:["atkinc","atk","crit","atkprep","impact","windp","dc"]},
  necklace:{A:["atk","acc","crit","atkprep","impact","windp","atkinc"], J:["atk","might","crit","cs","atkprep","impact","windp"]},
  earring:{A:["atk","acc","crit","atkprep","windp","impact","perfect"], J:["atkprep","windp","atk","acc","crit","ms","impact"]},
  ring:{A:["darkcrush","onslaught","recup","spinning","incand","atk","acc"], J:["spinning","darkcrush","onslaught","atk","crit","acc","might"]}
};
const SLOT = { // slotPosName → [kind, name, weight for priority]
  MainHand:["weapon","Staff",1.4], SubHand:["guard","Guard",1.3], Helmet:["helm","Helm",1], Shoulder:["shoulder","Pauldrons",1], Torso:["torso","Breastplate",1.1],
  Pants:["pants","Greaves",1], Gloves:["gloves","Gloves",1], Boots:["boots","Boots",1], Cape:["cape","Cloak",1], Necklace:["necklace","Necklace",1],
  Earring1:["earring","Earring 1",1], Earring2:["earring","Earring 2",1], Ring1:["ring","Ring 1",1.3], Ring2:["ring","Ring 2",1.3]
};
const ARC = { // arcana: skills worth having per card (aion2.gg, Metaroad, DaevaOS), acceptable sets
  Chalice:{ru:"Chalice",set:["Vigor"],good:["darkcrush","onslaught","spinning","windp","impact","atkprep"],ok:["recup","incand"]},
  Parchment:{ru:"Parchment",set:["Vigor"],good:["darkcrush","onslaught","spinning"],ok:[]},
  Compass:{ru:"Compass",set:["Magic","Vigor"],good:["incand","recup"],ok:["defiance","impactful"]},
  Bell:{ru:"Bell",set:["Magic","Vigor"],good:["atkprep"],ok:["protcircle"]},
  Mirror:{ru:"Mirror",set:["Magic","Vigor"],good:["windp","impact"],ok:["inspiring","earths"]}
};
const ACTIVE = [ // [key, target, tier label, tier class]
  ["darkcrush",20,"Tier 1 · +20","t1"],["onslaught",20,"Tier 1 · +20","t1"],["spinning",20,"Tier 1 · +20","t1"],["recup",20,"Tier 1 · +20","t1"],
  ["incand",16,"Tier 2 · +16","t2"],
  ["impactful",12,"Tier 3 · +12","t3"],["rushing",12,"Tier 3 · +12","t3"],
  ["heatwave",0,"По остаточному","t4"],["gust",0,"По остаточному","t4"],["waveblow",0,"По остаточному","t4"],["tremor",0,"По остаточному","t4"],["defiance",0,"Не вкладывать в PvE","t4"]
];
const PASSIVE = [["atkprep","S","t1"],["windp","S","t1"],["impact","Tier 1","t1"],["inspiring","Tier 2","t2"],["earths","Tier 2","t2"],["bless","Tier 3","t3"],["survival","Tier 3","t3"],
  ["protcircle","Не нужен","t4"],["raging","Не нужен","t4"],["crossguard","Не нужен","t4"]];
const STIG_NAMES = ["undefeated","storm","sprint","marchutan"];
const STIG_LADDER = [ // step → [undefeated, storm, sprint, marchutan]; consensus of the guides, Undefeated Mantra first
  ["Шаг 1",20,5,5,1],["Шаг 2",20,10,10,1],["Шаг 3",20,10,10,5],["Шаг 4",20,20,10,5]
];
const STIG_ALT = [["guardian","Guardian Blessing — вместо Sprint Mantra: у топ-игроков KR в PvE 56%, в PvP 88% (aion2-meta); в билде aion2data на 20"],
  ["focused","Focused Defense — под механику боссов (Game8, expcarry)"],["impeding","Impeding Authority — групповой вариант aion2.gg"],["fracturing","Fracturing Blow — соло (aion2.gg)"]];
const DIVINE = [ // priority: bracelets of top players (aion2-meta) + Game8 Pantheon priority; no endgame example numbers for Chanter
  ["Destruction","Destruction","Attack increase",0],["Time","Time","Combat Speed",0],["Wisdom","Wisdom","Double Chance",0],["Illusion","Illusion","Cooldown",0],
  ["Death","Death","Critical Hit",0],["Freedom","Freedom","Accuracy",0],["Space","Space","Move Speed",0],["Justice","Justice","Perfect Chance",0],
  ["Life","Life","HP",0],["Destiny","Destiny","MP",0]
];
const THRESH = [[2100,"Horn Den и Fire Temple (вещи 86 ур.)"],[2200,"Transcendence ★3"],[2500,"Transcendence ★4"],[2800,"Ludra · Accuracy ≈1200"]];
const GOOD_STONES = ["atk","hp","acc","crit"];
const PLAN = [
  ["weapon","Staff и Guard: Splendent Ebony Dragon Lord, +15","Так ходит 55% топ-40 Chanter'ов на глобале; это же долгосрочная цель в aion2.gg","aion2-meta + aion2.gg"],
  ["armor","Броня и бижутерия: Splendent Ebony Dragon Lord, +15","Набор топ-40 глобала по всем слотам","aion2-meta"],
  ["undefeated","Undefeated Mantra до 20 — первой из стигм","Главный баф группы; все гайды качают его первым","Game8 + gegebase + aion2codex"],
  ["dark16","Dark Crush до 16, потом 20","На 16 у Dark Crush пропадает откат (две строки +1 или одна +2 на аркане)","aion2.gg + aion2-meta"],
  ["daev","Daevanion: узлы +1 Dark Crush, Spinning Strike, Onslaught, Incandescent Blow, Recuperation","Потом +1 пассивок (Attack Preparation, Inspiring Spell, Earth's Promise, Impact Hit, Wind's Promise), потом углы урона","aion2.gg + Game8"],
  ["rings","Кольца: строки Dark Crush, Onslaught, Recuperation, Spinning Strike","У 78–82% топ-игроков KR эти строки на кольцах","aion2-meta"],
  ["arcana","Арканы: Chalice и Parchment — of Vigor","Пустые слоты занять чем угодно; не делать Transmute рано","aion2.gg + aion2-meta"],
  ["sync","Sync по слотам — см. «Экипировка»","Бижутерия: Accuracy → Critical Hit → Attack increase; броня: Attack → Perfect Chance → Damage Tolerance","aion2-meta"],
  ["stones","Manastones: Attack > HP > Accuracy / Critical Hit","","aion2-meta + Game8"],
  ["caps","Ludra: Accuracy ≈1200, Critical Hit ≈1750 (с бафами)","Потолок крита 50%; Power Shard лучше только после капов","Kanon"],
  ["titles","Titles: Empty Closet · Unbound by Genus · Rule All Creation или Saint of Altgard","","aion2-meta"],
  ["wings","Wings: Abyssal Waves (рейд Ludra) или Talisra","","aion2-meta + Kanon"],
  ["acc","Noble Belt +10, Revelation Amulet +10, Clash Runes +5","","aion2-meta"],
  ["pantheon","Pantheon: Destruction, Illusion, Death, Space, Time; Colossus — Zikel","","Game8"],
  ["genus","Genus: сначала Special (Double Chance в слоте 4)","Линии 4 → 1, 5 → 6, 9, 7 → 2, 8","Kanon + DaevaOS"]
];
const SOURCES = [
  ["aion2-meta.com — Chanter","https://aion2-meta.com/guides/chanter/","Данные топ-игроков: KR и топ-40 глобала, 23.11.2026"],
  ["Game8 — Dark Crush Chanter PvE Build","https://game8.co/games/Aion-2/archives/626177","AION 2 Walkthrough Team, 19.10.2026"],
  ["aion2.gg — Chanter PvE Build","https://aion2.gg/guides/chanter-pve-build","Скиллы, стигмы, Daevanion, пулы аркан"],
  ["Mobalytics — Chanter Dark Crush PvE (Ulvier)","https://mobalytics.gg/gamebase/guides/aion-2-chanter-dark-crush-pve-build","16.10.2026"],
  ["DaevaOS — Chanter Quick Guide","https://daevaos.com/guides/chanter-quick-guide","Арканы по картам, Genus"],
  ["Kanon — гайд по PvE (Google Doc)","https://docs.google.com/document/d/11u4wLCG1WfL-xSka2Aze0rI9vYRa7mq3N3Gp1bt0AWY/edit","Капы Ludra, Genus, Wings · 05.11.2026"]
];
