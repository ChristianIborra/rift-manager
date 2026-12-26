# De mapas-rift.json (OpenStreetMap) a juego/mapas.js. 1 unidad del juego = 10 m; aquí todo va en medios metros (20 = 1 unidad)
# Uso: MAPAS=ruta/mapas-rift.json python3 herramientas/mapas.py [Ciudad,Ciudad]. Necesita shapely, numpy y opencv
import json,math,sys,os,zlib,base64
from shapely.geometry import Polygon,LineString,MultiPolygon,box,Point
from shapely.ops import linemerge,unary_union,polygonize
from shapely import affinity
from shapely.validation import make_valid
from shapely.strtree import STRtree
D=json.load(open(os.environ.get('MAPAS','mapas-rift.json')))['d']
# rumbo: hacia dónde mira la cámara desde el monumento (grados). dx,dz: dónde cae el punto real dentro de la escena (unidades). r: ancho de los ríos sin contorno (m)
AJ={'Barcelona':(225,),'Madrid':(265,),'París':(315,),'Berlín':(270,),'Lyon':(100,),'Varsovia':(100,),'Lisboa':(200,),'Londres':(0,),'Milán':(255,),'Estambul':(150,),'Atenas':(235,),'Copenhague':(205,),'Busan':(125,),'Daejeon':(180,),'Incheon':(225,),'Gwangju':(180,),'Seúl':(290,),'Shanghái':(280,),'Chengdú':(130,),'Shenzhen':(180,),'Wuhan':(270,),'Xi’an':(0,),'Chicago':(90,),'Austin':(180,),'Toronto':(180,),'Seattle':(330,),'Ciudad de México':(240,),'São Paulo':(280,),'Río':(100,),'Curitiba':(90,),'Buenos Aires':(0,),'Bogotá':(270,),'Lima':(240,),'Santiago':(300,),'Taipéi':(130,),'Hanói':(200,),'Tokio':(95,),'Osaka':(200,),'Sídney':(110,),'Bangkok':(90,)}
RIO={'Londres':240,'París':150,'Lyon':110,'Berlín':45,'Chicago':65,'Daejeon':120,'Gwangju':45,'Lima':45,'Atenas':10,'Austin':10}; ESP={}
RIOI={'Bangkok':{41:230,62:230,42:230,70:230,44:230,43:230,23:230},'Hanói':{1:550,0:550},'Wuhan':{1:1100,2:1100,3:1100}}
AJ.update({'Incheon':(225,0,-28),'Austin':(198,),'Berlín':(262,),'Bogotá':(301,),'Chengdú':(123,-14,0),'Ciudad de México':(244,),'Copenhague':(211,),'Estambul':(135,),'Daejeon':(180,0,-33),'Lima':(303,),'Madrid':(281,),'Milán':(253,),'Londres':(4,),'Lyon':(104,),'París':(316,),'Varsovia':(70,),'Toronto':(163,),'Santiago':(302,),'Taipéi':(181,),'Osaka':(181,),'Bangkok':(65,),'Wuhan':(275,),'Lisboa':(200,0,13),'Río':(100,-22,-95.5),'Sídney':(110,-32.8,76)})
_=12000
EXTRA={'Toronto':[[(-_,2600),(-1700,1700),(-1500,1500),(0,1180),(1500,700),(2400,300),(4000,-300),(_,-2500),(_,_),(-_,_)]],
'Chicago':[[(1300,_),(1300,900),(1500,350),(1900,0),(1900,-900),(1700,-2500),(1500,-_),(_,-_),(_,_)]],
'Sídney':[[(1700,-1000),(7000,-2600),(7000,-600),(1700,300)]]}
HUECO={'Hanói':((0,0),14,2300),'Sídney':((300,-400),34,2300)} # semilla, margen, radio
pts=lambda a:list(zip(a[::2],a[1::2]))
def polis(g):
    if g.is_empty: return []
    if g.geom_type=='Polygon': return [g]
    return [q for h in getattr(g,'geoms',[]) for q in polis(h)]
def pol(P):
    if len(P)<3: return None
    q=Polygon(P)
    if not q.is_valid: q=q.buffer(0)
    return q if q.area>1 else None
def aguas(c,n):
    A=[pts(a) for a in c['a']]; fin={}
    for i,a in enumerate(A):
        for e in (a[0],a[-1]): fin.setdefault(e,set()).add(i)
    ab=[i for i,a in enumerate(A) if len(a)<3 or len(fin[a[0]])>1 or len(fin[a[-1]])>1 or max(map(abs,a[0]+a[-1]))>8000]
    R=[pol(a) for i,a in enumerate(A) if i not in ab]
    if ab:
        m=linemerge([LineString(A[i]) for i in ab if len(A[i])>1]) ; L=[list(l.coords) for l in (m.geoms if hasattr(m,'geoms') else [m])]; ok=[]
        while L:
            b=None
            for i,l in enumerate(L):
                for j,k in enumerate(L):
                    for s in (0,1):
                        for t in (0,1):
                            if j<i or i==j and not(s==1 and t==0): continue
                            p=l[-1] if s else l[0]; q=k[0] if t==0 else k[-1]; d=math.dist(p,q)
                            if b is None or d<b[0]: b=(d,i,j,s,t)
            d,i,j,s,t=b
            if i==j: ok.append(L.pop(i))
            else:
                a,z=L[i],L[j]; a=a if s else a[::-1]; z=z if t==0 else z[::-1]; L=[l for q,l in enumerate(L) if q not in(i,j)]+[a+z]
        R+=[pol(a) for a in ok]
    W=unary_union([r for r in R if r is not None])
    for i,(w,r) in enumerate(c['r']):
        w=RIOI.get(n,{}).get(i,w); l=LineString(pts(r)); f=l.intersection(W.buffer(20)).length/l.length if l.length else 1
        if f<.6: W=W.union(l.buffer((w or RIO.get(n,16))))
    return W
def mar(c,R=12000):
    if not c['k']: return Polygon()
    m=linemerge([LineString([(x,-y) for x,y in pts(k)]) for k in c['k']]); L=[list(l.coords) for l in (m.geoms if hasattr(m,'geoms') else [m])]; o=[]
    for l in L:
        if l[0]!=l[-1]: # se alarga hasta el borde
            for e,f in ((0,min(6,len(l)-1)),(-1,-min(7,len(l)))):
                p=l[e]; v=p; d=math.hypot(*v) or 1; x=(p[0]+v[0]/d*3*R,p[1]+v[1]/d*3*R)
                if d>1 and 1: l=[x]+l if e==0 else l+[x]
        o.append(LineString(l))
    B=box(-R,-R,R,R); F=polygonize(unary_union(o+[B.exterior])); T=STRtree(o); W=[]
    for f in F:
        if not B.buffer(1).contains(f): continue
        s=0
        for l in o: # agua a la derecha del sentido de la línea
            C=list(l.coords)
            for a,b in zip(C,C[1:]):
                d=math.dist(a,b)
                if d<1: continue
                mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2; nx,ny=(b[1]-a[1])/d,-(b[0]-a[0])/d
                if f.contains(Point(mx+nx,my+ny)): s+=d
                if f.contains(Point(mx-nx,my-ny)): s-=d
        if s>0 and sum(f.contains(Point(e[1][0],-e[1][1])) for e in c['e'])<.35*len(c['e']): W.append(f)
    return affinity.scale(unary_union(W),1,-1,origin=(0,0))
def mapa(n):
    c=D[n]; aj=AJ[n]; b=math.radians(aj[0]); dx,dz=(aj[1:3] if len(aj)>2 else (0,0)); X=(-math.cos(b),-math.sin(b)); Z=(math.sin(b),-math.cos(b))
    T=lambda g:affinity.affine_transform(g,[X[0],X[1],Z[0],Z[1],dx*20,dz*20])
    W=unary_union([aguas(c,n),mar(c)]+[Polygon(p) for p in EXTRA.get(n,[])]+(hueco(c,n) if n in HUECO else []))
    E=[(h,pol(pts(p))) for h,p in c['e']]; E=[(h,p) for h,p in E if p is not None and p.area>(160 if len(c['e'])>1500 else 80)]
    P=[(t,pol(pts(p))) for t,p in c['p']]; P=[(t,p) for t,p in P if p is not None and p.area>400]
    if W.area: W=W.difference(unary_union([p.buffer(6) for h,p in E if p.area<60000 and not W.buffer(-60).intersects(p)]))
    W=[q for q in polis(W.simplify(3)) if q.area>1500]
    V=[(k,LineString(pts(v))) for k,v in c['v']]
    r=dict(n=n,E=[(h,T(p)) for h,p in E],P=[(t,T(p)) for t,p in P],W=[T(w) for w in W],V=[(k,T(v)) for k,v in V]); return r
import numpy as np,cv2
def hueco(c,n):
    (sx,sy),m,R=HUECO[n]; k=.25; S=int(2*R*k); I=np.zeros((S,S),np.uint8); f=lambda p:np.array([[(x+R)*k,(y+R)*k] for x,y in p],np.int32)
    for h,p in c['e']: cv2.fillPoly(I,[f(pts(p))],255)
    for t,p in c['p']: cv2.fillPoly(I,[f(pts(p))],255)
    for t,p in c['v']:
        if not(n=='Sídney' and t==4): cv2.polylines(I,[f(pts(p))],False,255,3)
    d=int(m*2*k); K=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*d+1,2*d+1)); G=cv2.dilate(I,K); L=cv2.connectedComponents(255-G,connectivity=4)[1]; M=(L==L[int((sy+R)*k),int((sx+R)*k)]).astype(np.uint8)*255
    M=cv2.dilate(M,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*d-1,2*d-1))); C,_=cv2.findContours(M,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
    return [Polygon([(x/k-R,y/k-R) for x,y in q[:,0]]).simplify(8).buffer(0) for q in C if cv2.contourArea(q)>200]
def cod(r):
    o=bytearray(); U=lambda v:(o.extend(b'') if v is None else None)
    def u(v):
        v=int(v)
        while v>127: o.append(v&127|128); v>>=7
        o.append(v)
    z=lambda v:u(v*2 if v>=0 else -v*2-1)
    cur=[0,0]
    def ring(C,cierra=1):
        C=[(round(x),round(y)) for x,y in C]; C=[p for i,p in enumerate(C) if not i or p!=C[i-1]]
        if cierra and len(C)>1 and C[0]==C[-1]: C=C[:-1]
        u(len(C)); a=cur
        for i,p in enumerate(C):
            z(p[0]-a[0]); z(p[1]-a[1]); a=p
            if not i: cur[:]=p
    E=[]
    for h,p in r['E']:
        for q in polis(p.simplify(.8)):
            if q.area>70: E.append((h,q))
    E.sort(key=lambda e:(int(e[1].centroid.x//160),(1 if int(e[1].centroid.x//160)%2 else -1)*e[1].centroid.y))
    u(len(E))
    for h,q in E: u(h); ring(q.exterior.coords)
    cur=[0,0]; R=4800; B=box(-R,-R,R,R); V=[]
    for k,v in r['V']:
        g=v.simplify(2).intersection(B)
        for l in (g.geoms if hasattr(g,'geoms') else [g]):
            if l.geom_type=='LineString' and l.length>20: V.append((k,l))
    u(len(V))
    for k,l in V: u(k); ring(l.coords,0)
    cur=[0,0]; P=[]
    for t in (0,1):
        g=unary_union([p for a,p in r['P'] if a==t]).intersection(B) if any(a==t for a,p in r['P']) else Polygon()
        P+=[(t,q) for q in polis(g.simplify(3)) if q.area>500]
    u(len(P))
    for t,q in P:
        u(t); H=[i for i in q.interiors if Polygon(i).area>500]; u(len(H)); ring(q.exterior.coords); [ring(i.coords) for i in H]
    cur=[0,0]; W=[q for w in r['W'] for q in polis(w)]; u(len(W))
    for q in W:
        H=[i for i in q.interiors if Polygon(i).area>800]; u(len(H)); ring(q.exterior.coords); [ring(i.coords) for i in H]
    c=zlib.compressobj(9,zlib.DEFLATED,-15); return base64.b64encode(c.compress(bytes(o))+c.flush()).decode(),len(E),len(V),len(P),len(W)
def _u(n): return n,cod(mapa(n))
if __name__=='__main__':
    from multiprocessing import Pool
    N=sys.argv[1].split(',') if len(sys.argv)>1 else list(D); f=os.environ.get('CACHE','/tmp/mapas-cod.json')
    try: S=json.load(open(f))
    except Exception: S={}
    with Pool(2) as p:
        for n,x in p.imap_unordered(_u,N): S[n]=x[0]; print(n,len(x[0])//1024,'kB',x[1:],flush=True)
    json.dump(S,open(f,'w')); T=[n for n in D if n in S]
    js='// Mapas de las ciudades, hechos con datos de OpenStreetMap. © Colaboradores de OpenStreetMap (openstreetmap.org/copyright).\n// Esta base de datos derivada se ofrece con la licencia ODbL 1.0 (opendatacommons.org/licenses/odbl/1-0/). Se genera con herramientas/mapas.py\nwindow.RMAPAS = {\n'+',\n'.join(f'{json.dumps(n,ensure_ascii=False)}: "{S[n]}"' for n in T)+'\n};\n'
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','juego','mapas.js'),'w').write(js); print(len(T),len(js)//1024,'kB')
