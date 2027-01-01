#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مزامنة صور الشيت مع الريبو — في الاتجاهين.

بيقرأ تبويبات الشيت اللي التطبيق بيستخدمها (نفس اللي التطبيق بيقراها)، وبعدين:

  • لينك صورة خارجي جديد (درايف مثلاً) لسه مش محفوظ
        → بينزّل الصورة في assets/images/ ويسجّل سطر في images-map.json،
          فالتطبيق يبقى بيقراها من الريبو مش من اللينك الخارجي.

  • لينك خارجي اتشال من الشيت (صف اتحذف، أو الصورة اتغيّرت)
        → سطره في المانيفست بيتشال، والملف المحلي بيتشال كمان
          لو مفيش أي حاجة تانية في الشيت أو في ملفات الريبو بتشاور عليه.

  • ملف في assets/images بقى مالوش أي إشارة (لا في الشيت ولا في المانيفست ولا في
    ملفات الريبو) → بيتشال، عشان الريبو ما يتراكمش بصور يتيمة.

أمان: لو قراءة أي تبويب فشلت، أو القراءة رجعت أقل من الحد الأدنى من اللينكات،
بيعمل الإضافات بس ومبيمسحش أي حاجة خالص — عشان قراءة ناقصة ما تمسحش صور شغالة.

    python3 tools/sync-images.py                  # مزامنة كاملة
    python3 tools/sync-images.py --dry-run        # يعرض اللي هيتعمل من غير أي كتابة
    python3 tools/sync-images.py --fixture DIR    # يقرا <tab>.csv من مجلد محلي (اختبار)
    python3 tools/sync-images.py --no-prune       # إضافات بس
"""
import hashlib
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAP_PATH = os.path.join(ROOT, 'images-map.json')
OUT_DIR = os.path.join(ROOT, 'assets', 'images')
SHEET_ID = '1s15n6kfI6cA1yy0SOVtpFV6g0wMwPFfS84zK2mdSbxs'
SITE = 'https://mehabbarakat-prog.github.io/'
TABS = ['shops', 'اصحاب المهن', 'lines', 'tuktuk', 'services', 'contacts',
        'الأخبار', 'العروض', 'صور القرية', 'places', 'about', 'فيديوهات']
SKIP = ('maps.google', 'google.com/maps', 'maps.app.goo.gl', 'facebook.com/share',
        'fbcdn.net', 'wa.me/', 'chat.whatsapp.com', 'youtube.com', 'youtu.be',
        't.me/', 'docs.google.com/spreadsheets', 'drive.google.com/drive/folders')
IMG_EXT = ('.jpg', '.jpeg', '.png', '.webp', '.gif')
UA = ('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) '
      'Chrome/131.0.0.0 Safari/537.36')
MAX_BYTES = 15 * 1024 * 1024
MIN_URLS = 10          # أقل من كده يبقى القراءة مش كاملة → ممنوع المسح
URL_RE = re.compile(r'https?://[^\s",<>]+')
SRC_EXT = ('.html', '.js', '.json', '.webmanifest')
SRC_SKIP_DIRS = {'assets', 'img', 'icons', 'fonts', 'node_modules', '.git'}


# ---------- قراءة الشيت ----------
def read_tab(tab, fixture=None):
    if fixture:
        p = os.path.join(fixture, tab + '.csv')
        return open(p, encoding='utf-8').read() if os.path.exists(p) else None
    url = ('https://docs.google.com/spreadsheets/d/%s/gviz/tq?tqx=out:csv&headers=1'
           '&sheet=%s&cb=%d' % (SHEET_ID, urllib.parse.quote(tab), int(time.time())))
    try:
        req = urllib.request.Request(url, headers={'User-Agent': UA})
        with urllib.request.urlopen(req, timeout=45) as r:
            body = r.read().decode('utf-8', 'replace')
    except Exception as e:
        print('  ✖ قراءة %s فشلت: %s' % (tab, str(e)[:90]))
        return None
    if body.lstrip().startswith('<'):
        print('  ✖ %s رجع HTML مش CSV' % tab)
        return None
    return body


def is_image_link(u):
    low = u.lower()
    return not any(s in low for s in SKIP)


def is_site_asset(u):
    return u.startswith(SITE) and u.split('?')[0].lower().endswith(IMG_EXT)


def site_rel(u):
    return urllib.parse.unquote(u[len(SITE):].split('?')[0])


# ---------- تنزيل ----------
def drive_thumb(u):
    if 'drive.google.com' not in u and 'drive.usercontent.google.com' not in u:
        return u
    m = re.search(r'[-\w]{25,}', u)
    return ('https://drive.google.com/thumbnail?id=%s&sz=w1000' % m.group(0)) if m else u


def sniff(b):
    if b[:3] == b'\xff\xd8\xff':
        return 'jpg'
    if b[:8] == b'\x89PNG\r\n\x1a\n':
        return 'png'
    if b[:4] == b'GIF8':
        return 'gif'
    if b[:4] == b'RIFF' and b[8:12] == b'WEBP':
        return 'webp'
    return None


def download(u):
    req = urllib.request.Request(drive_thumb(u),
                                 headers={'User-Agent': UA, 'Accept': 'image/*,*/*;q=0.8'})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        raise ValueError('أكبر من 15 ميجا')
    ext = sniff(data)
    if not ext:
        raise ValueError('مش صورة (أول بايتات: %r)' % data[:12])
    return data, ext


def repo_source_text():
    chunks = []
    for base, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in SRC_SKIP_DIRS]
        for f in files:
            if not f.endswith(SRC_EXT):
                continue
            p = os.path.join(base, f)
            if os.path.abspath(p) == os.path.abspath(MAP_PATH):
                continue
            try:
                chunks.append(open(p, encoding='utf-8').read())
            except Exception:
                pass
    return '\n'.join(chunks)


def save_map(m):
    with open(MAP_PATH, 'w', encoding='utf-8') as f:
        json.dump(dict(sorted(m.items())), f, ensure_ascii=False, indent=1)
        f.write('\n')


def main():
    dry = '--dry-run' in sys.argv
    no_prune = '--no-prune' in sys.argv
    fixture = None
    for i, a in enumerate(sys.argv):
        if a == '--fixture' and i + 1 < len(sys.argv):
            fixture = sys.argv[i + 1]

    manifest = json.load(open(MAP_PATH, encoding='utf-8')) if os.path.exists(MAP_PATH) else {}
    before = dict(manifest)

    sheet_urls, failed = [], []
    for tab in TABS:
        csv = read_tab(tab, fixture)
        if csv is None:
            failed.append(tab)
            continue
        for u in URL_RE.findall(csv):
            u = u.strip().rstrip('.,)')
            if u not in sheet_urls:
                sheet_urls.append(u)

    site_files = {site_rel(u) for u in sheet_urls if is_site_asset(u)}
    external = [u for u in sheet_urls if is_image_link(u) and not is_site_asset(u)]
    print('تبويبات: %d/%d مقروءة | لينكات في الشيت: %d (منها %d ملفات محلية، %d خارجية) | مانيفست: %d'
          % (len(TABS) - len(failed), len(TABS), len(sheet_urls), len(site_files),
             len(external), len(manifest)))

    # ---------- 1) الإضافة ----------
    added, dl_fail = [], []
    for u in external:
        rel = manifest.get(u)
        if rel and os.path.exists(os.path.join(ROOT, rel)):
            continue
        if dry:
            print('  + هينزل:', u[:95])
            added.append(u)
            continue
        try:
            data, ext = download(u)
            name = hashlib.sha1(u.encode('utf-8')).hexdigest()[:16] + '.' + ext
            rel = 'assets/images/' + name
            with open(os.path.join(ROOT, rel), 'wb') as f:
                f.write(data)
            manifest[u] = rel
            added.append(u)
            print('  ✔ %-56s %6.1f KB  %s' % (u[:56], len(data) / 1024.0, name))
        except Exception as e:
            dl_fail.append((u, str(e)[:80]))
            print('  ✖ %-56s %s' % (u[:56], str(e)[:70]))

    # ---------- 2) المسح ----------
    pruned_entries, pruned_files, protected = [], [], []
    if failed:
        print('  ! %d تبويب مقروءش — مفيش مسح المرة دي' % len(failed))
    elif no_prune:
        print('  ! المسح متوقف (--no-prune)')
    elif len(sheet_urls) < MIN_URLS:
        print('  ! قراءة الشيت ناقصة (%d لينك) — مفيش مسح' % len(sheet_urls))
    else:
        src = repo_source_text()
        live = set(external)
        for u, rel in list(manifest.items()):
            if u in live:
                continue
            if u in src:
                protected.append(u)
                continue
            pruned_entries.append((u, rel))
            del manifest[u]
            print('  − سطر اتشال من المانيفست:', u[:80])
        keep_files = set(manifest.values()) | site_files
        if os.path.isdir(OUT_DIR):
            for f in sorted(os.listdir(OUT_DIR)):
                rel = 'assets/images/' + f
                if rel in keep_files or f in src:
                    continue
                pruned_files.append(rel)
                if not dry:
                    os.remove(os.path.join(ROOT, rel))
                print('  − ملف اتشال:', rel)

    if not dry and manifest != before:
        save_map(manifest)

    print('\n=== الملخص ===')
    print('صور جديدة اتنسخت :', len(added))
    print('أسطر اتشالت      :', len(pruned_entries))
    print('ملفات اتشالت     :', len(pruned_files))
    print('اتحمى (مستخدم في ملفات الريبو):', len(protected))
    print('فشل تنزيل        :', len(dl_fail))
    print('حجم المانيفست    :', len(manifest))
    for u in protected[:5]:
        print('   محمي:', u[:90])
    for u, why in dl_fail[:5]:
        print('   فشل:', u[:90], '|', why)
    return 0


if __name__ == '__main__':
    sys.exit(main())
