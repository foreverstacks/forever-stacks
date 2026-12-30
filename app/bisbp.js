// Raid stat breakpoints per spec (raid bosses count as level 63). Injected after bisv.js.
const BP_MEL=(gear,tal)=>["hit",gear,"Hit chance from gear",`Attacks need 8% hit to never miss a raid boss.${tal?` ${tal}`:""}`];
const BP_SPL=(gear,tal)=>["hit",gear,"Hit chance from gear",`Spells need 17% hit to never miss a raid boss.${tal?` ${tal}`:""}`];
// Dual wield: auto-attacks miss a level 63 boss 27% of the time (8% + 19%). Rogue Precision adds 3% to melee and spell hit. Furious Precision adds 10% to the off-hand only.
const BP_DWR=["dw","24%","Dual-wield auto-attacks","With two weapons, auto-attacks miss 27% of the time. Precision gives 3%, so 24% from gear would stop every miss. You don't need to reach it, but hit past the ability cap still helps."];
const BP_DWF=[["dw","17%","Off-hand auto-attacks","With two weapons, auto-attacks miss 27% of the time. Furious Precision gives your off-hand 10%, so it needs 17% from gear to never miss."],["dw","27%","Main-hand auto-attacks","Furious Precision doesn't help your main hand, so it needs the full 27%. You don't need to reach it, but hit past 8% still helps both hands."]];
const BP_EXD=["exp","6.5%","Expertise","Removes the boss's chance to dodge your attacks. Attacking from behind already avoids parries."];
const BP_GL=["info","40%","Glancing blows","40% of your auto-attacks glance off raid bosses. No stat stops that, but weapon skill makes each one hurt less: they lose 35% damage at 300 skill, 15% at 305 and 5% at 308. Skill past 308 doesn't shrink it further."];
// Cat Form: no guide shows weapon skill changing glancing blows there, so the tile doesn't promise it
const BP_GLC=["info","40%","Glancing blows","40% of your auto-attacks glance off raid bosses for less damage. No stat stops that."];
const BP_POI=["hit","14%","Poison hit from gear","Poisons roll against spell hit, so they need 17% to never miss a raid boss. Precision gives the other 3%. Hit past the ability cap keeps making them land more often."];
const BP_DEF=["tank","440","Defense goal (120 from gear)","You start at 300, and the Anticipation talent (5/5) gives 20. That leaves 120 from gear and other sources, or 140 without the talent. 440 makes you immune to critical strikes from raid bosses. Each point past 300 cuts the boss's 5.6% crit chance by 0.04%. Defense keeps adding avoidance past 440."];
const BP_DEFW=["tank","Optional","440 Defense","Shield Block adds 75% block chance for 7 sec or 2 blocks. While it's up, blocks take the place of normal melee crits. 440 Defense also covers you between uses and while stunned. Anticipation gives 20, so it takes 120 from gear. Save it for bosses that hit very hard."];
const BP_DEFB=["tank","440","Defense goal (300 + 140 from gear)","Bears can't block, so Defense is how you stop critical strikes. Each point cuts the boss's 5.6% crit chance by 0.04%, helps you avoid hits and, with Thick Hide, adds 3 base armor that your bear form multiplies."];
const BP_EXT=["exp","14%","Expertise","6.5% removes dodges; 14% also removes parries. Boss parries speed up its next swing, so tanks value the full 14%."];
const BP_CR=["info","Crushing blows","Plan for crushes","Bosses can land crushing blows for 50% extra damage. Guides disagree on whether enough avoidance removes them, so keep Armor and Stamina high."];
const BP_ARM=["info","75%","Armor damage cap","Physical damage reduction tops out at 75%, which takes about 17,265 Armor against a raid boss. Armor does nothing against magic."];
const BP_HEAL=["none","None","Hit chance","Healing can't miss, so healers need no hit. Put the budget into healing power, Intellect and mana regeneration."];
const BP_HOT=["info","Crits","Heal-over-time crits","In Forever, Rejuvenation, Renew, Riptide and other heals over time can crit, so crit helps every heal you cast."];
const BISBP={
"warrior/arms":["Cap hit first, then stack Strength and crit.",[BP_MEL("8%"),BP_EXD,BP_GL]],
"warrior/fury":["Get 8% hit for your abilities, then weigh more hit against Strength and crit.",[BP_MEL("8%","This covers abilities such as Bloodthirst and Whirlwind."),...BP_DWF,BP_EXD,BP_GL]],
"warrior/protection":["Stamina and Armor to survive, hit and expertise for threat. Use Shield Block for crits; 440 Defense is optional.",[BP_DEFW,BP_MEL("8%","Missed Sunders and Shield Slams cost threat. Taunt rolls against spell hit, so it can still miss."),BP_EXT,BP_CR,BP_ARM]],
"paladin/holy":["No caps to chase. Healing power and mana come first.",[BP_HEAL,["info","Intellect","Mana pool","Holy paladins run on Intellect and mp5 in long fights, so a bigger mana pool pays off on every boss."]]],
"paladin/protection":["Reach 440 Defense (120 from gear with 5/5 Anticipation), then 5% hit, then Stamina and block.",[BP_DEF,BP_MEL("5%","The Precision talent gives the other 3%, for attacks and spells."),["hit","17%","Holy spell hit","Consecration and Holy Shield damage are spells, so they miss more often than your weapon swings. Judgement uses the 8% cap."],BP_EXT,BP_CR]],
"paladin/retribution":["Get 5% hit from gear, then Strength and crit.",[BP_MEL("5%","Precision gives the other 3%. Judgement uses this same 8% cap."),["hit","17%","Other Holy spells","Only spells such as Consecration, Exorcism and Holy Wrath need 17%. Precision gives 3%, and Divine Precision adds 8% if you take it. Don't chase this with gear."],BP_EXD,BP_GL]],
"hunter/beast-mastery":["Cap 8% ranged hit, then Agility and attack power.",[BP_MEL("8%","Ranged attacks use the same 8% cap."),["exp","Pets","Expertise helps your pet","Since Oct 15, your pet also gains from your Expertise."]]],
"hunter/marksmanship":["Cap 8% ranged hit, then Agility, crit and attack power.",[BP_MEL("8%","Ranged attacks use the same 8% cap.")]],
"hunter/survival":["Cap 5% hit from gear, then Agility.",[BP_MEL("5%","Surefooted gives the other 3%.")]],
"rogue/assassination":["Get 5% hit from gear for your abilities, then keep valuing hit for your poisons, next to Agility and crit.",[BP_MEL("5%","Precision gives the other 3%."),BP_POI,BP_DWR,BP_EXD,BP_GL]],
"rogue/combat":["Cap 5% hit from gear, then keep adding hit for white swings or Agility.",[BP_MEL("5%","Precision gives the other 3%."),BP_POI,BP_DWR,BP_EXD,BP_GL]],
"rogue/subtlety":["Get 5% hit from gear, then Agility and attack power.",[BP_MEL("5%","Precision gives the other 3%."),BP_POI,BP_DWR,BP_EXD,BP_GL]],
"priest/discipline":["No caps for healing. Holy Precision covers your Holy damage spells.",[BP_HEAL,BP_HOT]],
"priest/holy":["No caps to chase. Healing power and Spirit come first.",[BP_HEAL,BP_HOT]],
"priest/shadow":["Get 12% spell hit from gear, then spell damage.",[BP_SPL("12%","Shadow Focus gives the other 5% for Shadow spells.")]],
"shaman/elemental":["Get 12% spell hit from gear, then spell damage and crit.",[BP_SPL("12%","Tidal Focus gives the other 5%.")]],
"shaman/enhancement":["Get 8% hit from gear (7% for a Dwarf), then Strength, Agility and attack power.",[BP_MEL("8%","Stormstrike is a weapon strike, so it uses this cap too. If you also take Tidal Focus (5%), you only need 3%."),["hit","8%","Spell hit from gear","Shocks and Lightning Bolt need 17%. Maelstrom Weapon gives 9%, so the same 8% from gear caps them too."],BP_EXD,BP_GL]],
"shaman/restoration":["No caps to chase. Healing power and mp5 come first.",[BP_HEAL,BP_HOT]],
"mage/arcane":["Spell hit is your first goal, then spell damage.",[BP_SPL("17%","Frost's Precision talent (up to 6%) lowers this if you take it.")]],
"mage/fire":["Spell hit is your first goal, then spell damage and crit.",[BP_SPL("17%","Frost's Precision talent (up to 6%) lowers this if you take it."),["info","6%","Critical Mass","Critical Mass now gives 6% crit over 3 points, so crit from gear is worth a little less than in Classic."]]],
"mage/frost":["Get 11% spell hit from gear, then spell damage.",[BP_SPL("11%","Precision gives the other 6%.")]],
"warlock/affliction":["Get 12% spell hit from gear, then spell damage.",[BP_SPL("12%","Suppression gives the other 5%. It also cuts your threat by 20%.")]],
"warlock/demonology":["Spell hit is your first goal, then spell damage.",[BP_SPL("17%","Suppression (5%) lowers this if you take it.")]],
"warlock/destruction":["Spell hit is your first goal, then spell damage and crit.",[BP_SPL("17%","Suppression (5%) lowers this if you take it.")]],
"druid/balance":["Get 13% spell hit from gear, then spell damage.",[BP_SPL("13%","Nature's Reach gives the other 4% for Balance spells.")]],
"druid/feral-cat":["Cap 8% hit (4% from gear with Nature's Reach), then Agility and Strength.",[BP_MEL("4%","The Nature's Reach talent gives up to 4% (2/2), so you only need the other 4% from gear. Without it, you need the full 8%."),BP_EXD,BP_GLC]],
"druid/feral":["Armor first, then Defense up to 440, Stamina, Agility and dodge. Add hit and expertise for threat.",[BP_ARM,BP_DEFB,BP_CR,BP_MEL("4%","Nature's Reach gives the other 4%. Missed Mauls cost threat."),BP_EXT]],
"druid/restoration":["No caps to chase. Healing power and Spirit come first.",[BP_HEAL,BP_HOT]]};
function bisBP(sp){const b=BISBP[sp.k];if(!b)return "";const [sum,tiles]=b;
 return `<section class="card bbp bbx"><h3>Raid breakpoints: stats to hit before you stack the rest</h3><p class="bbps">${esc(sum)} <span>Raid bosses count as level 63.</span></p><div class="bbpg">${tiles.map(([k,v,l,n])=>`<div class="bbpt ${k}"><b${v.length>5?` class="${v.length>6?"w":"m"}"`:""}>${esc(v)}</b><p><strong>${esc(l)}:</strong> ${esc(n)}</p></div>`).join("")}</div></section>`}
