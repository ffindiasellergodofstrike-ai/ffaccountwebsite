import concurrent.futures, hashlib, json, re, time, urllib.request, io, pathlib
from PIL import Image, ImageOps
P = pathlib.Path
base=P('public/assets/store')
source=P('src/data/idsell.json')
catalog=json.loads(source.read_text())
def fetch(url):
    for attempt in range(3):
        try:
            request=urllib.request.Request(url, headers={'User-Agent':'FreeFireAccountMarket/1.0','Cache-Control':'no-cache'})
            with urllib.request.urlopen(request,timeout=40) as r:
                if r.geturl()!=url: raise ValueError('Unexpected redirect')
                return r.read(24*1024*1024)
        except Exception:
            if attempt==2: raise
            time.sleep(2*(attempt+1))
def eligible(item):
    return item.get('status') in ('in stock','available','active') and not any(item.get(k) for k in ('is_sold','isSold','isSoldOut','isBooked')) and item.get('bookingStatus') not in ('booked','sold')
def refresh(entries):
    data=json.loads(fetch('https://idsell.store/api/catalog?_t='+str(int(time.time()*1000))))
    live={x['id']:x for x in data if eligible(x)}
    return [e for e in entries if e['listingId'] in live and e['priceInr']==int(live[e['listingId']]['price'])]
def handle(job):
    name,num,url=job
    assert re.fullmatch('[a-z0-9]{6}',name)
    assert url.startswith('https://media.idsell.store/') and url.lower().endswith(('.jpg','.png'))
    raw=fetch(url)
    photo=Image.open(io.BytesIO(raw))
    assert photo.format in ('JPEG','PNG') and 100<=min(photo.size) and max(photo.size)<10000
    photo.load()
    if photo.getexif().get(34853): raise ValueError('Location metadata')
    if num==1:
        cover=base/'account-covers'/(name+'.webp')
        cover.parent.mkdir(parents=True,exist_ok=True)
        ImageOps.pad(ImageOps.exif_transpose(photo).convert('RGB'),(480,270),color='#15151c').save(cover,lossless=True)
    path=base/'accounts'/name/('%02d.'%num+url.split('.')[-1])
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_bytes(raw)
    return path
if __name__=='__main__':
    from collections import Counter
    entries=refresh(catalog)
    assert entries
    jobs=[(e['id'],num,url) for e in entries for num,url in enumerate(e['images'],1)]
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        saved=list(pool.map(handle,jobs))
    latest=refresh(entries)
    for entry in entries:
        if entry not in latest:
            name=entry['id']
            for file in saved:
                if file.parent.name==name:file.unlink()
            (base/'account-covers'/(name+'.webp')).unlink(missing_ok=True)
            continue
        entry['images']=[path.name for path in saved if path.parent.name==entry['id']]
    source.write_text(json.dumps(latest,indent=2,ensure_ascii=False)+'\n')
    print('AVAILABLE',len(latest),'PHOTOS',sum(len(e['images']) for e in latest))
