// Gera os PNGs das redes a partir de artes.html. Requer Playwright.
const {chromium}=require('playwright'),path=require('path');
(async()=>{
  const b=await chromium.launch(),url='file://'+path.join(__dirname,'artes.html');
  for(const [ids,escala] of [[['p1','p2','p3','p4','p5','p6','r1','r2','r3','r4','r5','og'],1],[['capa'],2]]){
    const p=await b.newPage({viewport:{width:1300,height:1400},deviceScaleFactor:escala});
    await p.goto(url);await p.evaluate(()=>document.fonts.ready);
    for(const id of ids)await p.locator('#'+id).screenshot({path:path.join(__dirname,id==='og'?'../assets/og.png':`posts/${id==='capa'?'capa-linkedin':(id[0]==='r'?'reserva-':'post-')+id[1]}.png`)});
  }
  await b.close();
})();
