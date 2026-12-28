# index.html es la versión de Claude; docs/ es la versión web.
import re,os,shutil
r=lambda f:open(f,encoding='utf-8').read()
pag=r('pagina.html').replace('/*APP*/',r('app.js'))
open('index.html','w',encoding='utf-8').write(pag.replace('<!--CUENTA-->',''))
w=re.sub(r'<meta name="claude:search".*?>','<meta name="description" content="Un diario de lectura personal: pendientes, leídos, notas y citas.">',pag)
w=w.replace('<!--CUENTA-->','<button class="ln" id="cuenta" disabled>Entrar con Google</button>').replace('<script>\n{','<script>\nself.LECTURA_WEB=true;\n{').replace('</body>','<script type="module" src="firebase.js"></script></body>')
os.makedirs('docs',exist_ok=True)
open('docs/index.html','w',encoding='utf-8').write(w)
shutil.copy('firebase.js','docs/firebase.js')
open('docs/.nojekyll','w').close()
