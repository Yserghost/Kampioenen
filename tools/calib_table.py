"""Tabellen uit /tmp/calib17.json (gemaakt door tools/calibrate17.py)."""
import json, re, sys
runs=json.load(open(sys.argv[1] if len(sys.argv)>1 else '/tmp/calib17.json'))
src=open('src/js/coach17.js',encoding='utf-8').read()
TP=[int(x) for x in re.search(r'LV_TP=\[([^\]]*)\]',src).group(1).split(',')]; CAP=[62,64,67,70,72,75,78,82,86,'alles']
GOAL={2:'~5',3:'8-10',4:'~11',5:'~12',6:'~13',7:'~14',8:'~15',9:'~20',10:'25-30'}
print('| Niveau | Clubs tot | Punten | '+' | '.join('C%d'%(i+1) for i in range(len(runs)))+' | Gemiddeld | Gewenst |'); print('|'+'---|'*(5+len(runs)))
for l in range(2,11):
    ss=[]
    for log in runs:
        s=next((r['s'] for r in log if r['tp']>=TP[l-1]), None); ss.append(s)
    known=[x for x in ss if x]; avg=(sum(known)/len(known)) if known else None
    print('| %d (%s) | %s | %d | %s | %s | %s |'%(l, ('%g'%(l/2)).replace('.5','½').replace('0½','½')+' ★', CAP[l-1], TP[l-1], ' | '.join(str(x) if x else '>%d'%len(runs[0]) for x in ss), ('%.1f'%avg).replace('.',',') if avg else '-', GOAL[l]))
print()
for i,log in enumerate(runs):
    steps=[]; last=None
    for r in log:
        if r['club']!=last: steps.append('s%d %s (%d)'%(r['s'], r['club'], r['rep'])); last=r['club']
    print('C%d: '%(i+1)+' → '.join(steps))
print()
for th in (70,75,80,85,90):
    ss=[next((r['s'] for r in log if r['rep']>=th), None) for log in runs]; known=[x for x in ss if x]
    print('Club met sterkte %d+: %s, gemiddeld %s'%(th, ', '.join(str(x) if x else '-' for x in ss), ('%.1f'%(sum(known)/len(known))).replace('.',',') if known else '-'))
