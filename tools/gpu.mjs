import p from 'puppeteer-core';
for (const extra of [[],['--force_high_performance_gpu']]) for (const headless of [true,false]){
 const b=await p.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless,args:['--no-first-run','--ignore-gpu-blocklist','--use-angle=d3d11',...extra]});
 const pg=await b.newPage();
 const r=await pg.evaluate(()=>{const g=document.createElement('canvas').getContext('webgl2',{powerPreference:'high-performance'});const e=g.getExtension('WEBGL_debug_renderer_info');return [g.getParameter(e.UNMASKED_RENDERER_WEBGL),g.getParameter(g.MAX_TEXTURE_SIZE),!!g.getExtension('EXT_color_buffer_float')]});
 console.log(headless,extra,r); await b.close();
}
