"""python batch100/register.py : lists every src/ep-*.ts made with the kit in src/batch.ts and in the render workflow"""
import glob,os,re,subprocess,sys
DONE=set(subprocess.run(["git","ls-files","src"],capture_output=True,text=True).stdout.split())|{f"src/words-{a}.json" for a in sys.argv[1:]}  # only episodes on GitHub plus the ones being added now: a half-finished one breaks every render
eps=sorted(re.sub(r".*ep-(.*)\.ts",r"\1",f.replace("\\","/")) for f in glob.glob("src/ep-*.ts") if 'from "./kit"' in open(f,encoding="utf8").read() and f.replace(chr(92),'/').replace('ep-','words-').replace('.ts','.json') in DONE)  # no voice yet = not built, or every render breaks
open("src/batch.ts","w",encoding="utf8",newline="\n").write("// written by batch100/register.py\n"+"".join(f'import {e} from "./ep-{e}";\n' for e in eps)+"export const BATCH = { "+", ".join(f"{e.capitalize()}: {e}" for e in eps)+" };\n")
p="src/index.tsx";s=open(p,encoding="utf8").read()
if "BATCH" not in s:
    s=s.replace('import earpop from "./ep-earpop";\n','import earpop from "./ep-earpop";\nimport { BATCH } from "./batch";\n').replace("  Earpop: staged(earpop),\n","  Earpop: staged(earpop),\n  ...Object.fromEntries(Object.entries(BATCH).map(([k, e]) => [k, staged(e)])),\n"); open(p,"w",encoding="utf8",newline="\n").write(s)
p=".github/workflows/render.yml";s=open(p,encoding="utf8").read();m=re.search(r"options: \[(.*?)\]",s);o=m[1].split(", ");o+=[e.capitalize() for e in eps if e.capitalize() not in o]
open(p,"w",encoding="utf8",newline="\n").write(s.replace(m[0],"options: ["+", ".join(o)+"]")); print(len(eps),"registered")
