// Raid stat breakpoints per spec (raid bosses count as level 63). Injected after bisv.js.
const BP_MEL=(gear,tal)=>["hit",gear,"Hit chance from gear",`Attacks need 8% hit to never miss a raid boss.${tal?` ${tal}`:""}`];
const BP_SPL=(gear,tal)=>["hit",gear,"Hit chance from gear",`Spells need 17% hit to never miss a raid boss.${tal?` ${tal}`:""}`];
const BP_DW=["dw","27–29%","Dual-wield auto-attacks","White swings miss far more when you hold two weapons. Abilities still only need 8%, and hit past 8% keeps making your auto-attacks land more often."];
const BP_EXD=["exp","6.5%","Expertise","Removes the boss's chance to dodge your attacks. Attacking from behind already avoids parries."];
const BP_GL=["info","40%","Glancing blows","40% of your auto-attacks glance off raid bosses. No stat stops that, but weapon skill makes each one hurt less: they lose 35% damage at 300 skill, 15% at 305 and 5% at 308. Skill past 308 doesn't shrink it further."];
// Cat Form: no guide shows weapon skill changing glancing blows there, so the tile doesn't promise it
const BP_GLC=["info","40%","Glancing blows","40% of your auto-attacks glance off raid bosses for less damage. No stat stops that."];
const BP_POI=["hit","17%","Poison hit","Poisons roll against spell hit, not melee hit, so they need 17% to never miss a raid boss. Hit past 8% keeps making them land more often."];
const BP_DEF=["tank","440","Defense (300 + 140 from gear)","Makes you immune to critical strikes from raid bosses. Each point past 300 cuts the boss's 5.6% crit chance by 0.04%. Defense keeps adding avoidance past 440."];
const BP_EXT=["exp","14%","Expertise","6.5% removes dodges; 14% also removes parries. Boss parries speed up its next swing, so tanks value the full 14%."];
const BP_CR=["info","Crushing blows","Plan for crushes","Bosses can land crushing blows for 50% extra damage. Guides disagree on whether enough avoidance removes them, so stack Armor and Stamina after Defense."];
const BP_ARM=["info","75%","Armor damage cap","Physical damage reduction tops out at 75%, which takes about 17,265 Armor against a raid boss. Armor does nothing against magic."];
const BP_HEAL=["none","None","Hit chance","Healing can't miss, so healers need no hit. Put the budget into healing power, Intellect and mana regeneration."];
const BP_HOT=["info","Crits","Heal-over-time crits","In Forever, Rejuvenation, Renew, Riptide and other heals over time can crit, so crit helps every heal you cast."];
const BISBP={
"warrior/arms":["Cap hit first, then stack Strength and crit.",[BP_MEL("8%"),BP_EXD,BP_GL]],
"warrior/fury":["Get 8% hit for your abilities, then weigh more hit against Strength and crit.",[BP_MEL("8%","The Furious Precision talent adds hit for the off-hand only."),BP_DW,BP_EXD,BP_GL]],
"warrior/protection":["Reach 440 Defense before anything else, then hit so Sunder and Taunt land.",[BP_DEF,BP_MEL("8%","Missed Sunders and Taunts cost threat."),BP_EXT,BP_CR,BP_ARM]],
"paladin/holy":["No caps to chase. Healing power and mana come first.",[BP_HEAL,["info","Intellect","Mana pool","Holy paladins run on Intellect and mp5 in long fights, so a bigger mana pool pays off on every boss."]]],
"paladin/protection":["Reach 440 Defense, then 5% hit, then Stamina and block.",[BP_DEF,BP_MEL("5%","The Precision talent gives the other 3%, for attacks and spells."),["hit","17%","Holy spell hit","Consecration, Holy Shield damage and Judgement are spells, so they miss more often than your weapon swings."],BP_EXT,BP_CR]],
"paladin/retribution":["Cap 8% hit for your weapon, then Strength and crit.",[BP_MEL("8%"),["hit","17%","Holy spell hit","Judgements and seals that deal spell damage need 17% to never miss. Most Ret paladins stop at 8% and accept a few missed spells."],BP_EXD,BP_GL]],
"hunter/beast-mastery":["Cap 8% ranged hit, then Agility and attack power.",[BP_MEL("8%","Ranged attacks use the same 8% cap."),["exp","Pets","Expertise helps your pet","Since Oct 15, your pet also gains from your Expertise."]]],
"hunter/marksmanship":["Cap 8% ranged hit, then Agility, crit and attack power.",[BP_MEL("8%","Ranged attacks use the same 8% cap.")]],
"hunter/survival":["Cap 5% hit from gear, then Agility.",[BP_MEL("5%","Surefooted gives the other 3%.")]],
"rogue/assassination":["Cap 8% hit for your abilities, then keep valuing hit for your poisons, next to Agility and crit.",[BP_MEL("8%"),BP_POI,BP_DW,BP_EXD,BP_GL]],
"rogue/combat":["Cap 5% hit from gear, then keep adding hit for white swings or Agility.",[BP_MEL("5%","Precision gives the other 3%."),BP_POI,BP_DW,BP_EXD,BP_GL]],
"rogue/subtlety":["Cap 8% hit, then Agility and attack power.",[BP_MEL("8%"),BP_POI,BP_DW,BP_EXD,BP_GL]],
"priest/discipline":["No caps for healing. Holy Precision covers your Holy damage spells.",[BP_HEAL,BP_HOT]],
"priest/holy":["No caps to chase. Healing power and Spirit come first.",[BP_HEAL,BP_HOT]],
"priest/shadow":["Get 12% spell hit from gear, then spell damage.",[BP_SPL("12%","Shadow Focus gives the other 5% for Shadow spells.")]],
"shaman/elemental":["Spell hit is your first goal, then spell damage and crit.",[BP_SPL("17%","A spell-hit talent lowers what you need from gear by whatever it gives.")]],
"shaman/enhancement":["Cap 8% hit (7% for a Dwarf), then Strength, Agility and attack power.",[BP_MEL("8%","Dwarves only need 7%."),["hit","17%","Spell hit for shocks","Shocks and Stormstrike's spell side miss more than melee. Most Enhancement shamans stop at 8%."],BP_EXD,BP_GL]],
"shaman/restoration":["No caps to chase. Healing power and mp5 come first.",[BP_HEAL,BP_HOT]],
"mage/arcane":["Spell hit is your first goal, then spell damage.",[BP_SPL("17%","Frost's Precision talent (up to 6%) lowers this if you take it.")]],
"mage/fire":["Spell hit is your first goal, then spell damage and crit.",[BP_SPL("17%","Frost's Precision talent (up to 6%) lowers this if you take it."),["info","6%","Critical Mass","Critical Mass now gives 6% crit over 3 points, so crit from gear is worth a little less than in Classic."]]],
"mage/frost":["Get 11% spell hit from gear, then spell damage.",[BP_SPL("11%","Precision gives the other 6%.")]],
"warlock/affliction":["Get 12% spell hit from gear, then spell damage.",[BP_SPL("12%","Suppression gives the other 5%. It also cuts your threat by 20%.")]],
"warlock/demonology":["Spell hit is your first goal, then spell damage.",[BP_SPL("17%","Suppression (5%) lowers this if you take it.")]],
"warlock/destruction":["Spell hit is your first goal, then spell damage and crit.",[BP_SPL("17%","Suppression (5%) lowers this if you take it.")]],
"druid/balance":["Get 13% spell hit from gear, then spell damage.",[BP_SPL("13%","Nature's Reach gives the other 4% for Balance spells.")]],
"druid/feral-cat":["Cap 8% hit, then Agility and Strength.",[BP_MEL("8%"),BP_EXD,BP_GLC]],
"druid/feral":["Reach 440 Defense, then hit and Stamina. Bear Form armor carries the rest.",[BP_DEF,BP_MEL("8%","Missed Maul and Swipe cost threat."),BP_EXT,BP_CR,BP_ARM]],
"druid/restoration":["No caps to chase. Healing power and Spirit come first.",[BP_HEAL,BP_HOT]]};
function bisBP(sp){const b=BISBP[sp.k];if(!b)return "";const [sum,tiles]=b;
 return `<section class="card bbp bbx"><h3>Raid breakpoints: stats to hit before you stack the rest</h3><p class="bbps">${esc(sum)} <span>Raid bosses count as level 63.</span></p><div class="bbpg">${tiles.map(([k,v,l,n])=>`<div class="bbpt ${k}"><b${v.length>5?` class="${v.length>6?"w":"m"}"`:""}>${esc(v)}</b><p><strong>${esc(l)}:</strong> ${esc(n)}</p></div>`).join("")}</div></section>`}
