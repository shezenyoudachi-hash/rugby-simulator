p=open('page.html').read()
p=p.replace('/*ENGINE*/',open('engine.js').read()).replace('/*ANIM*/',open('anim.js').read()).replace('/*VIEW*/',open('view3d.js').read()).replace('/*M25*/',open('m25.json').read()).replace('/*R26*/',open('r26.json').read()).replace('/*OFF*/',open('off.json').read().strip())
open('../index.html','w').write(p)
