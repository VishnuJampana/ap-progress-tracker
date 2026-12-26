import json, math, sys
src, out = sys.argv[1], sys.argv[2]
d = json.load(open(src))
pts = [p for f in d['features'] for poly in (f['geometry']['coordinates'] if f['geometry']['type']=='MultiPolygon' else [f['geometry']['coordinates']]) for p in poly[0]]
lon0, lon1 = min(p[0] for p in pts), max(p[0] for p in pts)
lat0, lat1 = min(p[1] for p in pts), max(p[1] for p in pts)
k = math.cos(math.radians((lat0+lat1)/2))
W = 800
s = W/((lon1-lon0)*k)
H = (lat1-lat0)*s
def xy(lon, lat): return ((lon-lon0)*k*s, (lat1-lat)*s)
def simplify(ring, tol=1.2):
    out=[ring[0]]
    for p in ring[1:]:
        if math.dist(p,out[-1])>=tol: out.append(p)
    return out
districts=[]
for f in d['features']:
    g=f['geometry']; polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    path=''
    for poly in polys:
        r=simplify([xy(*p[:2]) for p in poly[0]])
        if len(r)>2: path+='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in r)+'Z'
    districts.append({'name':f['properties']['district'],'d':path})
json.dump({'width':W,'height':round(H,1),'lon0':lon0,'lat1':lat1,'k':k,'scale':s,'districts':districts}, open(out,'w'), separators=(',',':'))
