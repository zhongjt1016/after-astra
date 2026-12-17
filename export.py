from pathlib import Path
import json,base64,re
root=Path(__file__).resolve().parent
p=root/"after-astra.html"
assets={f.name:"data:image/webp;base64,"+base64.b64encode(f.read_bytes()).decode() for f in root.glob("*.webp")}
read=lambda n:(root/n).read_text(encoding="utf-8")
html=read('index.html').replace('<link rel="preload" as="image" href="lens.webp">','').replace('<link rel="stylesheet" href="deck.css">','<style>'+read('deck.css')+'</style>')
def js(match):
 name=match[1]
 data=read(name)
 if name=='deck.js':
  data='const assets='+json.dumps(assets)+';\nfunction embed(s){return s.replace(/(src=")([a-z0-9]+\\.webp)"/gi,(_,a,n)=>a+assets[n]+\'"\')}\n'+data
  data=data.replace("main.innerHTML=page.join('')","main.innerHTML=embed(page.join(''))").replace("content.innerHTML=html;","content.innerHTML=embed(html);").replace("n<6?extra[n]:","n<6?embed(extra[n]):")
  data=data.replace("history.replaceState(null,'','#'+(n+1));","{try{history.replaceState(null,'','#'+(n+1))}catch{}}")
 return "<script>"+data+"</script>"
html=re.sub(r'<script src="(.*?)"></script>',js,html)
assert '<script src=' not in html and len(assets)==9 and 'undefined' not in html
p.write_text(html,encoding="utf-8")
print(p,p.stat().st_size)

