"""Takiple duman testi: telefon boyutunda tüm ekranları açar, temel akışları dener, ekran görüntüsü alır."""
import json, sys, pathlib
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:4173/'
SHOTS = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else 'shots')
SHOTS.mkdir(parents=True, exist_ok=True)
errors = []

with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome')
    ctx = browser.new_context(viewport={'width': 393, 'height': 852}, device_scale_factor=2, is_mobile=True, has_touch=True, accept_downloads=True, locale='tr-TR')
    page = ctx.new_page()
    page.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
    page.on('console', lambda m: errors.append(f'console.{m.type}: {m.text}') if m.type == 'error' else None)
    page.goto(URL)
    page.wait_for_timeout(800)
    shot = lambda n: page.screenshot(path=str(SHOTS / f'{n}.png'))

    def download(trigger, shot_name=None):
        page.click(trigger); page.wait_for_timeout(300)
        if page.is_visible('#fileSaveModal'):
            if shot_name: shot(shot_name)
            with page.expect_download() as dl:
                page.click('text=Telefona İndir')
        else:
            with page.expect_download() as dl:
                pass
        d = dl.value; target = SHOTS / d.suggested_filename; d.save_as(str(target)); print('download:', d.suggested_filename)
        return target
    shot('01-ana-sayfa')
    page.screenshot(path=str(SHOTS / '01b-ana-sayfa-tam.png'), full_page=False)

    # Sınıf değerlendirme: hücreye dokun → sembol seç
    page.click('#navBtnSinif'); page.wait_for_timeout(300)
    page.click('#studentTableBody td[data-cell]')
    page.wait_for_timeout(250)
    shot('02b-sembol-menusu')
    page.click('#symbolGrid button >> nth=0'); page.wait_for_timeout(200)
    # ikinci tarih ekle
    page.fill('#newDateInput', '2026-11-28'); page.click('text=Tarih Ekle'); page.wait_for_timeout(300)
    shot('02-sinif')

    # Excel indirme (masaüstü: doğrudan indirir)
    download('#moduleSinifWrapper button:has-text("Excel")', '02c-dosya-hazir')

    page.click('#navBtnKonusma'); page.wait_for_timeout(300); shot('03-konusma')
    page.click('#navBtnKatilim'); page.wait_for_timeout(300); shot('04-katilim')
    page.click('#navBtnKitap'); page.wait_for_timeout(400); shot('05-kitap')
    page.click('#navBtnRaporlar'); page.wait_for_timeout(400); shot('06-raporlar')
    download('text=Tüm Sınıf Excel')

    # Elle kitap kaydı
    page.click('#navBtnKitap'); page.wait_for_timeout(200)
    page.click('text=Elle Kayıt Ekle'); page.wait_for_timeout(250)
    page.select_option('#manualReadingStudent', index=2)
    page.select_option('#manualReadingStatus', 'complete')
    shot('07-elle-kayit')
    page.click('#manualReadingModal button[type=submit]'); page.wait_for_timeout(300)

    # Yedek al
    page.click('#navBtnYonetim'); page.wait_for_timeout(200)
    backup_path = download('#backupStatusCard button')
    backup = json.loads(backup_path.read_text(encoding='utf-8'))
    print('backup has books:', 'takipleBooks' in backup, len(backup['takipleBooks']['catalog']), 'catalog;', sum(len(v) for v in backup['takipleBooks']['readingsByClass'].values()), 'readings')
    page.wait_for_timeout(300); shot('08-yedek-sonrasi')

    # Sıfırla → yedekten geri yükle
    page.click('text=Tüm Verileri Sıfırla'); page.wait_for_timeout(200); page.click('#confirmModalActionBtn'); page.wait_for_timeout(300)
    page.set_input_files('#importFile', str(backup_path)); page.wait_for_timeout(300)
    shot('09-geri-yukle-onay')
    page.click('#confirmModalActionBtn'); page.wait_for_timeout(400)
    readings = page.evaluate("JSON.parse(localStorage.getItem('takiple_book_readings_v1'))")
    print('readings after restore:', sum(len(v) for v in readings.values()))

    # Öğrenci modalı + toplu yapıştırma
    page.click('text=Öğrenci Listesi'); page.wait_for_timeout(250)
    page.click('#studentTabBatchBtn')
    page.fill('#batchStudentTextarea', '1\t1234\tZeynep Arslan\n2. Emre Koç\nAyşe Kaya\n')
    page.click('text=Toplu Listeyi Kaydet'); page.wait_for_timeout(300)
    names = page.evaluate("getCurrentStudents().map(s => s.name)")
    print('students:', names)
    shot('10-ogrenci-listesi')
    # Android geri tuşu simülasyonu: modal kapanmalı
    page.go_back(); page.wait_for_timeout(300)
    print('modal open after back:', page.evaluate("!!getTopOpenModal()"))

    # Sınıf yeniden adlandır
    page.click('#dashActiveClassStat'); page.wait_for_timeout(250)
    page.click('#classListContainer button[title="Yeniden adlandır"] >> nth=0'); page.wait_for_timeout(200)
    page.fill('#promptModalInput', '8-F'); page.click('#promptModal button[type=submit]'); page.wait_for_timeout(300)
    print('classes:', page.evaluate("state.classList"), 'readings key:', list(page.evaluate("Object.keys(bookReadingsByClass)")))
    shot('11-sinif-yonetimi')

    # Çevrimdışı: SW kontrolü sonra internetsiz yeniden yükle
    page.wait_for_timeout(1500)
    page.reload(); page.wait_for_timeout(800)
    print('sw controlled:', page.evaluate("!!navigator.serviceWorker.controller"))
    ctx.set_offline(True)
    page.reload(); page.wait_for_timeout(800)
    print('offline title:', page.title(), '| XLSX loaded offline:', page.evaluate("typeof XLSX"), '| QR lib:', page.evaluate("typeof Html5Qrcode"))
    shot('12-cevrimdisi')
    ctx.set_offline(False)
    browser.close()

print('\nERRORS:' if errors else '\nNo console errors.')
for e in errors: print(' ', e)
