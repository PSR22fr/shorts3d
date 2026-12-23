import requests,time,sys
from concurrent.futures import ThreadPoolExecutor
Q={"cilantro":"genetic variant near olfactory receptor genes influences cilantro preference","asparagus":"sniffing out significant pee values asparagus anosmia","bromelain":"bromelain properties proteolytic pineapple review","dessert":"thalamic opioids from POMC satiety neurons switch on sugar appetite","sss":"sensory specific satiety rolls variety meal","coffee29":"effect of coffee on distal colon function","coffeemeal":"is coffee a colonic stimulant","sls":"sodium lauryl sulfate taste sweet bitter phospholipid","garlicams":"allyl methyl sulfide garlic breath gut origin mouth","garlicdeod":"deodorization of garlic breath raw apple mint lettuce","garlicmilk":"effect of milk on the deodorization of malodorous breath after garlic ingestion","beans":"perceptions of flatulence from bean consumption among adults","flamingo":"greater flamingos use uropygial secretions as make-up","fly":"visually mediated motor planning in the escape response of drosophila","acth":"timing the end of nocturnal sleep Born 1999","phantom":"phantom vibrations among undergraduates","rothberg":"phantom vibration syndrome among medical staff","papercut":"physics of paper cuts","nasal":"nasal cycle review turbinate","sobel":"the world smells different to each nostril","rainaerosol":"aerosol generation by raindrop impact on soil","geosmin":"geosmin streptomyces springtail smell","pool":"sweetened swimming pools and hot tubs acesulfame urine","meniscus":"meniscus-climbing insects","cheerios":"the cheerios effect"}
def go(kv):
    k,q=kv
    for t in range(4):
        try:
            r=requests.get("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi",params={"db":"pubmed","term":q,"retmode":"json","retmax":3,"sort":"relevance"},timeout=20).json()["esearchresult"]["idlist"]
            if not r: return k,["none"]
            time.sleep(.5); s=requests.get("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi",params={"db":"pubmed","id":",".join(r),"retmode":"json"},timeout=20).json()["result"]
            return k,[f"{i} {s[i]['pubdate'][:4]} {s[i]['source']}: {s[i]['title'][:110]}" for i in r]
        except Exception as e: err=e; time.sleep(2)
    return k,[str(err)[:80]]
with ThreadPoolExecutor(2) as p:
    for k,v in p.map(go,Q.items()): print("##",k,*v,sep="\n  ")
