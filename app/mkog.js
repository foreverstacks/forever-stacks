const p=require('puppeteer-core'),fs=require('fs');(async()=>{const S='/mnt/project-files/gold-app/site/';const L=JSON.parse(fs.readFileSync(S+'og-list.json'));const only=process.argv[2];
const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu','--hide-scrollbars']});const pg=await b.newPage();await pg.setViewport({width:1200,height:630});
const jobs=[{id:'home',home:1},...L];for(const j of jobs){if(only&&!j.id.startsWith(only))continue;await pg.goto('http://localhost:8766/og-tpl.html#'+encodeURIComponent(JSON.stringify(j)),{waitUntil:'networkidle0'});await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:S+'og/'+j.id+'.jpg',type:'jpeg',quality:84})}
await b.close();console.log('done',jobs.length)})();
