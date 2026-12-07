#!/usr/bin/env python3
"""
نسخ صور الشيت جوه التطبيق (image mirror).

بيقرأ تبويبات الشيت اللي التطبيق بيستخدمها، بيلاقي كل لينك صورة، بينزّل كل صورة
لسه متنسوختش، ويحفظها في assets/images/ ويسجلها في images-map.json.
التطبيق بيقرأ images-map.json الأول، فلو لينك اتغيّر أو وقع، الصورة المحفوظة بتفضل شغالة.

التشغيل:
    python3 tools/mirror-images.py            # نسخ الجديد فقط
    python3 tools/mirror-images.py --dry-run  # يعرض اللي هيتعمل من غير تنزيل
    python3 tools/mirror-images.py --report   # ملخص سريع بدون تنزيل

آمن يتشغّل كل يوم: بيتخطى أي لينك متسجل قبل كده، وعمره ما بيمسح سطر من المانيفست
حتى لو الصف اتشال من الشيت.

محتاج: google-chrome + بايثون 3 + websocket-client (القراءة بتحصل من متصفح لأن
جوجل بترفض طلبات gviz من غير متصفح).
"""
import base64
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAP_PATH = os.path.join(ROOT, 'images-map.json')
OUT_DIR = os.path.join(ROOT, 'assets', 'images')
SHEET_ID = '1GIYaWIiiyGC9xDJavla1cJ9OkcchU_TU'
TABS = ['shops', 'اصحاب المهن', 'lines', 'tuktuk', 'services', 'contacts',
        'places', 'about', 'الأخبار', 'العروض', 'صور القرية',
        'About', 'News', 'Offers']
SKIP = ('maps.google', 'google.com/maps', 'maps.app.goo.gl', 'facebook.com/share',
        'wa.me/', 'chat.whatsapp.com', 'youtube.com', 'youtu.be', 't.me/',
        'docs.google.com/spreadsheets', 'drive.google.com/drive/folders')
UA = ('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) '
      'Chrome/131.0.0.0 Safari/537.36')
MAX_BYTES = 15 * 1024 * 1024


# ---------- قراءة الشيت من متصفح ----------
def fetch_tabs(tab_names):
    """يرجع {tab: csv} عن طريق كروم هيدلس (جوجل بترفض curl)."""
    try:
        import websocket  # websocket-client
    except ImportError:
        sys.exit('محتاج websocket-client: pip install websocket-client')

    port = 9421
    profile = tempfile.mkdtemp(prefix='mirror-chrome-')
    proc = subprocess.Popen(
        ['google-chrome', '--headless=new', '--no-sandbox', '--disable-gpu',
         '--user-data-dir=' + profile, '--remote-debugging-port=%d' % port,
         '--remote-allow-origins=*', 'about:blank'],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        tabs = None
        for _ in range(40):
            time.sleep(1)
            try:
                tabs = json.load(urllib.request.urlopen('http://localhost:%d/json' % port))
                break
            except Exception:
                continue
        if not tabs:
            sys.exit('كروم مفتحش')
        ws = websocket.create_connection(
            [t for t in tabs if t['type'] == 'page'][0]['webSocketDebuggerUrl'])
        state = {'n': 0}

        def send(method, params=None):
            state['n'] += 1
            ws.send(json.dumps({'id': state['n'], 'method': method, 'params': params or {}}))
            return state['n']

        def wait(mid, timeout=90):
            end = time.time() + timeout
            while time.time() < end:
                msg = json.loads(ws.recv())
                if msg.get('id') == mid:
                    return msg
            return None

        def ev(expr, timeout=90):
            mid = send('Runtime.evaluate', {'expression': expr, 'returnByValue': True,
                                            'awaitPromise': True, 'timeout': timeout * 1000})
            res = wait(mid, timeout + 10)
            if not res:
                return None
            if 'exceptionDetails' in res.get('result', {}):
                return None
            return res.get('result', {}).get('result', {}).get('value')

        wait(send('Page.enable'))
        wait(send('Runtime.enable'))
        wait(send('Page.navigate', {'url': 'https://mehabbarakat-prog.github.io/'}), 60)
        time.sleep(8)
        out = {}
        for name in tab_names:
            # بنستخدم دالة التطبيق نفسه (fetchTab) لأن جوجل بترفض الطلبات اللي مش من سياق الصفحة
            expr = ("(async()=>{if(typeof fetchTab==='function'){const c=await fetchTab(%s);"
                    "if(c)return c}"
                    "const u='https://docs.google.com/spreadsheets/d/%s/gviz/tq"
                    "?tqx=out:csv&headers=1&sheet='+encodeURIComponent(%s);"
                    "const r=await fetch(u,{cache:'no-store'});if(!r.ok)return null;"
                    "return await r.text()})()" % (json.dumps(name), SHEET_ID, json.dumps(name)))
            out[name] = ev(expr)
        return out
    finally:
        try:
            proc.terminate()
        except Exception:
            pass
        shutil.rmtree(profile, ignore_errors=True)


# ---------- استخراج اللينكات ----------
URL_RE = re.compile(r'https?://[^\s",<>]+')


def parse_csv(text):
    rows, row, cur, quoted = [], [], '', False
    i = 0
    while i < len(text):
        ch = text[i]
        if quoted:
            if ch == '"':
                if i + 1 < len(text) and text[i + 1] == '"':
                    cur += '"'
                    i += 1
                else:
                    quoted = False
            else:
                cur += ch
        elif ch == '"':
            quoted = True
        elif ch == ',':
            row.append(cur)
            cur = ''
        elif ch in '\r\n':
            if ch == '\r' and i + 1 < len(text) and text[i + 1] == '\n':
                i += 1
            row.append(cur)
            cur = ''
            rows.append(row)
            row = []
        else:
            cur += ch
        i += 1
    if cur or row:
        row.append(cur)
        rows.append(row)
    return rows


def looks_like_image_link(u):
    low = u.lower()
    if any(s in low for s in SKIP):
        return False
    return True


def drive_thumb(u):
    """نفس تحويل التطبيق: لينك درايف -> thumbnail?id=...&sz=w1000"""
    if 'drive.google.com' not in u and 'drive.usercontent.google.com' not in u:
        return u
    m = re.search(r'[-\w]{25,}', u)
    return ('https://drive.google.com/thumbnail?id=%s&sz=w1000' % m.group(0)) if m else u


# ---------- تنزيل وتحقق ----------
SIG = [
    (b'\xff\xd8\xff', 'jpg'),
    (b'\x89PNG\r\n\x1a\n', 'png'),
    (b'GIF8', 'gif'),
    (b'RIFF', 'webp'),   # RIFF....WEBP
    (b'\x00\x00\x00', 'avif'),  # ftyp box, نتأكد تحت
]


def sniff(b):
    if b[:3] == b'\xff\xd8\xff':
        return 'jpg'
    if b[:8] == b'\x89PNG\r\n\x1a\n':
        return 'png'
    if b[:4] == b'GIF8':
        return 'gif'
    if b[:4] == b'RIFF' and b[8:12] == b'WEBP':
        return 'webp'
    if b[4:12] in (b'ftypavif', b'ftypavis'):
        return 'avif'
    return None


def download(u):
    req = urllib.request.Request(u, headers={'User-Agent': UA, 'Accept': 'image/*,*/*;q=0.8'})
    with urllib.request.urlopen(req, timeout=45) as r:
        data = r.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        raise ValueError('أكبر من %d ميجا' % (MAX_BYTES // 1048576))
    ext = sniff(data)
    if not ext:
        raise ValueError('مش صورة (أول بايتات: %r)' % data[:12])
    return data, ext


def main():
    dry = '--dry-run' in sys.argv
    report_only = '--report' in sys.argv
    os.makedirs(OUT_DIR, exist_ok=True)
    manifest = {}
    if os.path.exists(MAP_PATH):
        try:
            manifest = json.load(open(MAP_PATH, encoding='utf-8'))
        except Exception:
            manifest = {}

    print('بنقرأ الشيت...')
    tabs = fetch_tabs(TABS)

    candidates = []
    seen = set()
    for tab, csv in tabs.items():
        if not csv:
            continue
        for row in parse_csv(csv):
            for cellv in row:
                for u in URL_RE.findall(cellv or ''):
                    u = u.strip().rstrip('.,)')
                    if u in seen or not looks_like_image_link(u):
                        continue
                    seen.add(u)
                    candidates.append(u)

    print('لينا %d لينك، منهم %d متسجلين قبل كده' %
          (len(candidates), sum(1 for u in candidates if u in manifest)))

    added, skipped, failed, total_bytes = [], [], [], 0
    for u in candidates:
        if u in manifest and os.path.exists(os.path.join(ROOT, manifest[u])):
            skipped.append(u)
            continue
        if report_only:
            added.append(u)
            continue
        if dry:
            print('  هينزل:', u[:90])
            added.append(u)
            continue
        try:
            data, ext = download(drive_thumb(u))
            name = hashlib.sha1(u.encode('utf-8')).hexdigest()[:16] + '.' + ext
            rel = 'assets/images/' + name
            with open(os.path.join(ROOT, rel), 'wb') as f:
                f.write(data)
            manifest[u] = rel
            total_bytes += len(data)
            with open(MAP_PATH, 'w', encoding='utf-8') as mf:  # نحفظ أول بأول
                json.dump(dict(sorted(manifest.items())), mf, ensure_ascii=False, indent=1)
                mf.write('\n')
            added.append(u)
            print('  ✔ %-58s %6.1f KB  %s' % (u[:58], len(data) / 1024.0, name))
        except Exception as e:
            failed.append((u, str(e)[:110]))
            print('  ✖ %-58s %s' % (u[:58], str(e)[:80]))

    if not dry and not report_only:
        with open(MAP_PATH, 'w', encoding='utf-8') as f:
            json.dump(dict(sorted(manifest.items())), f, ensure_ascii=False, indent=1)
            f.write('\n')

    print('\n=== الملخص ===')
    print('لينكات في الشيت      :', len(candidates))
    print('متسجلين قبل كده      :', len(skipped))
    print('اتنسخوا دلوقتي       :', len(added))
    print('فشلوا                :', len(failed))
    print('حجم المانيفست        :', len(manifest), 'صورة')
    if total_bytes:
        print('الحجم المنزّل         : %.2f ميجا' % (total_bytes / 1048576.0))
    if failed:
        print('\nاللينكات اللي فشلت (التطبيق هيستخدم اللينك الأصلي ليها):')
        for u, why in failed:
            print(' -', u[:100], '|', why)


if __name__ == '__main__':
    main()
