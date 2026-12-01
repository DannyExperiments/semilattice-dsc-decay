from itertools import combinations
from math import isqrt

def partitions(n):
    def gen(p):
        if len(p)==n:
            yield tuple(p)
        else:
            for j in range(max(p)+2):
                yield from gen(p+[j])
    yield from gen([0])

counts=[0,0,0]
for n in range(1,7):
    optional=list(combinations(range(1,n),2))
    ps=list(partitions(n))
    for mask in range(1<<len(optional)):
        down=[1|(1<<i) for i in range(n)]
        for k,(i,j) in enumerate(optional):
            if mask>>k&1: down[j]|=1<<i
        if any(down[i]&~down[j] for i,j in optional if down[j]>>i&1): continue
        g=[[0]*n for _ in range(n)]
        good=True
        for i,j in combinations(range(n),2):
            c=down[i]&down[j]
            z=c.bit_length()-1
            if c!=down[z]: good=False;break
            g[i][j]=g[j][i]=z
        if not good: continue
        for i in range(n):g[i][i]=i
        counts[0]+=1
        reps_seen=set()
        diag_seen=set()
        for p in ps:
            products={}
            for i in range(n):
                for j in range(n):
                    key=(p[i],p[j]);v=p[g[i][j]]
                    if key in products and products[key]!=v:break
                    products[key]=v
                else:continue
                break
            else:
                counts[1]+=1
                k=max(p)+1
                reps=tuple(sorted(min(i for i in range(n) if p[i]==j) for j in range(k)))
                assert reps not in reps_seen
                reps_seen.add(reps)
                for x in range(n):
                    m=max(a for a in reps if down[x]>>a&1)
                    assert p[m]==p[x]
                for z in range(k):
                    R={(i,j) for i in range(k) for j in range(k)
                       if i==j or (products[i,j]==i and products[j,z]==j)}
                    assert all((products[a,c],products[b,d]) in R for a,b in R for c,d in R)
                    lift=frozenset((i,j) for i in range(n) for j in range(n) if (p[i],p[j]) in R)
                    assert lift not in diag_seen
                    diag_seen.add(lift)
                    assert all(((i,j) in lift and (j,i) in lift)==(p[i]==p[j])
                               for i in range(n) for j in range(n))
                    counts[2]+=1
        assert len(reps_seen)>=2**(isqrt(n)-1)
print(dict(zip(("semilattices","congruences","compatible_relations"),counts)))

