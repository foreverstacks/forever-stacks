/* hand-drawn 24x24 glyphs; colours come from currentColor or fixed fills */
const ICONS={
ring:'<circle cx="12" cy="14" r="6" fill="none" stroke="#f5c542" stroke-width="2.4"/><path d="M9 7l3-4 3 4-3 2z" fill="#7fd3ff" stroke="#2a6a8a" stroke-width=".6"/>',
helm:'<path d="M5 15c0-6 3-10 7-10s7 4 7 10v3H5z" fill="#9aa3b5"/><path d="M5 15h14v3H5z" fill="#6b7385"/><path d="M11 9h2v6h-2z" fill="#2a2f3d"/><path d="M8 12h8v1.6H8z" fill="#2a2f3d"/>',
gearg:'<path d="M6 4h12l1 4-2 12H7L5 8z" fill="#4a8a3a"/><path d="M9 4c0 2 1.3 3 3 3s3-1 3-3" fill="none" stroke="#1d3a17" stroke-width="1.4"/><path d="M8 11h8M8 14h8" stroke="#a3d86a" stroke-width="1.2"/>',
chart:'<path d="M4 20V4M4 20h16" stroke="#c9a24a" stroke-width="1.6" fill="none"/><path d="M6 16l4-5 3 3 6-8" stroke="#f5c542" stroke-width="2" fill="none"/>',
coin:'<circle cx="12" cy="12" r="9" fill="#f5c542"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#a87b12" stroke-width="1.4"/><path d="M10 9h4l-1 6h-2z" fill="#a87b12"/>',
coins:'<ellipse cx="9" cy="17" rx="6" ry="2.6" fill="#a87b12"/><ellipse cx="9" cy="15.5" rx="6" ry="2.6" fill="#f5c542"/><ellipse cx="9" cy="13" rx="6" ry="2.6" fill="#a87b12"/><ellipse cx="9" cy="11.5" rx="6" ry="2.6" fill="#f5c542"/><circle cx="17" cy="9" r="5" fill="#e6b230" stroke="#a87b12" stroke-width="1.2"/><circle cx="17" cy="9" r="2" fill="#a87b12"/>',
herb:'<path d="M12 21V11" stroke="#6b8f3a" stroke-width="1.6"/><path d="M12 12C7 12 5 8 5 4c4 0 7 3 7 8z" fill="#7fbf4d"/><path d="M12 14c4 0 7-3 7-7-4 0-7 3-7 7z" fill="#a3d86a"/><circle cx="12" cy="9" r="2.2" fill="#e85d9a"/>',
lotus:'<path d="M12 20c-5 0-8-3-8-6 3 0 5 1 8 6zm0 0c5 0 8-3 8-6-3 0-5 1-8 6z" fill="#3b3550"/><path d="M12 19C9 15 9 9 12 5c3 4 3 10 0 14z" fill="#6c5a9e"/><path d="M12 19c-3-1-6-5-6-9 3 1 5 4 6 9zm0 0c3-1 6-5 6-9-3 1-5 4-6 9z" fill="#4a3f74"/>',
ore:'<path d="M4 17l3-8 6-3 6 4 1 7-7 3z" fill="#6d6a66"/><path d="M7 9l6-3 6 4-6 2z" fill="#8f8b85"/><path d="M9 13l3 1-1 3zm5-1l3 2-2 2z" fill="#e6c35a"/>',
bar:'<path d="M3 15l4-6h13l-3 6z" fill="#cfd5dc"/><path d="M3 15h14v3H3z" fill="#8f98a3"/><path d="M17 15l3-6v3l-3 6z" fill="#6c7580"/>',
arcanite:'<path d="M3 15l4-6h13l-3 6z" fill="#9b7bff"/><path d="M3 15h14v3H3z" fill="#6a4fd0"/><path d="M17 15l3-6v3l-3 6z" fill="#4d38a0"/>',
cloth:'<path d="M4 7c3-2 13-2 16 0v10c-3 2-13 2-16 0z" fill="#d9c9a8"/><path d="M4 7c3 2 13 2 16 0" stroke="#a8936b" stroke-width="1.2" fill="none"/><path d="M8 9v9m4-8v9m4-9v9" stroke="#bfae8a" stroke-width=".9"/>',
moon:'<path d="M4 7c3-2 13-2 16 0v10c-3 2-13 2-16 0z" fill="#c9d6f5"/><path d="M14 9a4 4 0 1 0 0 7 3.2 3.2 0 0 1 0-7z" fill="#5b74c9"/>',
leather:'<path d="M6 4h12l2 5-2 11H6L4 9z" fill="#9a6a3a"/><path d="M6 4l2 4h8l2-4" fill="#7a4f28"/><path d="M8 12h8m-8 3h8" stroke="#c48d55" stroke-width="1.1" stroke-dasharray="1.5 1.5"/>',
scale:'<path d="M12 3l7 5v8l-7 5-7-5V8z" fill="#2b2b33"/><path d="M12 6l4 3-4 3-4-3zm0 7l4 3-4 3-4-3z" fill="#4b4b58"/>',
flask:'<path d="M10 3h4v5l5 9c1 2 0 4-2 4H7c-2 0-3-2-2-4l5-9z" fill="#2c3550"/><path d="M6.5 15h11l1 2.5c.4 1-.2 1.5-1 1.5h-11c-.8 0-1.4-.5-1-1.5z" fill="#e0b13a"/><path d="M9 3h6" stroke="#c9a24a" stroke-width="1.6"/>',
potion:'<circle cx="12" cy="15" r="6" fill="#c2342e"/><path d="M10 4h4v6h-4z" fill="#8a8f99"/><circle cx="10" cy="13" r="1.4" fill="#ff8f85"/>',
dust:'<circle cx="8" cy="15" r="3" fill="#b88cf0"/><circle cx="14" cy="11" r="3.5" fill="#d1b0ff"/><circle cx="16" cy="17" r="2.4" fill="#9a6be0"/><circle cx="7" cy="8" r="1.3" fill="#e8dcff"/>',
essence:'<circle cx="12" cy="12" r="7" fill="#3c8de0"/><circle cx="12" cy="12" r="4" fill="#9fd0ff"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3" stroke="#bfe2ff" stroke-width="1.3"/>',
shard:'<path d="M12 2l5 8-5 12-5-12z" fill="#b48cff"/><path d="M12 2l5 8h-10z" fill="#d9c4ff"/>',
orb:'<circle cx="12" cy="12" r="8" fill="#f2c94c"/><circle cx="12" cy="12" r="5" fill="#fff3c2"/><circle cx="10" cy="10" r="1.6" fill="#fff"/>',
rune:'<path d="M6 4h12l2 8-8 9-8-9z" fill="#3a2a46"/><path d="M12 7v9m-3-6l3 3 3-3" stroke="#c070ff" stroke-width="1.6" fill="none"/>',
ammo:'<path d="M5 19L18 6" stroke="#9a7a4a" stroke-width="2"/><path d="M18 6l3-3-1 5zM5 19l-2 1 1-3" fill="#cfd5dc"/><path d="M7 15l-3-1m5-1l-3-1" stroke="#d94a3a" stroke-width="1.4"/>',
food:'<path d="M5 13c0-5 6-8 11-6 3 1 4 4 3 7-2 5-10 6-14-1z" fill="#c76f3c"/><path d="M15 6l3-3 1 2-2 3z" fill="#eee4d4"/>',
fish:'<path d="M3 12c4-5 11-5 15 0-4 5-11 5-15 0z" fill="#5fa8c9"/><path d="M18 12l3-3v6z" fill="#3d7d9b"/><circle cx="7" cy="11" r="1.1" fill="#123"/>',
scroll:'<path d="M6 4h11v14a2 2 0 0 1-2 2H6z" fill="#e8d6a6"/><path d="M6 4a2 2 0 0 0 0 4h2V4z" fill="#c9b07a"/><path d="M9 9h6m-6 3h6m-6 3h4" stroke="#8a6d3a" stroke-width="1"/>',
gear:'<path d="M5 6l7-3 7 3v6c0 4-3 7-7 9-4-2-7-5-7-9z" fill="#6c7a8c"/><path d="M12 5v14M7 9h10" stroke="#aeb9c7" stroke-width="1.3"/>',
crate:'<path d="M3 8l9-4 9 4v9l-9 4-9-4z" fill="#9a6a3a"/><path d="M3 8l9 4 9-4M12 12v9" stroke="#6b4422" stroke-width="1.2" fill="none"/>',
salt:'<path d="M5 9h14l-2 11H7z" fill="#d6d1c4"/><path d="M5 9l7-5 7 5" fill="#ece8dd"/><circle cx="10" cy="14" r="1" fill="#9b9586"/><circle cx="14" cy="16" r="1" fill="#9b9586"/>',
stone:'<path d="M5 17l2-8 7-3 5 5-2 7-8 1z" fill="#7d7a73"/><path d="M7 9l7-3 5 5" fill="#9c988f"/>',
/* classes */
warrior:'<path d="M5 3l11 11-2 2L3 5V3zm14 0v2L8 16l-2-2L17 3z" fill="currentColor"/><path d="M4 18l3-3 2 2-3 3zm16 0l-3-3-2 2 3 3z" fill="currentColor"/>',
paladin:'<path d="M9 3h6v6H9z" fill="currentColor"/><path d="M11 9h2v12h-2z" fill="currentColor"/><path d="M7 4h2v4H7zm8 0h2v4h-2z" fill="currentColor" opacity=".7"/>',
hunter:'<path d="M6 3c6 3 6 15 0 18" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6 3v18" stroke="currentColor" stroke-width=".8"/><path d="M4 12h16l-3-2m3 2l-3 2" stroke="currentColor" stroke-width="1.6" fill="none"/>',
rogue:'<path d="M14 3l2 2-7 9-2-2z" fill="currentColor"/><path d="M6 13l5 5-1 1-5-5zM5 18l2 2-2 1-1-1z" fill="currentColor"/><path d="M10 3l-2 2 7 9 2-2z" fill="currentColor" opacity=".55"/>',
priest:'<circle cx="12" cy="7" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 10h2v11h-2zM7 13h10v2H7z" fill="currentColor"/>',
shaman:'<path d="M13 2L6 13h5l-2 9 8-12h-5z" fill="currentColor"/>',
mage:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" stroke="currentColor" stroke-width="1.8"/><path d="M12 5l-2-2m2 2l2-2m-2 16l-2 2m2-2l2 2" stroke="currentColor" stroke-width="1.4"/>',
warlock:'<path d="M12 2c3 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 0 3 1 4 2 4 0-4-1-6 1-9z" fill="currentColor"/>',
druid:'<circle cx="12" cy="15" r="4" fill="currentColor"/><circle cx="6.5" cy="10" r="2" fill="currentColor"/><circle cx="10" cy="6.5" r="2" fill="currentColor"/><circle cx="14" cy="6.5" r="2" fill="currentColor"/><circle cx="17.5" cy="10" r="2" fill="currentColor"/>',
/* method types */
aoe:'<path d="M12 2l2 6 6-3-3 6 6 2-6 2 3 6-6-3-2 6-2-6-6 3 3-6-6-2 6-2-3-6 6 3z" fill="#7fc8ff"/>',
dungeon:'<path d="M4 21V9a8 8 0 0 1 16 0v12z" fill="#4a4f5c"/><path d="M7 21V10m3 11V8m4 13V8m3 13V10M5 13h14M5 17h14" stroke="#a8b0bf" stroke-width="1.2"/>',
grind:'<path d="M15 3l6 0 0 6-9 9-3 3-3-3 3-3z" fill="#cfd5dc"/><path d="M5 15l4 4-2 2-4-4z" fill="#8a5a2b"/>',
skin:'<path d="M4 18C9 13 14 6 20 4c-1 6-8 11-13 16z" fill="#cfd5dc"/><path d="M4 18l3 2-2 2-3-2z" fill="#8a5a2b"/>',
gather:'<path d="M4 20L16 8" stroke="#8a5a2b" stroke-width="2.2"/><path d="M11 4c4 0 8 2 10 6-4-1-7-1-9 1-1-2-1-4-1-7z" fill="#aeb9c7"/>',
pick:'<path d="M6 9h12l1 11H5z" fill="#8a5a2b"/><path d="M8 9c0-4 8-4 8 0" stroke="#c9a24a" stroke-width="1.6" fill="none"/><circle cx="12" cy="14" r="2" fill="#f5c542"/>',
craft:'<path d="M3 14h13l4-3H8z" fill="#7d8794"/><path d="M7 14h7v3H7zM5 20h11l-2-3H7z" fill="#5a636e"/>',
group:'<circle cx="8" cy="8" r="3" fill="#c9a24a"/><circle cx="16" cy="8" r="3" fill="#c9a24a"/><circle cx="12" cy="6" r="3" fill="#f5c542"/><path d="M3 20c0-5 4-7 9-7s9 2 9 7z" fill="#a87b12"/>',
/* ui */
flips:'<path d="M4 8h13l-3-3m6 11H7l3 3" stroke="#f5c542" stroke-width="2" fill="none"/>',
prices:'<path d="M4 20V10m5 10V5m5 15v-8m5 8V8" stroke="#f5c542" stroke-width="2.4"/>',
watch:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" fill="#f5c542"/>',
classes:'<path d="M5 6l7-3 7 3v6c0 4-3 7-7 9-4-2-7-5-7-9z" fill="#f5c542"/><path d="M12 6v12M8 10h8" stroke="#3a2c06" stroke-width="1.6"/>',
atlas:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="#e8d6a6"/><path d="M9 4v14m6-12v14" stroke="#8a6d3a" stroke-width="1"/><path d="M11 10l3 3m0-3l-3 3" stroke="#b3261e" stroke-width="1.4"/>',
passive:'<path d="M7 3h10v3l-4 6 4 6v3H7v-3l4-6-4-6z" fill="#e8d6a6"/><path d="M9 18h6v2H9zm1-12h4l-2 3z" fill="#c9a24a"/>',
up:'<path d="M12 5l7 9h-4v5H9v-5H5z" fill="#4ade80"/>',
down:'<path d="M12 19l7-9h-4V5H9v5H5z" fill="#f87171"/>',
deal:'<path d="M3 12l9-9h8v8l-9 9z" fill="#c9a24a"/><circle cx="16" cy="8" r="1.8" fill="#151926"/>',
scroll2:'<path d="M6 4h11v14a2 2 0 0 1-2 2H6z" fill="#e8d6a6"/><path d="M9 9h6m-6 3h6m-6 3h4" stroke="#8a6d3a" stroke-width="1"/>'
};
const HERBS=/lotus|bloom|foil|sage|leaf|weed|root|thistle|kingsblood|briarthorn|mageroyal|steelbloom|icecap|sansam|sungrass|gromsblood|khadgar|goldthorn|stranglekelp|wildvine|lichen|blindweed|wintersbite|stranglevine|purple lotus|firebloom|liferoot|fadeleaf/i;
function itemIcon(n){const s=n.toLowerCase();
 if(/black lotus/.test(s))return"lotus";
 if(/mooncloth/.test(s))return"moon";
 if(/arcanite/.test(s))return"arcanite";
 if(/deeprock salt|^salt$/.test(s))return"salt";
 if(/^(pattern|formula|plans|recipe|schematic)|compendium|tome|book|writ|volume|note/.test(s))return"scroll";
 if(/waylaid crate|crate|junkbox|lockbox/.test(s))return"crate";
 if(/righteous orb/.test(s))return"orb";
 if(/dark rune|blood shard|power crystal|ruby|pearl|malachite|bloodstone|crystal/.test(s)&&!/arcane crystal/.test(s))return"rune";
 if(/arcane crystal|shard/.test(s))return"shard";
 if(/essence of|ichor/.test(s))return"essence";
 if(/dust|essence|mote/.test(s))return"dust";
 if(/flask|elixir|oil$|vial|water$/.test(s))return"flask";
 if(/potion/.test(s))return"potion";
 if(/arrow|shot|shells|slugs|pellets/.test(s))return"ammo";
 if(/bar$/.test(s))return"bar";
 if(/ore$|dark iron residue/.test(s))return"ore";
 if(/stone|weightstone|grinding/.test(s))return"stone";
 if(/cloth|bolt of|silk|wool|linen|mageweave|thread|bandage/.test(s))return"cloth";
 if(/dragonscale|turtle scale|scorpid scale|scale$/.test(s)&&!/fish scale/.test(s))return"scale";
 if(/leather|hide|scraps|pelt|fur/.test(s))return"leather";
 if(HERBS.test(s)||/peacebloom|silverleaf|earthroot|bruiseweed|swiftthistle|wild steelbloom/.test(s))return"herb";
 if(/raw |snapper|salmon|eel|cod|catfish|trout|albacore|yellowtail|squid|mightfish|lobster|fish|redgill|halibut|blackmouth/.test(s))return"fish";
 if(/meat|egg|clam|steak|spices|bologna|apple|watermelon|delight|soup|leg|intestines|pumpkin|tea|brandy|tawny|shellfish/.test(s))return"food";
 return"gear"}
const ic=(name,cls,title)=>`<svg class="ico ${cls||""}" viewBox="0 0 24 24" aria-hidden="${title?"false":"true"}"${title?` role="img" aria-label="${title}"`:""}>${ICONS[name]||ICONS.gear}</svg>`;
const slot=(name,cls)=>`<span class="slot ${cls||""}">${ic(name)}</span>`;
