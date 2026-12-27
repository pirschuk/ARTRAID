#!/usr/bin/env python3
"""Собирает search-data.js из ответов поиска npotpz.ru (/api/search и /api/search/suggest, те же, что у поиска на сайте).
Запуск: python3 search-data.py <res.json> <topics.json>. Берём темы, товары и число отзывов; тяжёлые болезни и обещания лечения не берём."""
import json,re,sys,pathlib
R=json.load(open(sys.argv[1]));T=json.load(open(sys.argv[2]))
here=pathlib.Path(__file__).parent
ours={int(i):n for i,n in re.findall(r'\{id:(\d+),name:"([^"]*)"',(here/'products.js').read_text())}
STOP=re.compile(r'онколог|новообраз|лучев|химическ|опухол|кист[аы] |паразит|гангрен|эпилепс|удал|камни|папиллом|бородав|фибром|фурунк|ковид|ребен|ребён|дети|некроз|остеомил|контуз|ранени|паникул|панник|панкреат|кровоизл|непроход|мастопат|молочн|язва|матк|менструал|климакс|печен|желч|поджел|щитовид|холестерин|цистит|простат|нейродерм|дерматит|трепанац|аккомод|криз|отказала|седые|морщин|пигмент|выпаден|укус|животн(?!ы)|грибок|протез|ампутац|прозвон|внутр|перелом|отёк лёгк|бронхиальн|речи|речь|вышел|кариес|дисто|троичн|черные|сердца|сахар|диабет|склероз|цнс|жкт|вздут|запор|газообр|тошнот|шишки|зуб|десен|почк|почечн',re.I)
# в названиях отзывов — только о чём речь, без обещаний результата
BAD=re.compile(r'прош[лё]|вылеч|избав|улучш|помог|облегч|снима|снял|спас|легче|исчез|переста|восстан|эффект|лечен|лучше|чудо|уш[её]л|нормализ|уменьш|результат|справ|без |забы|вернул|действ|польз|борьба|реабилит|меньше|волшеб|нет |стал|не бол|положит|врач|отня|избеж|тяжел|рак|хватит|наконец|теперь|снова|рад|бла|жизн|можно|ушла|молод|от боли|от голов|от давл|побед|гармон|вместо|нанотех|операц|проход|при бол|гельм|инфаркт|паркинс|груди|отвалив|смог|месячн|обязат|кота|коллекц|герпес|мочеисп|мозга|анализ|осипл|кишеч',re.I)
rev={};topics=[]
prod=lambda r:[[p['id'],next((int(m[1]) for w in p['why'] if (m:=re.match(r'(\d+) отзыв',w))),0)] for p in r.get('products',[]) if p['id'] in ours]
about=lambda r:next((m[1] for p in r.get('products',[]) for w in p['why'] if (m:=re.search(r'«(.+?)»',w))),'')
for q,r in R.items():
    if STOP.search(q) or not prod(r):continue
    if not r.get('tags') and q not in T:continue
    rs=[v['id'] for v in r.get('reviews',[]) if not BAD.search(v['title']) and not STOP.search(v['title']) and re.search(r'vimeo\.com/video/\d+',v['video'] or '')]
    for v in r.get('reviews',[]):
        if v['id'] in rs:rev[v['id']]=[re.sub(r'\.$','',v['title']),re.search(r'video/(\d+)',v['video'])[1],v['products']]
    if q in('возврат','детям','сколько служит','Бессоница','Для Гипертонии'):continue
    kind={'тема':0,'изделие':1}.get(T.get(q),2) if q not in('вены вылезли','ноги как вата','маломобильный','лежачий') else 2
    topics.append([q[0].upper()+q[1:],kind,about(r),prod(r),rs])
out='/* Данные поиска: снято с поиска npotpz.ru 27.12.2026, собирает search-data.py. На боевом сайте вместо этого файла — их /api/search.\n   SEARCH_TOPICS: [тема, вид (0 тема, 1 изделие, 2 фраза — в подсказках не показываем), о чём отзывы, [[id товара, число отзывов]], [id отзывов]]; SEARCH_REVIEWS: id → [название, видео vimeo, изделия] */\n'
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
out+='window.SEARCH_TOPICS=[\n'+',\n'.join(map(j,topics))+'];\nwindow.SEARCH_REVIEWS='+j(rev)+';\n'
(here/'search-data.js').write_text(out)
print(len(topics),len(rev),len(out));print('|'.join(t[0] for t in topics));print('\n'.join(v[0] for v in rev.values()))
