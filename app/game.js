// game.js: the game every page is about, for schema.org "about" (search engines then tie each page to the game, whichever name people search).
// Official name from Blizzard: "World of Warcraft: Forever". People search "WoW Forever" and "World of Warcraft Forever" too.
const GAME={"@type":"VideoGame",name:"World of Warcraft: Forever",alternateName:["WoW Forever","World of Warcraft Forever"],
 gamePlatform:["PC","Mac"],publisher:{"@type":"Organization",name:"Blizzard Entertainment"},sameAs:"https://warcraft.wiki.gg/wiki/WoW_Forever"};
// A WebPage entry for a page: its name, description and address, part of the Forever Stacks site, about the game.
const webPage=(name,desc,url,type)=>({"@context":"https://schema.org","@type":type||"WebPage",name,description:desc,url,inLanguage:"en",
 isPartOf:{"@type":"WebSite",name:"Forever Stacks",url:"https://foreverstacks.com/"},about:GAME});
module.exports={GAME,webPage};
