// Holy Priest: raid healing. Verified 2026-12-21 against Forever client data and live tooltips.
// Builds: Wowhead "General Raid" and "Throughput Raid" (Dec 2026), cross-checked with Icy Veins (Dec 13) and Method.
// Note: Wowhead's text says Soul Warding removes the Shield cooldown and cuts its cost by 60%; the live Forever talent
// is -4 sec cooldown and -15% mana (Power Word: Shield itself has a 4 sec cooldown), so the guide uses the live numbers.
module.exports = {
 cls: "priest", spec: "Holy", slug: "holy", tree: 1, role: "Healer",
 blurb: "The raid's flexible healer: strong single-target heals, group heals and Prayer of Mending, with the most tools for mana control.",
 difficulty: 2,
 strengths: ["Heals for the right amount with ranks of Greater Heal", "Prayer of Mending heals whoever gets hit next, five times", "Fear Ward, Dispel Magic and Abolish Disease for the raid"],
 weaknesses: ["Big heals have long casts", "Group healing costs a lot of mana", "Needs to plan mana on long fights"],
 activities: [{
  id: "raiding", name: "Raid Healing", format: "heal", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Holy Priest Raid Healing Build and Guide",
  desc: "The Holy Priest raid healing build for WoW Forever: talents explained, which heal to cast in every situation, mana control with Litany of Light and downranked Greater Heal, dispels and cooldowns.",
  intro: "Healing is not a rotation. You watch health bars and incoming damage and pick the cheapest spell that saves the player in time. This guide teaches which spell fits which situation, so you stay useful and keep mana for the end of the fight.",
  builds: [{
   id: "general", name: "General Raid", def: true, levels: "60", diff: 2,
   summary: "20 points in Discipline for Meditation, Inner Focus and a better Shield, 31 in Holy for Divine Fury and Prayer of Mending. Works whether you heal a tank or the raid.",
   pros: ["Faster Greater Heal and Heal (Divine Fury)", "Meditation keeps half your regeneration while casting", "Inner Focus for a free, likely-critical big heal"],
   cons: ["Less critical chance than the throughput build", "No Holy Nova"],
   talents: {"Twin Disciplines":5,"Mental Strength":5,"Mental Agility":2,"Inner Focus":1,"Improved Power Word: Shield":3,"Meditation":3,"Soul Warding":1,
    "Twilight Focus":3,"Improved Renew":3,"Holy Specialization":2,"Divine Fury":5,"Inspiration":3,"Improved Healing":3,"Holy Binding":1,"Litany of Light":1,"Spirit of Redemption":1,"Spiritual Guidance":5,"Spiritual Healing":3,"Prayer of Mending":1},
   why: {
    "Twin Disciplines": ["core", "+5% healing from instant spells: Renew, Power Word: Shield and Prayer of Mending."],
    "Mental Strength": ["core", "+10% Intellect: a bigger mana pool for long fights."],
    "Mental Agility": ["flex", "Cheaper instant spells (Renew, Shield, Prayer of Mending).", "Silent Resolve if you pull threat in small raids."],
    "Inner Focus": ["core", "Every 3 min: your next spell is free and has +25% critical chance. Put it on a max-rank Greater Heal or Prayer of Healing."],
    "Improved Power Word: Shield": ["core", "Shields absorb 20% more."],
    "Meditation": ["core", "50% of your mana regeneration continues while you cast. The biggest mana talent for a healer who never stops casting."],
    "Soul Warding": ["core", "Power Word: Shield costs 15% less and its 4 sec cooldown is gone, so you can shield several players in a row."],
    "Twilight Focus": ["flex", "70% chance not to lose cast time when hit. Most useful when you are hit by raid-wide damage.", "Holy Specialization for more critical heals if you rarely take damage."],
    "Improved Renew": ["core", "+15% healing from Renew."],
    "Holy Specialization": ["flex", "+2% critical chance on Holy spells. Critical heals also trigger Inspiration."],
    "Divine Fury": ["core", "Heal and Greater Heal cast 0.5 sec faster. A 2.5 sec Greater Heal reacts to tank damage in time."],
    "Inspiration": ["core", "Critical heals give the target 25% more armor for 15 sec. Strong on tanks."],
    "Improved Healing": ["core", "Lesser Heal, Heal, Greater Heal and Prayer of Mending cost 15% less: your main heals."],
    "Holy Binding": ["flex", "Flash Heal on someone else also heals you for 50%. Useful when raid damage hits you too.", "A second point in Litany of Light for more mana back."],
    "Litany of Light": ["core", "Mana back when your heal is a different spell from your last one. Alternate Greater Heal and Heal on a tank to keep it working."],
    "Spirit of Redemption": ["core", "Required for Prayer of Mending. If you die, you keep healing for free for 15 sec."],
    "Spiritual Guidance": ["core", "Adds 25% of your Spirit as healing power."],
    "Spiritual Healing": ["core", "+10% healing on all your heals."],
    "Prayer of Mending": ["core", "The capstone: heals the next player who takes damage, then jumps up to 5 times within 20 yards. 10 sec cooldown. Cast it every time it is ready."]
   }
  }, {
   id: "throughput", name: "Throughput Raid", levels: "60", diff: 3, whyFrom: "general",
   summary: "Drops Divine Fury and Inner Focus for 5 points of Holy Specialization and Holy Nova. More critical heals and group healing, slower tank heals.",
   pros: ["+3% more critical heals than the main build", "Holy Nova for stacked groups", "Holy Reach widens Prayer of Healing"],
   cons: ["Greater Heal is back to a 3 sec cast", "Weak if you are the only tank healer"],
   talents: {"Twin Disciplines":5,"Mental Strength":5,"Mental Agility":3,"Improved Power Word: Shield":3,"Meditation":3,"Soul Warding":1,
    "Twilight Focus":3,"Improved Renew":3,"Holy Specialization":5,"Holy Nova":1,"Inspiration":3,"Holy Reach":1,"Improved Healing":3,"Holy Binding":1,"Litany of Light":1,"Spirit of Redemption":1,"Spiritual Guidance":5,"Spiritual Healing":3,"Prayer of Mending":1},
   why: {
    "Holy Specialization": ["core", "+5% critical chance on Holy spells, so more Inspiration procs."],
    "Holy Nova": ["situational", "Heals your party around you with no threat. Only worth casting when your group is stacked on you."],
    "Holy Reach": ["flex", "Prayer of Healing and Holy Nova reach 10% further."],
    "Mental Agility": ["core", "All 3 points: Renew, Shield and Prayer of Mending cost 10% less."]
   },
   note: "Only use this build in an organized raid where other healers keep the tank up."
  }],
  sections: [
   {id: "spells", t: "Your Spells and Their Jobs", type: "list", q: 1, items: [
    {a: "Greater Heal", t: "Most healing per mana. The main tank heal. Use a lower rank when the tank needs less, so nothing is wasted."},
    {a: "Heal", t: "Cheaper and smaller. Alternate it with Greater Heal on a tank so Litany of Light keeps refunding mana."},
    {a: "Flash Heal", t: "Fast but the least healing per mana. Emergencies only."},
    {a: "Power Word: Shield", t: "Instant absorb, and a shielded target is not pushed back by damage. The target cannot be shielded again for 15 sec."},
    {a: "Renew", t: "Healing over 15 sec. For steady damage and for when you have to move."},
    {a: "Prayer of Mending", t: "On the tank or whoever is about to be hit, when the last one is used up. It heals and jumps up to 5 times. 10 sec cooldown."},
    {a: "Prayer of Healing", t: "Heals the target and their whole party. Worth its high cost when most of that party is hurt."}
   ]},
   {id: "prepull", t: "Before the Pull", type: "steps", items: [
    {a: "Prayer of Fortitude", t: "Stamina for the raid. Power Word: Fortitude on anyone who joins late."},
    {a: "Divine Spirit", t: "Spirit for the casters and healers."},
    {a: "Inner Fire", t: "Extra armor for you."},
    {a: "Fear Ward", t: "On the tank before a fear. Every Forever priest has it; it lasts 3 min and has a 3 min cooldown."},
    {a: "Prayer of Mending", t: "On the tank, about 2 sec before the pull."},
    {t: "Do not put Renew on the tank before the pull. Its ticks can pull the boss onto you."}
   ]},
   {id: "situations", t: "What to Cast When", type: "cards", q: 1, items: [
    {t: "Someone is about to die", a: ["Flash Heal"], x: "Fast, but it costs a lot. Don't start with Prayer of Mending here, because it only heals after the next hit or direct heal."},
    {t: "The tank takes steady damage", a: ["Renew", "Greater Heal", "Prayer of Mending"], x: "Keep Renew on them and use Greater Heal, in a lower rank when the full rank would overheal. Add Prayer of Mending when the last one is used up. A new one replaces the old one."},
    {t: "A whole party is hurt", a: ["Prayer of Healing", "Prayer of Mending"], x: "Prayer of Healing heals your target's party, not only your own. With Inner Focus it costs no mana. Prayer of Mending jumps up to 5 times, to players within 20 yards."},
    {t: "A big hit is coming", a: ["Power Word: Shield", "Greater Heal"], x: "Shield right before it. Start Greater Heal early too, and cancel it if nobody needs it."},
    {t: "Low on mana, or little damage", a: ["Renew", "Greater Heal", "Heal"], x: "Use Renew and lower ranks, and switch between two different heals when both would help. Litany of Light then gives back 10% of the base cost."},
    {t: "Prayer of Mending is stuck", a: ["Prayer of Mending", "Heal"], x: "If it sits on someone who isn't getting hit, a cheap direct heal makes it jump. Renew won't."}
   ]},
   {id: "mana", t: "Mana Management", type: "list", q: 1, items: [
    {a: "Meditation", t: "Half your regeneration keeps going while you cast, so Spirit and mana regeneration on gear count all fight."},
    {a: "Litany of Light", t: "Switch spells between heals. Two Greater Heals in a row get no refund; Greater Heal then Heal does."},
    {a: "Greater Heal", t: "Lower ranks cost much less. Match the rank to the damage instead of casting max rank every time."},
    {a: "Inner Focus", t: "A free spell every 3 min. Use it whenever it is ready on a big heal, do not hold it all fight."},
    {t: "Stop casting for a moment when nothing needs healing. Overhealing wastes more mana than anything else."}
   ]},
   {id: "overheal", t: "Avoiding Overhealing", type: "list", items: [
    {t: "Start a Greater Heal before the tank is low, but cancel it (move or press Escape) if another heal lands first."},
    {t: "Use Prayer of Mending and Shield on whoever is about to be hit. They only heal when damage happens."},
    {t: "Agree on assignments: one healer on each tank, the rest on groups."}
   ]},
   {id: "utility", t: "Dispels and Utility", type: "list", items: [
    {a: "Dispel Magic", t: "Removes 2 harmful magic effects from a friendly target. Your raid leader will name which debuffs to remove."},
    {a: "Abolish Disease", t: "Removes a disease now and again every 5 sec for 20 sec."},
    {a: "Fade", t: "Lowers your threat for 10 sec when a pull or a big heal draws attention."},
    {a: "Power Word: Shield", t: "A shield lets the target cast without being pushed back: use it on another healer who is being hit."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", items: [
    {t: "Inner Focus", a: ["Inner Focus"], x: "3 min cooldown. Free spell with +25% critical chance: best on max-rank Greater Heal or Prayer of Healing."},
    {t: "Fear Ward", a: ["Fear Ward"], x: "3 min cooldown. Put it on the tank before a boss fears."},
    {t: "Spirit of Redemption", a: ["Spirit of Redemption"], x: "If you die, you keep healing for free for 15 sec. Keep casting your biggest heals."}
   ]},
   {id: "position", t: "Positioning", type: "list", items: [
    {t: "Stay within 40 yards of your targets and out of boss cleaves and fire on the ground."},
    {t: "Prayer of Mending jumps only to players within 20 yards of the last target: it works best when the raid is stacked."},
    {t: "Prayer of Healing reaches party members within 40 yards of the target, not of you."}
   ]},
   {id: "dps", t: "Damage When There Is Nothing to Heal", type: "text", items: [
    {t: "Only when healing is not needed and your mana is high. [[Smite]] and [[Holy Fire]] cost mana you may need later; on long fights, regenerating is usually worth more."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Healing power", x: "Bigger heals, and Spiritual Guidance adds Spirit on top."},
    {t: "Intellect", x: "A bigger mana pool and more critical heals."},
    {t: "Spirit and mana regeneration", x: "With Meditation half your regeneration works while casting."},
    {t: "Critical chance", x: "Critical heals trigger Inspiration on the target."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Casting Flash Heal as your main heal", x: "It heals the least per mana. Save it for emergencies."},
    {t: "Casting the same heal twice in a row", x: "Litany of Light only refunds when the spell changes."},
    {t: "Prayer of Mending while someone is about to die", x: "Save that player first with Flash Heal."},
    {t: "Holding Prayer of Mending", x: "It has a 10 sec cooldown and only heals after a hit or a direct heal. Cast it again when the last one is used up."},
    {t: "Renew on the tank before the pull", x: "The healing ticks can pull the boss onto you."},
    {t: "Always casting max rank", x: "Downranked Greater Heal saves mana when the tank only needs part of a heal."}
   ]}
  ],
  links: [["bis/priest/holy", "Holy Priest BiS Gear"], ["ench/priest/holy", "Holy Priest Enchants"], ["cons/priest", "Priest Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/priest", "2026-12-21"],
   ["Wowhead: Holy Priest talent builds", "https://www.wowhead.com/forever/guide/classes/priest/holy/talent-builds-pve-healer", "2026-12"],
   ["Icy Veins: Holy Priest talents", "https://www.icy-veins.com/wow-forever/holy-priest-healer-pve-spec-builds-talents", "2026-12-13"],
   ["Method: Holy Priest guide", "https://www.method.gg/wow-forever", "2026-12-16"]
  ]
 }]
};

/* more published builds (Dec 21): calculator strings from guides dated Dec 20-21, decoded and checked by mkrot; sources credited as a web search */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 let P = null; try { P = require("../why/priest.js") } catch (_) {}
 const pk = (t, x) => {const p = P ? P(t) : {}; return Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n] || p[n]]))};
 const GS = ["Google search: published WoW Forever priest builds", "https://www.google.com/search?q=wow+forever+priest+talent+builds", "2026-12-21"];
 {const A = M.activities.find(x => x.id === "raiding"); const b = {id: "17-34-0", name: "17/34/0 Raid Build", levels: "60", diff: 2, for: "Raid healing with Prayer of Mending",
   summary: "34 points in Holy for Divine Fury, Spiritual Guidance, Holy Binding and Prayer of Mending, 17 in Discipline for Mental Strength, Meditation and Inner Focus.",
   pros: ["Prayer of Mending and Holy Binding", "Full Holy Specialization"], cons: ["No Improved Power Word: Shield"],
   talents: {"Twin Disciplines": 5, "Mental Strength": 5, "Mental Agility": 3, "Inner Focus": 1, "Meditation": 3, "Twilight Focus": 2, "Improved Renew": 3, "Holy Specialization": 5, "Divine Fury": 5, "Inspiration": 3, "Improved Healing": 3, "Holy Binding": 1, "Litany of Light": 2, "Spirit of Redemption": 1, "Spiritual Guidance": 5, "Spiritual Healing": 3, "Prayer of Mending": 1},
   why: null, note: "Healing with this build: Renew, Prayer of Mending, a downranked Greater Heal as the main tank heal, swap heals for Litany of Light, Flash Heal only in emergencies."}; b.why = pk(b.talents); A.builds.push(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
 {const R = M.activities.find(x => x.id === "raiding"); const b = {id: "21-30-0", name: "Holy Priest Dungeon Build", levels: "60", diff: 2, for: "5-player dungeons",
   summary: "30 points in Holy for Divine Fury and Spiritual Guidance, 21 in Discipline for Improved Power Word: Shield and Penance.",
   pros: ["Penance for fast tank healing", "Stronger Power Word: Shield"], cons: ["No Prayer of Mending"],
   talents: {"Twin Disciplines": 5, "Mental Strength": 5, "Mental Agility": 3, "Inner Focus": 1, "Improved Power Word: Shield": 3, "Meditation": 3, "Penance": 1, "Improved Renew": 3, "Holy Specialization": 5, "Divine Fury": 5, "Inspiration": 3, "Improved Healing": 3, "Holy Binding": 1, "Litany of Light": 2, "Spirit of Redemption": 1, "Spiritual Guidance": 4, "Spiritual Healing": 3},
   why: null, note: "Healing with this build: Renew on the tank, Penance on cooldown, a downranked Greater Heal, Flash Heal in emergencies."}; b.why = pk(b.talents); b.def = true;
 M.activities.push({id: "dungeons", name: "Dungeons", format: R.format, verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Holy Priest Dungeon Healing Build", desc: "The Holy Priest dungeon healing build for WoW Forever: Penance and a stronger Power Word: Shield for 5-player dungeons, and how to heal a group.", intro: "In dungeons you heal one tank and four players, so Penance and Power Word: Shield matter more than Prayer of Mending.",
  builds: [b], sections: R.sections.filter(s => ["spells", "prepull", "situations", "mana", "utility", "cds", "mistakes"].includes(s.id)).concat([]),
  links: R.links, sources: R.sources.concat([GS])});}
})();
