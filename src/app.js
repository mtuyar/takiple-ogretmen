const DEFAULT_CRITERIA = [
    { id: 'crit_odev', name: 'Ödev', color: 'cyan' },
    { id: 'crit_kitap', name: 'Kitap', color: 'emerald' },
    { id: 'crit_defter', name: 'Defter', color: 'amber' },
    { id: 'crit_katilim', name: 'Katılım', color: 'purple' }
];

const DEFAULT_SYMBOLS = [
    { id: 'sym_plus', symbol: '+', label: 'Tam / Artı', color: 'emerald' },
    { id: 'sym_minus', symbol: '-', label: 'Eksik / Eksi', color: 'rose' },
    { id: 'sym_half', symbol: '±', label: 'Yarım Artı', color: 'amber' },
    { id: 'sym_check', symbol: '✓', label: 'Tamamlandı', color: 'blue' },
    { id: 'sym_absent', symbol: 'G', label: 'Gelmedi', color: 'rose' },
    { id: 'sym_question', symbol: '?', label: 'Şüpheli', color: 'indigo' },
    { id: 'sym_var', symbol: 'VAR', label: 'Var', color: 'emerald' },
    { id: 'sym_yok', symbol: 'YOK', label: 'Yok', color: 'rose' }
];

const DEFAULT_SPEAKING_CRITERIA = [
    { id: 'sc_1', name: 'Telaffuz ve Boğumlama', max: 10 },
    { id: 'sc_2', name: 'Vurgu ve Tonlama', max: 10 },
    { id: 'sc_3', name: 'Akıcılık ve Hız', max: 10 },
    { id: 'sc_4', name: 'Konuya Hakimiyet', max: 10 },
    { id: 'sc_5', name: 'Kelime Çeşitliliği', max: 10 },
    { id: 'sc_6', name: 'Dil Bilgisi Kuralları', max: 10 },
    { id: 'sc_7', name: 'Beden Dili ve Mimikler', max: 10 },
    { id: 'sc_8', name: 'Göz Teması ve Duruş', max: 10 },
    { id: 'sc_9', name: 'Zaman Yönetimi', max: 10 },
    { id: 'sc_10', name: 'Özgüven ve İkna', max: 10 }
];

const DEFAULT_PARTICIPATION_CRITERIA = [
    { id: 'pc_1', name: 'Derse Hazırlık ve Materyal', max: 10 },
    { id: 'pc_2', name: 'Derse Zamanında Katılım', max: 10 },
    { id: 'pc_3', name: 'Etkinliklere İstekli Katılım', max: 10 },
    { id: 'pc_4', name: 'Soru Sorma ve Cevaplama', max: 10 },
    { id: 'pc_5', name: 'Dinleme ve Saygı Kuralları', max: 10 },
    { id: 'pc_6', name: 'Grup Çalışması ve İş Birliği', max: 10 },
    { id: 'pc_7', name: 'Sınıf İçi Kurallara Uyma', max: 10 },
    { id: 'pc_8', name: 'Fikirlerini İfade Etme', max: 10 },
    { id: 'pc_9', name: 'Ödev ve Sorumluluk Bilinci', max: 10 },
    { id: 'pc_10', name: 'Süre ve Zaman Yönetimi', max: 10 }
];

const EXAM_TITLES = {
    '1_1': '1. DÖNEM 1. KONUŞMA SINAVI',
    '1_2': '1. DÖNEM 2. KONUŞMA SINAVI',
    '2_1': '2. DÖNEM 1. KONUŞMA SINAVI',
    '2_2': '2. DÖNEM 2. KONUŞMA SINAVI'
};

const PARTICIPATION_TERM_TITLES = {
    '1_1': '1. DÖNEM 1. KATILIM NOTU',
    '1_2': '1. DÖNEM 2. KATILIM NOTU',
    '1_3': '1. DÖNEM 3. KATILIM NOTU',
    '2_1': '2. DÖNEM 1. KATILIM NOTU',
    '2_2': '2. DÖNEM 2. KATILIM NOTU',
    '2_3': '2. DÖNEM 3. KATILIM NOTU'
};

const COLOR_MAP = {
    cyan: { headerBg: 'bg-teal-50', headerText: 'text-teal-800', dot: 'bg-teal-400' },
    blue: { headerBg: 'bg-sky-50', headerText: 'text-sky-800', dot: 'bg-sky-400' },
    emerald: { headerBg: 'bg-emerald-50', headerText: 'text-emerald-800', dot: 'bg-emerald-400' },
    amber: { headerBg: 'bg-amber-50', headerText: 'text-amber-800', dot: 'bg-amber-400' },
    purple: { headerBg: 'bg-purple-50', headerText: 'text-purple-800', dot: 'bg-purple-400' },
    rose: { headerBg: 'bg-rose-50', headerText: 'text-rose-800', dot: 'bg-rose-400' }
};

const BADGE_COLOR_MAP = {
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    blue: 'bg-sky-50 text-sky-700 border-sky-200',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    slate: 'bg-slate-100 text-slate-700 border-slate-200'
};

let state = {
    teacherName: 'Ahmet Yılmaz',
    academicYear: '2026/2027',
    lessonName: 'TÜRKÇE DERSİ',
    activeModule: 'yonetim',
    currentClass: '8-E',
    classList: ['8-E', '5-A', '6-B', '7-C'],
    criteria: [],
    symbols: [],
    speakingCriteria: [],
    speakingCriteriaFontSize: '10px',
    participationCriteria: [],
    classData: {},
    speakingExams: {},
    speakingActiveExamKey: '1_1',
    participationExams: {},
    participationActiveTermKey: '1_1'
};

// =========================================================
// ÇEKİRDEK: SABİTLER, YARDIMCILAR, DEPOLAMA
// =========================================================
const APP_VERSION = '__APP_VERSION__';
const STORAGE_KEY = 'egitim_portal_state_v16';
const BOOK_CATALOG_KEY = 'takiple_book_catalog_v1';
const BOOK_READINGS_KEY = 'takiple_book_readings_v1';
const META_KEY = 'takiple_meta_v1';
const SNAPSHOT_KEY = 'takiple_snapshot_v1';

// HTML içine yazılan her kullanıcı metni bundan geçer (isimde tırnak, < vb. tabloyu bozmasın)
function esc(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// onclick="fn('...')" içindeki metin argümanları için
function jsq(value) {
    return esc(String(value ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
}

// Yerel saatle bugünün tarihi (UTC kullanınca gece 00-03 arası dünün tarihi çıkıyordu)
function todayStr() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function newId(prefix) {
    return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

function safeSetItem(key, value) {
    try {
        localStorage.setItem(key, value);
        return true;
    } catch (e) {
        console.error('Storage write failed:', e);
        showToast('Kaydedilemedi! Cihaz hafızası dolu olabilir. Hemen yedek alın.', 'warning');
        return false;
    }
}

function readMeta() {
    try {
        return JSON.parse(localStorage.getItem(META_KEY) || '{}') || {};
    } catch (e) {
        return {};
    }
}

function writeMeta(patch) {
    const meta = { ...readMeta(), ...patch };
    safeSetItem(META_KEY, JSON.stringify(meta));
    return meta;
}

function fileStamp() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${todayStr()}_${pad(d.getHours())}-${pad(d.getMinutes())}`;
}

function safeFileName(name) {
    return String(name).replace(/[\\/:*?"<>|]+/g, '-').replace(/\s+/g, '_');
}

// =========================================================
// ANDROID UYGULAMASI (Capacitor) KÖPRÜSÜ
// =========================================================
const IS_NATIVE = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
const UPDATE_INFO_URL = 'https://mtuyar.github.io/takiple-ogretmen/version.json';

function nativePlugin(name) {
    return IS_NATIVE && window.Capacitor.Plugins ? window.Capacitor.Plugins[name] : null;
}

function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
    });
}

// Dosyayı telefonun Belgeler/Takiple klasörüne yazar; olmazsa uygulama önbelleğine yazar (yalnız paylaşılabilir)
async function nativeSaveFile(blob, filename) {
    const fs = nativePlugin('Filesystem');
    const data = await blobToBase64(blob);
    try {
        if (fs.checkPermissions) {
            const perm = await fs.checkPermissions();
            if (perm.publicStorage !== 'granted') await fs.requestPermissions();
        }
        const res = await fs.writeFile({ path: `Takiple/${filename}`, data, directory: 'DOCUMENTS', recursive: true });
        // Dosyalar uygulamasında ve dosya seçicide hemen görünsün
        const scanner = nativePlugin('MediaScanner');
        if (scanner) scanner.scan({ path: res.uri }).catch(() => {});
        return { uri: res.uri, public: true };
    } catch (err) {
        console.warn('Belgeler klasörüne yazılamadı, önbelleğe yazılıyor:', err);
        const res = await fs.writeFile({ path: filename, data, directory: 'CACHE', recursive: true });
        return { uri: res.uri, public: false };
    }
}

async function nativeShareFile(uri, filename) {
    const share = nativePlugin('Share');
    await share.share({ title: filename, files: [uri], dialogTitle: 'Dosyayı gönder' });
}

function compareVersions(a, b) {
    const pa = String(a).split('.').map(n => parseInt(n, 10) || 0);
    const pb = String(b).split('.').map(n => parseInt(n, 10) || 0);
    for (let i = 0; i < 3; i++) {
        if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
    }
    return 0;
}

// Uygulama açılınca GitHub'daki sürüme bakar; yenisi varsa "İndir" bandı gösterir
async function checkNativeUpdate() {
    try {
        const res = await fetch(UPDATE_INFO_URL + '?t=' + Date.now(), { cache: 'no-store' });
        if (!res.ok) return;
        const info = await res.json();
        if (!info || !info.version || !info.apk || compareVersions(info.version, APP_VERSION) <= 0) return;
        const meta = readMeta();
        if (meta.dismissedUpdate === info.version && Date.now() - (meta.dismissedAt || 0) < 3 * 86400000) return;
        document.getElementById('updateBannerText').textContent = `Yeni sürüm ${info.version} hazır`;
        const btn = document.getElementById('updateBannerBtn');
        btn.textContent = 'İndir';
        btn.onclick = () => {
            writeMeta({ dismissedUpdate: info.version, dismissedAt: Date.now() });
            document.getElementById('updateBanner')?.classList.add('hidden');
            showToast('İndirme bitince dosyaya dokunup "Güncelle" deyin. Verileriniz korunur.', 'info');
            window.location.href = info.apk;
        };
        document.getElementById('updateBanner')?.classList.remove('hidden');
    } catch (e) {
        // internet yoksa sessizce geç
    }
}

function setupNativeApp() {
    document.documentElement.classList.add('is-native');
    document.getElementById('a4PrintBtn')?.classList.add('hidden');

    const app = nativePlugin('App');
    if (app && app.addListener) {
        app.addListener('backButton', () => {
            const modal = getTopOpenModal();
            if (modal) return closeModalElement(modal);
            if (state.activeModule !== 'yonetim') return switchModule('yonetim');
            app.exitApp();
        });
        // Uygulamaya geri dönülünce güncelleme kontrolü
        app.addListener('resume', () => checkNativeUpdate());
    }
    setTimeout(checkNativeUpdate, 1500);
}

// =========================================================
// A4 KAREKOD ETİKETLERİ → PDF (telefonda yazdırma olmadığı için; bilgisayarda da işe yarar)
// =========================================================
function qrCanvasFor(text, size) {
    const holder = document.createElement('div');
    holder.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(holder);
    new QRCode(holder, { text, width: size, height: size, colorDark: '#0f172a', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
    const canvas = holder.querySelector('canvas');
    holder.remove();
    return canvas;
}

function wrapCanvasText(ctx, text, maxWidth, maxLines) {
    const words = String(text).split(/\s+/);
    const lines = [];
    let line = '';
    words.forEach(w => {
        const test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width > maxWidth && line) {
            lines.push(line);
            line = w;
        } else {
            line = test;
        }
    });
    if (line) lines.push(line);
    if (lines.length > maxLines) {
        lines.length = maxLines;
        let last = lines[maxLines - 1];
        while (ctx.measureText(last + '…').width > maxWidth && last.length > 1) last = last.slice(0, -1);
        lines[maxLines - 1] = last + '…';
    }
    return lines;
}

async function exportA4QrPdf() {
    if (!bookCatalog.length) return showToast('Önce kitap ekleyin.', 'warning');
    if (!window.jspdf || typeof QRCode === 'undefined') return showToast('PDF modülü yüklenemedi.', 'warning');
    showToast('PDF hazırlanıyor…', 'info');
    try {
        await document.fonts.load('800 20px "Plus Jakarta Sans"');
        await document.fonts.load('600 20px "Plus Jakarta Sans"');
    } catch (e) {}

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
    const PX = 10; // mm başına piksel (≈254 dpi)
    const margin = 8, gap = 4, cols = 3, headerH = 12;
    const cardW = (210 - margin * 2 - gap * (cols - 1)) / cols;
    const cardH = 28;
    const rowsPerPage = Math.floor((297 - margin * 2 - headerH + gap) / (cardH + gap));
    const perPage = rowsPerPage * cols;
    const font = (w, mm) => `${w} ${mm * PX}px "Plus Jakarta Sans", sans-serif`;
    const pages = Math.ceil(bookCatalog.length / perPage);

    for (let pageIdx = 0; pageIdx < pages; pageIdx++) {
        if (pageIdx > 0) doc.addPage();
        // Sayfa başlığı
        const hc = document.createElement('canvas');
        hc.width = (210 - margin * 2) * PX; hc.height = headerH * PX;
        const h = hc.getContext('2d');
        h.fillStyle = '#ffffff'; h.fillRect(0, 0, hc.width, hc.height);
        h.fillStyle = '#475569'; h.font = font(700, 2.6);
        h.fillText(`${state.academicYear} • ${state.lessonName}`.toLocaleUpperCase('tr-TR'), 0, 3.2 * PX);
        h.fillStyle = '#0f172a'; h.font = font(800, 4);
        h.fillText('KİTAP KAREKOD ETİKETLERİ', 0, 8.4 * PX);
        h.fillStyle = '#334155'; h.font = font(700, 2.8); h.textAlign = 'right';
        h.fillText(`Sayfa ${pageIdx + 1}/${pages} • ${bookCatalog.length} kitap`, hc.width, 8.4 * PX);
        h.fillStyle = '#cbd5e1'; h.fillRect(0, hc.height - 2, hc.width, 2);
        doc.addImage(hc, 'PNG', margin, margin, 210 - margin * 2, headerH);

        bookCatalog.slice(pageIdx * perPage, (pageIdx + 1) * perPage).forEach((book, i) => {
            const globalIdx = pageIdx * perPage + i;
            const col = i % cols, row = Math.floor(i / cols);
            const x = margin + col * (cardW + gap);
            const y = margin + headerH + 3 + row * (cardH + gap);

            const c = document.createElement('canvas');
            c.width = Math.round(cardW * PX); c.height = Math.round(cardH * PX);
            const g = c.getContext('2d');
            g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height);
            g.setLineDash([12, 8]); g.strokeStyle = '#64748b'; g.lineWidth = 3;
            g.beginPath();
            if (g.roundRect) g.roundRect(2, 2, c.width - 4, c.height - 4, 22); else g.rect(2, 2, c.width - 4, c.height - 4);
            g.stroke();

            const qrSize = (cardH - 6) * PX;
            const qr = qrCanvasFor(`BOOK|${book.id}`, 256);
            g.imageSmoothingEnabled = false;
            if (qr) g.drawImage(qr, c.width - qrSize - 3 * PX, 3 * PX, qrSize, qrSize);

            const textW = c.width - qrSize - 9 * PX;
            g.textAlign = 'left';
            g.fillStyle = '#64748b'; g.font = font(800, 2.3);
            g.fillText(`#${globalIdx + 1} • ${book.pages} sayfa`, 3 * PX, 5.6 * PX);
            g.fillStyle = '#0f172a'; g.font = font(800, 3.3);
            const titleLines = wrapCanvasText(g, book.title, textW, 3);
            titleLines.forEach((ln, li) => g.fillText(ln, 3 * PX, (10.4 + li * 4.1) * PX));
            g.fillStyle = '#475569'; g.font = font(600, 2.6);
            const authorLine = wrapCanvasText(g, book.author || '', textW, 1)[0] || '';
            g.fillText(authorLine, 3 * PX, (10.4 + titleLines.length * 4.1 + 0.8) * PX);

            doc.addImage(c, 'PNG', x, y, cardW, cardH);
        });
    }

    const blob = doc.output('blob');
    offerFile(new Blob([blob], { type: 'application/pdf' }), `Kitap_Karekodlari_${todayStr()}.pdf`, 'pdf');
}

let activeTargetCell = null;
let activeHomeworkNoteDate = null;
let pendingConfirmAction = null;
let activeParticipationCell = null;
let activeSpeakingCell = null;
let activeBatchColumnData = null;

// Kitap Kataloğu & Okuma Takibi runtime state (sınıf bazlı yönetilir)
let bookCatalog = [];
let bookReadingsByClass = {};

// QR & Voice runtime variables
let html5QrScannerInstance = null;
let isQrCameraRunning = false;
let speechRecognitionInstance = null;
let isVoiceListening = false;

window.addEventListener('DOMContentLoaded', () => {
    const dateElem = document.getElementById('newDateInput');
    if (dateElem) {
        dateElem.value = todayStr();
    }

    loadAppState();
    initBookTrackingData();
    state.activeModule = 'yonetim';
    renderClassSelectOptions();
    switchModule('yonetim');
    setupFlyingTooltip();
    setupModalBehaviour();
    if (IS_NATIVE) {
        setupNativeApp();
    } else {
        setupBackButton();
        setupPwa();
    }

    const versionLabel = document.getElementById('appVersionLabel');
    if (versionLabel) versionLabel.textContent = 'v' + APP_VERSION;

    // Tarayıcıdan verileri kalıcı tutmasını iste (yer azalınca silinmesin)
    if (navigator.storage && navigator.storage.persist) {
        navigator.storage.persisted().then(already => {
            if (!already) navigator.storage.persist().catch(() => {});
        }).catch(() => {});
    }
});

function initBookTrackingData() {
    const today = todayStr();
    let savedCatalog = null;
    let savedReadings = null;
    try {
        savedCatalog = localStorage.getItem(BOOK_CATALOG_KEY);
        savedReadings = localStorage.getItem(BOOK_READINGS_KEY);
        if (savedCatalog) bookCatalog = JSON.parse(savedCatalog);
        if (savedReadings) bookReadingsByClass = JSON.parse(savedReadings);
    } catch (e) {
        console.error('Book data parse error:', e);
    }

    if (!Array.isArray(bookCatalog)) bookCatalog = [];
    if (!bookReadingsByClass || typeof bookReadingsByClass !== 'object' || Array.isArray(bookReadingsByClass)) {
        bookReadingsByClass = {};
    }

    // Örnek kitaplar yalnızca ilk açılışta eklenir (önceden tüm kitaplar silinince geri geliyordu)
    if (savedCatalog === null) {
        bookCatalog = [
            { id: 'bk_kucuk_prens', title: 'Küçük Prens', author: 'Antoine de Saint-Exupéry', pages: 112, publisher: 'Can Yayınları' },
            { id: 'bk_beyaz_dis', title: 'Beyaz Diş', author: 'Jack London', pages: 256, publisher: 'İş Bankası Kültür Yayınları' },
            { id: 'bk_seker_portakali', title: 'Şeker Portakalı', author: 'José Mauro de Vasconcelos', pages: 184, publisher: 'Can Yayınları' }
        ];
        const demoClass = state.classData['8-E'];
        const hasDemoStudents = demoClass && demoClass.students.some(s => s.id === 'std_8e_1');
        if (savedReadings === null && hasDemoStudents) {
            bookReadingsByClass['8-E'] = [
                { id: 'rd_8e_1', studentId: 'std_8e_1', bookId: 'bk_kucuk_prens', status: 'Tamamlandı', startDate: today, endDate: today, readCount: 1 },
                { id: 'rd_8e_2', studentId: 'std_8e_2', bookId: 'bk_beyaz_dis', status: 'Okuyor', startDate: today, endDate: '', readCount: 1 }
            ];
        }
        saveBookTrackingData();
    }
}

function saveBookTrackingData() {
    safeSetItem(BOOK_CATALOG_KEY, JSON.stringify(bookCatalog));
    safeSetItem(BOOK_READINGS_KEY, JSON.stringify(bookReadingsByClass));
}

// =========================================================
// MODAL DAVRANIŞI: arka plana dokununca / ESC / Android geri tuşu
// =========================================================
const MODAL_CLOSERS = {
    bookFormModal: () => closeBookFormModal(),
    qrSystemModal: () => closeQrSystemModal(),
    a4BookQrModal: () => closeA4BookQrPrintModal(),
    voiceCommandModal: () => closeVoiceCommandModal(),
    symbolMenu: () => closeSymbolMenu(),
    batchColumnMenu: () => closeBatchColumnMenu(),
    homeworkNoteModal: () => closeHomeworkNoteModal(),
    teacherModal: () => closeTeacherModal(),
    manageClassesModal: () => closeManageClassesModal(),
    studentModal: () => closeStudentModal(),
    speakingTopicsModal: () => closeSpeakingTopicsModal(),
    speakingCriteriaModal: () => closeSpeakingCriteriaModal(),
    participationCriteriaModal: () => closeParticipationCriteriaModal(),
    criteriaModal: () => closeCriteriaModal(),
    symbolModal: () => closeSymbolModal(),
    confirmModal: () => closeConfirmModal(),
    fileSaveModal: () => closeFileSaveModal(),
    manualReadingModal: () => closeManualReadingModal(),
    promptModal: () => closePromptModal()
};

function getTopOpenModal() {
    const open = Array.from(document.querySelectorAll('.modal:not(.hidden)'));
    if (open.length === 0) return null;
    open.sort((a, b) => (parseInt(getComputedStyle(a).zIndex, 10) || 0) - (parseInt(getComputedStyle(b).zIndex, 10) || 0));
    return open[open.length - 1];
}

function closeModalElement(modal) {
    if (!modal) return;
    const closer = MODAL_CLOSERS[modal.id];
    if (closer) closer();
    else modal.classList.add('hidden');
}

function setupModalBehaviour() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModalElement(modal);
        });
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModalElement(getTopOpenModal());
    });
}

// Android geri tuşu: önce açık pencereyi kapatır, sonra ana sayfaya döner, en son uygulamadan çıkar
function setupBackButton() {
    if (!window.history || !history.pushState) return;
    history.replaceState({ takipleBase: true }, '');
    history.pushState({ takipleGuard: true }, '');
    window.addEventListener('popstate', () => {
        const modal = getTopOpenModal();
        if (modal) {
            closeModalElement(modal);
            history.pushState({ takipleGuard: true }, '');
            return;
        }
        if (state.activeModule !== 'yonetim') {
            switchModule('yonetim');
            history.pushState({ takipleGuard: true }, '');
            return;
        }
        history.back();
    });
}

// =========================================================
// DOSYA KAYDETME / PAYLAŞMA (Excel, yedek)
// =========================================================
let pendingFile = null;

const FILE_KIND_ICONS = {
    excel: { icon: 'fa-file-excel', cls: 'bg-emerald-50 text-emerald-600' },
    backup: { icon: 'fa-shield-halved', cls: 'bg-sky-50 text-sky-600' },
    pdf: { icon: 'fa-file-pdf', cls: 'bg-rose-50 text-rose-600' }
};

function canShareFile(file) {
    try {
        return !!(navigator.canShare && navigator.share && navigator.canShare({ files: [file] }));
    } catch (e) {
        return false;
    }
}

function setFileSaveIcon(kind) {
    const kindInfo = FILE_KIND_ICONS[kind] || FILE_KIND_ICONS.excel;
    const iconBox = document.getElementById('fileSaveIcon');
    if (iconBox) {
        iconBox.className = `w-11 h-11 rounded-2xl ${kindInfo.cls} flex items-center justify-center text-lg shrink-0`;
        iconBox.innerHTML = `<i class="fa-solid ${kindInfo.icon}"></i>`;
    }
}

async function offerFile(blob, filename, kind = 'excel') {
    const file = new File([blob], filename, { type: blob.type });
    pendingFile = { blob, file, filename, kind };

    // Android uygulaması: önce telefona kaydet, sonra paylaşma seçeneği sun
    if (IS_NATIVE) {
        try {
            const saved = await nativeSaveFile(blob, filename);
            pendingFile.nativeUri = saved.uri;
            if (saved.public) onFileDelivered();
            setFileSaveIcon(kind);
            document.getElementById('fileSaveTitle').textContent = saved.public ? 'Telefona kaydedildi' : 'Dosya hazır';
            document.getElementById('fileSaveName').textContent = filename;
            document.getElementById('fileSaveDownloadBtn').classList.add('hidden');
            document.getElementById('fileSaveShareBtn').classList.remove('hidden');
            document.getElementById('fileSaveCloseBtn').textContent = 'Tamam';
            document.getElementById('fileSaveHint').innerHTML = saved.public
                ? 'Dosya <strong>Belgeler › Takiple</strong> klasöründe (telefonun <strong>Dosyalar</strong> uygulamasından açabilirsiniz). Bilgisayara atmak için “Paylaş” ile kendinize WhatsApp/e-posta ile gönderebilirsiniz.'
                : 'Bu telefonda klasöre kaydedilemedi. “Paylaş” ile Drive, WhatsApp veya e-postaya gönderin.';
            document.getElementById('fileSaveModal')?.classList.remove('hidden');
        } catch (err) {
            console.error('Native save failed:', err);
            showToast('Dosya kaydedilemedi: ' + (err && err.message ? err.message : err), 'warning');
        }
        return;
    }

    // Paylaşım desteklenmiyorsa (ör. bilgisayar) doğrudan indir
    if (!canShareFile(file)) {
        fileSaveDownload();
        return;
    }

    setFileSaveIcon(kind);
    document.getElementById('fileSaveName').textContent = filename;
    document.getElementById('fileSaveModal')?.classList.remove('hidden');
}

function closeFileSaveModal() {
    document.getElementById('fileSaveModal')?.classList.add('hidden');
}

function onFileDelivered() {
    if (pendingFile && pendingFile.kind === 'backup') {
        writeMeta({ lastBackupAt: Date.now() });
        renderBackupStatus();
    }
}

function fileSaveDownload() {
    if (!pendingFile) return;
    const { blob, filename, kind } = pendingFile;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    onFileDelivered();
    closeFileSaveModal();
    showToast(kind === 'backup' ? 'Yedek dosyası İndirilenler klasörüne kaydedildi.' : kind === 'pdf' ? 'PDF İndirilenler klasörüne kaydedildi.' : 'Excel dosyası İndirilenler klasörüne kaydedildi.', 'success');
}

async function fileSaveShare() {
    if (!pendingFile) return;
    if (IS_NATIVE && pendingFile.nativeUri) {
        try {
            await nativeShareFile(pendingFile.nativeUri, pendingFile.filename);
            onFileDelivered();
        } catch (err) {
            if (!/cancel/i.test(String(err && err.message))) showToast('Paylaşılamadı.', 'warning');
        }
        return;
    }
    try {
        await navigator.share({ files: [pendingFile.file], title: pendingFile.filename });
        onFileDelivered();
        closeFileSaveModal();
        showToast('Dosya paylaşıldı.', 'success');
    } catch (err) {
        if (err && err.name === 'AbortError') return;
        console.error('Share failed:', err);
        showToast('Paylaşılamadı, "Telefona İndir" seçeneğini kullanın.', 'warning');
    }
}

// =========================================================
// PWA: çevrimdışı çalışma, güncelleme, ana ekrana yükleme
// =========================================================
let deferredInstallPrompt = null;
let waitingServiceWorker = null;

function setupPwa() {
    if (/Android/i.test(navigator.userAgent)) {
        document.getElementById('apkDownloadCard')?.classList.remove('hidden');
    }
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        document.getElementById('installAppCard')?.classList.remove('hidden');
    });
    window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
        document.getElementById('installAppCard')?.classList.add('hidden');
        showToast('Takiple ana ekrana yüklendi.', 'success');
    });

    if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;

    navigator.serviceWorker.register('sw.js').then(reg => {
        const showUpdate = (worker) => {
            waitingServiceWorker = worker;
            document.getElementById('updateBanner')?.classList.remove('hidden');
        };
        if (reg.waiting && navigator.serviceWorker.controller) showUpdate(reg.waiting);
        reg.addEventListener('updatefound', () => {
            const worker = reg.installing;
            if (!worker) return;
            worker.addEventListener('statechange', () => {
                if (worker.state === 'installed' && navigator.serviceWorker.controller) showUpdate(worker);
            });
        });
        // Uygulama açıkken de ara ara güncelleme kontrolü
        setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000);
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') reg.update().catch(() => {});
        });
    }).catch(err => console.warn('SW register failed:', err));

    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (reloading) return;
        reloading = true;
        location.reload();
    });
}

function applyAppUpdate() {
    if (waitingServiceWorker) {
        waitingServiceWorker.postMessage({ type: 'SKIP_WAITING' });
    } else {
        location.reload();
    }
}

async function installApp() {
    if (!deferredInstallPrompt) {
        showToast('Tarayıcı menüsünden "Ana ekrana ekle" seçin.', 'info');
        return;
    }
    deferredInstallPrompt.prompt();
    try {
        await deferredInstallPrompt.userChoice;
    } catch (e) {}
    deferredInstallPrompt = null;
    document.getElementById('installAppCard')?.classList.add('hidden');
}

function getCurrentClassReadings() {
    if (!bookReadingsByClass[state.currentClass]) {
        bookReadingsByClass[state.currentClass] = [];
    }
    return bookReadingsByClass[state.currentClass];
}

function openBookFormModal(bookId = null) {
    const titleEl = document.getElementById('bookFormModalTitle');
    const editIdEl = document.getElementById('bookEditIdInput');
    const nameEl = document.getElementById('bookInputTitle');
    const authorEl = document.getElementById('bookInputAuthor');
    const pagesEl = document.getElementById('bookInputPages');
    const pubEl = document.getElementById('bookInputPublisher');

    if (bookId) {
        const book = bookCatalog.find(b => b.id === bookId);
        if (!book) return;
        titleEl.innerHTML = '<i class="fa-solid fa-pen-to-square text-emerald-600"></i><span>Kitap Bilgilerini Düzenle</span>';
        editIdEl.value = book.id;
        nameEl.value = book.title;
        authorEl.value = book.author;
        pagesEl.value = book.pages;
        pubEl.value = book.publisher || '';
    } else {
        titleEl.innerHTML = '<i class="fa-solid fa-book-medical text-emerald-600"></i><span>Yeni Kitap Ekle</span>';
        editIdEl.value = '';
        nameEl.value = '';
        authorEl.value = '';
        pagesEl.value = '';
        pubEl.value = '';
    }

    document.getElementById('bookFormModal')?.classList.remove('hidden');
}

function closeBookFormModal() {
    document.getElementById('bookFormModal')?.classList.add('hidden');
}

function saveBookCatalogItem() {
    const editId = document.getElementById('bookEditIdInput').value.trim();
    const title = document.getElementById('bookInputTitle').value.trim();
    const author = document.getElementById('bookInputAuthor').value.trim();
    const pages = parseInt(document.getElementById('bookInputPages').value, 10) || 0;
    const publisher = document.getElementById('bookInputPublisher').value.trim();

    if (!title || !author || pages <= 0) {
        showToast('Kitap adı, yazar ve geçerli sayfa sayısı girin.', 'warning');
        return;
    }

    if (editId) {
        const book = bookCatalog.find(b => b.id === editId);
        if (book) {
            book.title = title;
            book.author = author;
            book.pages = pages;
            book.publisher = publisher;
            showToast('Kitap bilgileri güncellendi.', 'success');
        }
    } else {
        bookCatalog.unshift({ id: newId('bk'), title, author, pages, publisher });
        showToast('Yeni kitap eklendi ve karekodu oluşturuldu.', 'success');
    }

    saveBookTrackingData();
    closeBookFormModal();
    renderClassBookReport();
    if (!document.getElementById('qrSystemModal')?.classList.contains('hidden')) {
        populateQrSelectors(editId || null);
        updateGeneratedQrPreview();
    }
}

function deleteBookCatalogItem(bookId) {
    const book = bookCatalog.find(b => b.id === bookId);
    openConfirmModal('Kitabı Sil', `"${book ? book.title : 'Kitap'}" kataloğundan silinsin mi?`, () => {
        bookCatalog = bookCatalog.filter(b => b.id !== bookId);
        Object.keys(bookReadingsByClass).forEach(clsKey => {
            bookReadingsByClass[clsKey] = (bookReadingsByClass[clsKey] || []).filter(r => r.bookId !== bookId);
        });
        saveBookTrackingData();
        renderClassBookReport();
        if (!document.getElementById('qrSystemModal')?.classList.contains('hidden')) {
            populateQrSelectors();
            updateGeneratedQrPreview();
        }
        showToast('Kitap silindi.', 'info');
    });
}

function editSelectedQrBook() {
    const bookId = document.getElementById('qrGenBookSelect')?.value;
    if (!bookId) return showToast('Düzenlemek için bir kitap seçin.', 'warning');
    openBookFormModal(bookId);
}

function deleteSelectedQrBook() {
    const bookId = document.getElementById('qrGenBookSelect')?.value;
    if (!bookId) return showToast('Silmek için bir kitap seçin.', 'warning');
    deleteBookCatalogItem(bookId);
}

function renderQrModalBookManageList() {
    const listEl = document.getElementById('qrModalBookManageList');
    if (!listEl) return;

    const selectedId = document.getElementById('qrGenBookSelect')?.value;
    if (bookCatalog.length === 0) {
        listEl.innerHTML = '<div class="text-center py-3 text-xs text-slate-400">Kayıtlı kitap bulunmuyor. "+ Yeni Kitap" ile ekleyebilirsiniz.</div>';
        return;
    }

    listEl.innerHTML = bookCatalog.map(bk => {
        const isSel = bk.id === selectedId;
        return `
            <div class="flex items-center justify-between gap-2 p-2 rounded-xl border text-xs ${isSel ? 'bg-indigo-50/70 border-indigo-200' : 'bg-slate-50 border-slate-200/70'}">
                <div class="min-w-0 flex-1 cursor-pointer" onclick="selectBookInQrGenerator('${jsq(bk.id)}')">
                    <div class="font-extrabold text-slate-800 truncate">${esc(bk.title)}</div>
                    <div class="text-[10px] text-slate-500 truncate">${esc(bk.author)} • ${esc(bk.pages)} sayfa${bk.publisher ? ' • ' + esc(bk.publisher) : ''}</div>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                    <button type="button" onclick="openBookFormModal('${jsq(bk.id)}')" title="Düzenle" class="bg-white hover:bg-sky-50 text-sky-700 border border-slate-200 px-2 py-1 rounded-lg text-[11px] font-bold transition">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button type="button" onclick="deleteBookCatalogItem('${jsq(bk.id)}')" title="Sil" class="bg-white hover:bg-rose-50 text-rose-600 border border-slate-200 px-2 py-1 rounded-lg text-[11px] font-bold transition">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function selectBookInQrGenerator(bookId) {
    const genSelect = document.getElementById('qrGenBookSelect');
    if (genSelect) {
        genSelect.value = bookId;
        updateGeneratedQrPreview();
    }
}

function makeQr(el, text, size) {
    if (!el || typeof QRCode === 'undefined') return;
    el.innerHTML = '';
    try {
        new QRCode(el, {
            text,
            width: size,
            height: size,
            colorDark: '#0f172a',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.L
        });
    } catch (e) {
        console.error('QR error:', e);
    }
}

function renderBookTrackingModule() {
    const classTitleEl = document.getElementById('readingListClassTitle');
    if (classTitleEl) classTitleEl.textContent = state.currentClass;

    const readings = getCurrentClassReadings();
    const students = getCurrentStudents();
    const completedCount = readings.filter(r => r.status === 'Tamamlandı').length;
    const activeReadingCount = readings.filter(r => r.status === 'Okuyor').length;

    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('bookStatTotal', readings.length);
    setText('bookStatReading', activeReadingCount);
    setText('bookStatDone', completedCount);
    setText('readingSummaryStats', `${readings.length} kayıt • ${completedCount} tamamlandı • ${activeReadingCount} okuyor`);

    const readingsContainer = document.getElementById('studentBookReadingsContainer');
    if (readingsContainer) {
        if (readings.length === 0) {
            readingsContainer.innerHTML = `
                <div class="text-center py-8 px-4">
                    <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-2"><i class="fa-solid fa-book-open"></i></div>
                    <div class="text-xs text-slate-500 font-semibold">Bu sınıfta henüz kitap okuma kaydı yok.</div>
                    <div class="text-[11px] text-slate-400">Kitap karekodunu okutarak veya “Elle Kayıt Ekle” ile ekleyebilirsiniz.</div>
                </div>`;
        } else {
            readingsContainer.innerHTML = `<div class="grid grid-cols-1 lg:grid-cols-2 gap-2.5">` + readings.map(rec => {
                const st = students.find(s => s.id === rec.studentId);
                const bk = bookCatalog.find(b => b.id === rec.bookId);
                const isDone = rec.status === 'Tamamlandı';
                return `
                    <div class="rounded-2xl border ${isDone ? 'border-emerald-200/80 bg-emerald-50/30' : 'border-amber-200/80 bg-amber-50/30'} p-3 space-y-2.5">
                        <div class="flex items-start justify-between gap-2">
                            <div class="min-w-0">
                                <div class="font-extrabold text-sm text-slate-800 truncate">${esc(st ? st.name : 'Silinmiş öğrenci')}</div>
                                <div class="text-xs font-bold text-slate-600 truncate"><i class="fa-solid fa-book text-[10px] text-slate-400 mr-1"></i>${esc(bk ? bk.title : 'Silinmiş kitap')}${bk ? ` <span class="font-medium text-slate-400">• ${esc(bk.author)}</span>` : ''}</div>
                            </div>
                            <div class="flex items-center gap-1 shrink-0">
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200">${esc(rec.readCount || 1)}. kez</span>
                                <button type="button" onclick="deleteReadingRecord('${jsq(rec.id)}')" class="text-rose-400 hover:text-rose-600 w-7 h-7 rounded-lg hover:bg-rose-50 transition" title="Kaydı Sil">
                                    <i class="fa-solid fa-trash-can text-xs"></i>
                                </button>
                            </div>
                        </div>
                        <div class="grid grid-cols-3 gap-1.5">
                            <label class="min-w-0">
                                <span class="block text-[9.5px] font-bold text-slate-400 mb-0.5">Başlama</span>
                                <input type="date" value="${esc(rec.startDate || '')}" onchange="updateReadingDate('${jsq(rec.id)}', 'startDate', this.value)" class="w-full min-w-0 bg-white border border-slate-200 rounded-lg px-1.5 py-1 text-[11px] font-bold text-slate-700 focus:outline-none">
                            </label>
                            <label class="min-w-0">
                                <span class="block text-[9.5px] font-bold text-slate-400 mb-0.5">Bitirme</span>
                                <input type="date" value="${esc(rec.endDate || '')}" onchange="updateReadingDate('${jsq(rec.id)}', 'endDate', this.value)" class="w-full min-w-0 bg-white border border-slate-200 rounded-lg px-1.5 py-1 text-[11px] font-bold text-slate-700 focus:outline-none">
                            </label>
                            <label class="min-w-0">
                                <span class="block text-[9.5px] font-bold text-slate-400 mb-0.5">Durum</span>
                                <select onchange="updateReadingStatus('${jsq(rec.id)}', this.value)" class="w-full min-w-0 rounded-lg px-1.5 py-1 text-[11px] font-extrabold border focus:outline-none cursor-pointer ${isDone ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'}">
                                    <option value="Okuyor" ${!isDone ? 'selected' : ''}>Okuyor</option>
                                    <option value="Tamamlandı" ${isDone ? 'selected' : ''}>Tamamlandı</option>
                                </select>
                            </label>
                        </div>
                    </div>`;
            }).join('') + `</div>`;
        }
    }

    const catalogBadge = document.getElementById('catalogCountBadge');
    if (catalogBadge) catalogBadge.textContent = `${bookCatalog.length} Kitap`;

    const catalogGrid = document.getElementById('bookCatalogGrid');
    if (!catalogGrid) return;

    if (bookCatalog.length === 0) {
        catalogGrid.innerHTML = '<div class="col-span-full text-center py-6 text-xs text-slate-400 font-medium">Henüz kitap eklenmedi. "Kitap Ekle" ile kitap ekleyip karekod üretebilirsiniz.</div>';
        return;
    }

    const query = (document.getElementById('catalogSearchInput')?.value || '').trim().toLocaleLowerCase('tr-TR');
    const filtered = query
        ? bookCatalog.filter(b => `${b.title} ${b.author} ${b.publisher || ''}`.toLocaleLowerCase('tr-TR').includes(query))
        : bookCatalog;

    // Bu sınıfta kaç öğrenci okumuş
    const readCountByBook = {};
    readings.forEach(r => { readCountByBook[r.bookId] = (readCountByBook[r.bookId] || 0) + 1; });

    catalogGrid.innerHTML = `
        <div class="col-span-full bg-amber-50/80 border border-amber-200/80 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2">
            <div class="text-xs text-amber-950 font-semibold flex-1 min-w-[180px]">
                <i class="fa-solid fa-scissors text-amber-600 mr-1.5"></i>
                Tüm karekodları kitap isimleriyle <strong>A4 kağıda</strong> yazdırıp kitaplara yapıştırabilirsiniz.
            </div>
            <button type="button" onclick="openA4BookQrPrintModal()" class="app-btn-press bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 shrink-0">
                <i class="fa-solid fa-print"></i>
                <span>A4 Karekod Listesi</span>
            </button>
        </div>
    ` + (filtered.length === 0
        ? '<div class="col-span-full text-center py-4 text-xs text-slate-400 font-medium">Aramaya uyan kitap yok.</div>'
        : filtered.map(book => `
        <div class="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-3 flex items-center justify-between gap-3">
            <div class="min-w-0 flex-1 space-y-1">
                <h4 class="font-extrabold text-sm text-slate-800 truncate">${esc(book.title)}</h4>
                <p class="text-xs font-semibold text-slate-600 truncate">${esc(book.author)} • <span class="text-emerald-700 font-extrabold">${esc(book.pages)} sayfa</span></p>
                <p class="text-[11px] text-slate-400 truncate">${book.publisher ? esc(book.publisher) + ' • ' : ''}${readCountByBook[book.id] ? `${readCountByBook[book.id]} okuma kaydı` : 'Bu sınıfta okunmadı'}</p>
                <div class="flex items-center gap-1.5 pt-1">
                    <button type="button" onclick="openBookFormModal('${jsq(book.id)}')" class="bg-white hover:bg-sky-50 text-sky-700 border border-slate-200 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition">
                        <i class="fa-solid fa-pen mr-1"></i>Düzenle
                    </button>
                    <button type="button" onclick="openQrSystemModal('generate', '${jsq(book.id)}')" class="bg-white hover:bg-indigo-50 text-indigo-700 border border-slate-200 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition">
                        <i class="fa-solid fa-qrcode mr-1"></i>Büyüt
                    </button>
                    <button type="button" onclick="deleteBookCatalogItem('${jsq(book.id)}')" class="bg-white hover:bg-rose-50 text-rose-600 border border-slate-200 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition" title="Sil">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </div>
            <div data-qr-book="${esc(book.id)}" class="shrink-0 bg-white p-1.5 rounded-xl border border-slate-200"></div>
        </div>
    `).join(''));

    catalogGrid.querySelectorAll('[data-qr-book]').forEach(el => {
        makeQr(el, `BOOK|${el.getAttribute('data-qr-book')}`, 68);
    });
}

function openA4BookQrPrintModal() {
    if (!bookCatalog || bookCatalog.length === 0) {
        showToast('Yazdırılacak kitap bulunmuyor. Önce kitap ekleyin.', 'warning');
        return;
    }

    const metaStr = `${state.academicYear} • ${state.lessonName}`;
    const countStr = `Toplam ${bookCatalog.length} Kitap`;

    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('a4ModalSchoolMeta', metaStr);
    setText('a4ModalBookCount', countStr);
    setText('a4PrintMetaLine', metaStr);
    setText('a4PrintCountLine', countStr);

    const buildCardHtml = (book, idx, isPrint) => {
        const cardCls = isPrint
            ? 'a4-qr-label-card'
            : 'bg-white border border-dashed border-slate-300 rounded-xl p-3 flex items-center justify-between gap-2.5';
        return `
            <div class="${cardCls}">
                <div style="min-width:0;flex:1;">
                    <div style="font-size:9px;font-weight:800;color:#64748b;">#${idx + 1} • ${esc(book.pages)} Sayfa</div>
                    <div style="font-size:11.5px;font-weight:800;color:#0f172a;line-height:1.25;margin-top:2px;word-break:break-word;">${esc(book.title)}</div>
                    <div style="font-size:9.5px;font-weight:600;color:#475569;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(book.author)}</div>
                </div>
                <div data-a4-qr="${esc(book.id)}" style="flex-shrink:0;background:#ffffff;padding:3px;border:1px solid #e2e8f0;border-radius:6px;"></div>
            </div>
        `;
    };

    const modalGridEl = document.getElementById('a4ModalQrPreviewGrid');
    const printGridEl = document.getElementById('a4PrintQrGrid');
    if (modalGridEl) modalGridEl.innerHTML = bookCatalog.map((b, i) => buildCardHtml(b, i, false)).join('');
    if (printGridEl) printGridEl.innerHTML = bookCatalog.map((b, i) => buildCardHtml(b, i, true)).join('');

    document.querySelectorAll('[data-a4-qr]').forEach(el => makeQr(el, `BOOK|${el.getAttribute('data-a4-qr')}`, 64));

    document.getElementById('a4BookQrModal')?.classList.remove('hidden');
}

function closeA4BookQrPrintModal() {
    document.getElementById('a4BookQrModal')?.classList.add('hidden');
}

function printA4BookQrSheet() {
    if (IS_NATIVE) return exportA4QrPdf();
    document.body.classList.add('printing-a4-book-qr');
    const cleanup = () => {
        document.body.classList.remove('printing-a4-book-qr');
        window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    setTimeout(cleanup, 1500);
}

function updateReadingDate(readingId, field, newVal) {
    const readings = getCurrentClassReadings();
    const rec = readings.find(r => r.id === readingId);
    if (!rec) return;
    rec[field] = newVal;
    if (field === 'endDate' && newVal && rec.status !== 'Tamamlandı') {
        rec.status = 'Tamamlandı';
    }
    saveBookTrackingData();
    renderClassBookReport();
    showToast('Okuma tarihi güncellendi.', 'success');
}

function updateReadingStatus(readingId, newStatus) {
    const readings = getCurrentClassReadings();
    const rec = readings.find(r => r.id === readingId);
    if (!rec) return;
    rec.status = newStatus;
    if (newStatus === 'Tamamlandı' && !rec.endDate) {
        rec.endDate = todayStr();
    }
    if (newStatus === 'Okuyor') {
        rec.endDate = '';
    }
    saveBookTrackingData();
    renderClassBookReport();
    showToast(`Okuma durumu "${newStatus}" olarak güncellendi.`, 'success');
}

function deleteReadingRecord(readingId) {
    const readings = getCurrentClassReadings();
    const rec = readings.find(r => r.id === readingId);
    const st = rec && getCurrentStudents().find(s => s.id === rec.studentId);
    const bk = rec && bookCatalog.find(b => b.id === rec.bookId);
    openConfirmModal('Okuma Kaydını Sil', `${st ? st.name : 'Öğrenci'} – "${bk ? bk.title : 'Kitap'}" kaydı silinsin mi?`, () => {
        bookReadingsByClass[state.currentClass] = getCurrentClassReadings().filter(r => r.id !== readingId);
        saveBookTrackingData();
        renderClassBookReport();
        showToast('Okuma kaydı silindi.', 'info');
    });
}

function renderClassBookReport() {
    renderBookTrackingModule();
    renderDashboardAndTopBar();

    const labelEl = document.getElementById('bookReportClassLabel');
    if (labelEl) labelEl.textContent = state.currentClass;

    const container = document.getElementById('classBookReportContainer');
    if (!container) return;

    const readings = getCurrentClassReadings();
    const students = getCurrentStudents();

    if (readings.length === 0) {
        container.innerHTML = `<div class="text-center py-6 text-xs text-slate-400 font-medium">${esc(state.currentClass)} sınıfı için henüz kitap okuma kaydı bulunmuyor.</div>`;
        return;
    }

    // Öğrenci bazlı özet: kaç kitap bitirdi, toplam sayfa
    const summary = students.map(s => {
        const recs = readings.filter(r => r.studentId === s.id);
        const done = recs.filter(r => r.status === 'Tamamlandı');
        const pages = done.reduce((acc, r) => acc + (parseInt(bookCatalog.find(b => b.id === r.bookId)?.pages, 10) || 0), 0);
        const current = recs.find(r => r.status === 'Okuyor');
        const currentBook = current ? bookCatalog.find(b => b.id === current.bookId) : null;
        return { s, done: done.length, pages, currentTitle: currentBook ? currentBook.title : '' };
    }).sort((a, b) => b.done - a.done || b.pages - a.pages);

    const maxDone = Math.max(1, ...summary.map(x => x.done));

    container.innerHTML = `
        <table class="w-full text-left border-collapse text-xs min-w-[520px]">
            <thead>
                <tr class="bg-emerald-50/90 text-emerald-950 font-extrabold border-b border-emerald-200">
                    <th class="py-2 px-2.5">#</th>
                    <th class="py-2 px-2.5">Öğrenci</th>
                    <th class="py-2 px-2.5">Bitirdiği Kitap</th>
                    <th class="py-2 px-2.5 text-right">Okunan Sayfa</th>
                    <th class="py-2 px-2.5">Şu An Okuyor</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
                ${summary.map((row, idx) => `
                    <tr class="hover:bg-slate-50/70">
                        <td class="py-2 px-2.5 text-slate-400 font-bold">${idx + 1}</td>
                        <td class="py-2 px-2.5 font-extrabold text-slate-800 whitespace-nowrap">${esc(row.s.name)}</td>
                        <td class="py-2 px-2.5">
                            <div class="flex items-center gap-2">
                                <div class="h-2 rounded-full bg-emerald-500/80" style="width:${Math.round((row.done / maxDone) * 90) + 4}px"></div>
                                <span class="font-extrabold text-emerald-800">${row.done}</span>
                            </div>
                        </td>
                        <td class="py-2 px-2.5 text-right font-bold text-slate-600 tabular-nums">${row.pages.toLocaleString('tr-TR')}</td>
                        <td class="py-2 px-2.5 text-slate-500 truncate max-w-[180px]">${esc(row.currentTitle) || '-'}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function exportBookReportToExcel() {
    if (typeof XLSX === 'undefined') return showToast('Excel modülü yüklenemedi.', 'warning');
    const wb = XLSX.utils.book_new();
    appendSheet(wb, 'Kitap Okuma', buildBookRows(state.currentClass), 4);
    appendSheet(wb, 'Öğrenci Özeti', buildBookSummaryRows(state.currentClass), 4);
    downloadWorkbook(wb, `${state.currentClass}_Kitap_Okuma_Raporu`);
}

// Elle okuma kaydı (QR olmadan)
function openManualReadingModal() {
    const students = getCurrentStudents();
    if (students.length === 0) return showToast('Önce bu sınıfa öğrenci ekleyin.', 'warning');
    if (bookCatalog.length === 0) return showToast('Önce kataloğa kitap ekleyin.', 'warning');

    document.getElementById('manualReadingStudent').innerHTML = students.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join('');
    document.getElementById('manualReadingBook').innerHTML = bookCatalog.map(b => `<option value="${esc(b.id)}">${esc(b.title)} – ${esc(b.author)}</option>`).join('');
    document.getElementById('manualReadingDate').value = todayStr();
    document.getElementById('manualReadingStatus').value = 'start';
    document.getElementById('manualReadingModal')?.classList.remove('hidden');
}

function closeManualReadingModal() {
    document.getElementById('manualReadingModal')?.classList.add('hidden');
}

function saveManualReading() {
    const student = getCurrentStudents().find(s => s.id === document.getElementById('manualReadingStudent').value);
    const book = bookCatalog.find(b => b.id === document.getElementById('manualReadingBook').value);
    const mode = document.getElementById('manualReadingStatus').value;
    const date = document.getElementById('manualReadingDate').value || todayStr();
    if (!student || !book) return showToast('Öğrenci ve kitap seçin.', 'warning');
    closeManualReadingModal();
    applyBookQrReadingAction(student, book, mode, date);
}

// =========================================================
// KAREKOD (QR) SİSTEMİ FONKSİYONLARI (KİTAP OKUMA ODAKLI)
// =========================================================
function openQrSystemModal(defaultTab = 'scan', preselectedBookId = null) {
    populateQrSelectors(preselectedBookId);
    switchQrTab(defaultTab);
    document.getElementById('qrSystemModal')?.classList.remove('hidden');
}

function closeQrSystemModal() {
    stopQrScanner();
    document.getElementById('qrSystemModal')?.classList.add('hidden');
}

function switchQrTab(tabName) {
    const btnScan = document.getElementById('qrTabScanBtn');
    const btnGen = document.getElementById('qrTabGenerateBtn');
    const contentScan = document.getElementById('qrTabScanContent');
    const contentGen = document.getElementById('qrTabGenerateContent');

    if (tabName === 'scan') {
        btnScan.className = 'flex-1 py-2 rounded-xl text-xs font-extrabold transition bg-white text-indigo-700 shadow-2xs';
        btnGen.className = 'flex-1 py-2 rounded-xl text-xs font-bold transition text-slate-500 hover:text-slate-700';
        contentScan.classList.remove('hidden');
        contentGen.classList.add('hidden');
    } else {
        stopQrScanner();
        btnGen.className = 'flex-1 py-2 rounded-xl text-xs font-extrabold transition bg-white text-indigo-700 shadow-2xs';
        btnScan.className = 'flex-1 py-2 rounded-xl text-xs font-bold transition text-slate-500 hover:text-slate-700';
        contentGen.classList.remove('hidden');
        contentScan.classList.add('hidden');
        updateGeneratedQrPreview();
    }
}

function populateQrSelectors(preselectedBookId = null) {
    const students = getCurrentStudents();
    const today = todayStr();

    const scanDateInput = document.getElementById('qrScanDateInput');
    if (scanDateInput) scanDateInput.value = today;

    const scanStudentSelect = document.getElementById('qrScanStudentSelect');
    if (scanStudentSelect) {
        scanStudentSelect.innerHTML = '';
        students.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.id;
            opt.textContent = s.name;
            scanStudentSelect.appendChild(opt);
        });
    }

    const quickBookSelect = document.getElementById('qrQuickBookSelect');
    const genBookSelect = document.getElementById('qrGenBookSelect');
    if (quickBookSelect && genBookSelect) {
        quickBookSelect.innerHTML = '';
        genBookSelect.innerHTML = '';
        bookCatalog.forEach(bk => {
            const opt1 = document.createElement('option');
            opt1.value = bk.id;
            opt1.textContent = bk.title;
            if (preselectedBookId === bk.id) opt1.selected = true;
            quickBookSelect.appendChild(opt1);

            const opt2 = document.createElement('option');
            opt2.value = bk.id;
            opt2.textContent = `${bk.title} (${bk.author})`;
            if (preselectedBookId === bk.id) opt2.selected = true;
            genBookSelect.appendChild(opt2);
        });
    }

    syncManualQrFromBookSelect();
}

function syncManualQrFromBookSelect() {
    const bookId = document.getElementById('qrQuickBookSelect')?.value;
    const manualInput = document.getElementById('qrManualPayloadInput');
    if (manualInput && bookId) {
        manualInput.value = `BOOK|${bookId}`;
    }
}

function updateGeneratedQrPreview() {
    const target = document.getElementById('qrCodeCanvasTarget');
    const previewText = document.getElementById('qrPayloadPreviewText');
    const infoBox = document.getElementById('qrBookInfoBox');
    if (!target || typeof QRCode === 'undefined') return;

    const bookId = document.getElementById('qrGenBookSelect')?.value;
    const book = bookCatalog.find(b => b.id === bookId);

    if (!book) {
        target.innerHTML = '<span class="text-xs text-slate-400">Kitap seçin.</span>';
        if (infoBox) infoBox.textContent = '';
        return;
    }

    if (infoBox) {
        infoBox.innerHTML = `
            <div><strong>Kitap:</strong> ${esc(book.title)}</div>
            <div><strong>Yazar:</strong> ${esc(book.author)} • <strong>Sayfa:</strong> ${esc(book.pages)}</div>
            ${book.publisher ? `<div><strong>Yayınevi:</strong> ${esc(book.publisher)}</div>` : ''}
        `;
    }

    const payload = `BOOK|${book.id}`;
    target.innerHTML = '';
    try {
        new QRCode(target, {
            text: payload,
            width: 154,
            height: 154,
            colorDark: '#0f172a',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.L
        });
    } catch (err) {
        console.error('QR render error:', err);
        target.innerHTML = '<span class="text-xs text-rose-500 font-semibold">QR kod üretilemedi.</span>';
    }

    if (previewText) previewText.textContent = `${payload} (${book.title})`;
    renderQrModalBookManageList();
}

function startQrScanner() {
    if (isQrCameraRunning) return;
    if (typeof Html5Qrcode === 'undefined') {
        showToast('QR kamera kütüphanesi yüklenemedi.', 'warning');
        return;
    }

    const readerBox = document.getElementById('qrReaderBox');
    readerBox.innerHTML = '<div id="html5QrMount" class="w-full"></div>';

    html5QrScannerInstance = new Html5Qrcode("html5QrMount");
    html5QrScannerInstance.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 180, height: 180 } },
        (decodedText) => {
            processScannedQrPayload(decodedText);
            stopQrScanner();
        },
        () => {}
    ).then(() => {
        isQrCameraRunning = true;
        document.getElementById('startQrCameraBtn')?.classList.add('hidden');
        document.getElementById('stopQrCameraBtn')?.classList.remove('hidden');
    }).catch((err) => {
        console.error('QR Camera Error:', err);
        readerBox.innerHTML = '<div class="p-4 text-center text-amber-200">Kamera açılamadı. İzinleri kontrol edin veya aşağıdan kitap QR kodunu seçin.</div>';
    });
}

function stopQrScanner() {
    if (html5QrScannerInstance && isQrCameraRunning) {
        html5QrScannerInstance.stop().then(() => {
            html5QrScannerInstance.clear();
            isQrCameraRunning = false;
            document.getElementById('startQrCameraBtn')?.classList.remove('hidden');
            document.getElementById('stopQrCameraBtn')?.classList.add('hidden');
        }).catch(() => {});
    }
}

function processScannedQrPayload(rawText) {
    if (!rawText || !rawText.trim()) {
        showToast('QR kod içeriği boş.', 'warning');
        return;
    }

    const trimmed = rawText.trim();
    let matchedBook = null;

    if (trimmed.toUpperCase().startsWith('BOOK|')) {
        const bookId = trimmed.split('|')[1]?.trim();
        matchedBook = bookCatalog.find(b => b.id === bookId);
    } else {
        matchedBook = bookCatalog.find(b => b.id === trimmed || b.title.toLocaleLowerCase('tr-TR') === trimmed.toLocaleLowerCase('tr-TR'));
    }

    if (!matchedBook) {
        showToast('Okutulan karekod katalogdaki bir kitapla eşleşmedi.', 'warning');
        return;
    }

    const studentId = document.getElementById('qrScanStudentSelect')?.value;
    const student = getCurrentStudents().find(s => s.id === studentId);
    if (!student) {
        showToast('Lütfen kitap okuyan öğrenciyi seçin.', 'warning');
        return;
    }

    const actionMode = document.getElementById('qrScanActionSelect')?.value || 'auto';
    const scanDate = document.getElementById('qrScanDateInput')?.value || todayStr();

    applyBookQrReadingAction(student, matchedBook, actionMode, scanDate);
}

function applyBookQrReadingAction(student, book, actionMode, scanDate) {
    const readings = getCurrentClassReadings();
    const existingCompleted = readings.find(r => r.studentId === student.id && r.bookId === book.id && r.status === 'Tamamlandı');
    const activeReading = readings.find(r => r.studentId === student.id && r.bookId === book.id && r.status === 'Okuyor');

    if (activeReading && actionMode === 'start') {
        showToast(`${student.name} bu kitabı zaten okuyor (başlama: ${formatDateDisplay(activeReading.startDate)}).`, 'info');
        return;
    }

    const finalizeReadingSave = (isRepeat) => {
        if (activeReading && (actionMode === 'complete' || actionMode === 'auto')) {
            activeReading.status = 'Tamamlandı';
            activeReading.endDate = scanDate;
            saveBookTrackingData();
            renderClassBookReport();
            showToast(`${student.name} "${book.title}" kitabını tamamladı olarak güncellendi.`, 'success');
            return;
        }

        const priorCount = readings.filter(r => r.studentId === student.id && r.bookId === book.id).length;
        readings.unshift({
            id: newId('rd'),
            studentId: student.id,
            bookId: book.id,
            status: actionMode === 'complete' ? 'Tamamlandı' : 'Okuyor',
            startDate: scanDate,
            endDate: actionMode === 'complete' ? scanDate : '',
            readCount: priorCount + 1
        });

        saveBookTrackingData();
        renderClassBookReport();
        showToast(
            isRepeat
                ? `${student.name} için "${book.title}" tekrar okuma kaydı açıldı.`
                : `${student.name} için "${book.title}" okumaya başlandı olarak eklendi.`,
            'success'
        );
    };

    if (!activeReading && (existingCompleted || actionMode === 'start')) {
        if (existingCompleted) {
            openConfirmModal(
                'Aynı Kitap Daha Önce Okundu',
                `${student.name} adlı öğrenci "${book.title}" kitabını daha önce okudu. Tekrar okumasına izin verip yeni okuma kaydı açmak istiyor musunuz?`,
                () => finalizeReadingSave(true)
            );
            return;
        }
    }

    finalizeReadingSave(false);
}

// =========================================================
// SESLİ KOMUT ASİSTANI FONKSİYONLARI
// =========================================================
function openVoiceCommandModal() {
    const modal = document.getElementById('voiceCommandModal');
    const input = document.getElementById('voiceCommandInput');
    const statusLabel = document.getElementById('voiceStatusLabel');
    if (input) input.value = '';
    if (statusLabel) statusLabel.textContent = 'Mikrofona dokunup komut söyleyin';
    modal?.classList.remove('hidden');
}

function closeVoiceCommandModal() {
    stopVoiceRecognition();
    document.getElementById('voiceCommandModal')?.classList.add('hidden');
}

function stopVoiceRecognition() {
    isVoiceListening = false;
    if (speechRecognitionInstance) {
        try {
            speechRecognitionInstance.stop();
        } catch (e) {}
        speechRecognitionInstance = null;
    }
    const btn = document.getElementById('voiceRecordToggleBtn');
    const icon = document.getElementById('voiceRecordIcon');
    if (btn) btn.classList.remove('mic-active-pulse', 'bg-rose-700');
    if (icon) icon.className = 'fa-solid fa-microphone';
}

function toggleVoiceRecognition() {
    const statusLabel = document.getElementById('voiceStatusLabel');
    const input = document.getElementById('voiceCommandInput');
    const btn = document.getElementById('voiceRecordToggleBtn');
    const icon = document.getElementById('voiceRecordIcon');

    if (isVoiceListening) {
        stopVoiceRecognition();
        if (statusLabel) statusLabel.textContent = 'Dinleme durduruldu';
        return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition && nativePlugin('SpeechRecognition')) {
        nativeVoiceRecognition();
        return;
    }
    if (!SpeechRecognition) {
        if (statusLabel) {
            statusLabel.textContent = 'Tarayıcı ses tanımayı desteklemiyor; komutu aşağıya yazabilirsiniz.';
        }
        showToast('Ses tanıma desteklenmiyor, metin kutusunu kullanabilirsiniz.', 'warning');
        return;
    }

    try {
        speechRecognitionInstance = new SpeechRecognition();
        speechRecognitionInstance.lang = 'tr-TR';
        speechRecognitionInstance.interimResults = false;
        speechRecognitionInstance.maxAlternatives = 1;

        speechRecognitionInstance.onstart = () => {
            isVoiceListening = true;
            if (statusLabel) statusLabel.textContent = 'Dinleniyor... Komutunuzu söyleyin';
            if (btn) btn.classList.add('mic-active-pulse', 'bg-rose-700');
            if (icon) icon.className = 'fa-solid fa-stop';
        };

        speechRecognitionInstance.onresult = (event) => {
            const transcript = event.results[0]?.[0]?.transcript || '';
            if (input) input.value = transcript;
            if (statusLabel) statusLabel.textContent = `Algılandı: "${transcript}"`;
            executeVoiceCommandText(transcript);
        };

        speechRecognitionInstance.onerror = (err) => {
            console.error('Speech recognition error:', err);
            stopVoiceRecognition();
            if (statusLabel) statusLabel.textContent = 'Ses algılanamadı, tekrar deneyin veya yazın.';
        };

        speechRecognitionInstance.onend = () => {
            stopVoiceRecognition();
        };

        speechRecognitionInstance.start();
    } catch (err) {
        console.error('Speech start failed:', err);
        stopVoiceRecognition();
        showToast('Mikrofon başlatılamadı.', 'warning');
    }
}

// Android uygulamasında (WebView'de tarayıcı ses tanıma yok) telefonun kendi ses tanıması
async function nativeVoiceRecognition() {
    const sr = nativePlugin('SpeechRecognition');
    const statusLabel = document.getElementById('voiceStatusLabel');
    const input = document.getElementById('voiceCommandInput');
    try {
        const { available } = await sr.available();
        if (!available) {
            if (statusLabel) statusLabel.textContent = 'Bu telefonda ses tanıma yok; komutu aşağıya yazabilir veya klavyedeki mikrofonu kullanabilirsiniz.';
            return;
        }
        const perm = await sr.requestPermissions();
        if (perm && perm.speechRecognition && perm.speechRecognition !== 'granted') {
            if (statusLabel) statusLabel.textContent = 'Mikrofon izni verilmedi.';
            return;
        }
        if (statusLabel) statusLabel.textContent = 'Dinleniyor...';
        const result = await sr.start({ language: 'tr-TR', maxResults: 1, prompt: 'Örn: Ali Yılmaz ödev artı', partialResults: false, popup: true });
        const transcript = (result && result.matches && result.matches[0]) || '';
        if (!transcript) {
            if (statusLabel) statusLabel.textContent = 'Ses algılanamadı, tekrar deneyin.';
            return;
        }
        if (input) input.value = transcript;
        if (statusLabel) statusLabel.textContent = `Algılandı: "${transcript}"`;
        executeVoiceCommandText(transcript);
    } catch (err) {
        console.error('Native speech error:', err);
        if (statusLabel) statusLabel.textContent = 'Ses algılanamadı, tekrar deneyin veya yazın.';
    }
}

function executeVoiceCommandText(rawCommand) {
    const commandText = (rawCommand || '').trim();
    if (!commandText) {
        showToast('Lütfen bir sesli komut söyleyin veya yazın.', 'warning');
        return;
    }

    const lowerCmd = commandText.toLocaleLowerCase('tr-TR');
    const students = getCurrentStudents();

    // Önce tam ad, bulunamazsa tek eşleşen ilk ad (aynı adlı iki öğrenci varsa uyarır)
    const lc = v => v.toLocaleLowerCase('tr-TR');
    let candidates = students.filter(st => lowerCmd.includes(lc(st.name)));
    if (candidates.length === 0) {
        candidates = students.filter(st => {
            const firstName = lc(st.name.split(/\s+/)[0] || '');
            return firstName.length > 1 && new RegExp(`(^|\\s)${firstName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`).test(lowerCmd);
        });
    }
    if (candidates.length > 1) {
        candidates.sort((a, b) => b.name.length - a.name.length);
        if (!lowerCmd.includes(lc(candidates[0].name))) {
            showToast(`Birden fazla öğrenci eşleşti (${candidates.map(c => c.name).join(', ')}). Tam adı söyleyin.`, 'warning');
            return;
        }
    }
    const matchedStudent = candidates[0];

    if (!matchedStudent) {
        showToast('Komutta aktif sınıftan bir öğrenci adı bulunamadı.', 'warning');
        return;
    }

    const matchedCrit = state.criteria.find(c => lowerCmd.includes(c.name.toLocaleLowerCase('tr-TR'))) || state.criteria[0];
    if (!matchedCrit) {
        showToast('Değerlendirme ölçütü bulunamadı.', 'warning');
        return;
    }

    let chosenSymbolObj = state.symbols[0] || { symbol: '+', color: 'emerald' };
    if (lowerCmd.includes('yarım')) {
        chosenSymbolObj = state.symbols.find(s => s.symbol === '±') || { symbol: '±', color: 'amber' };
    } else if (lowerCmd.includes('gelmedi')) {
        chosenSymbolObj = state.symbols.find(s => s.symbol === 'G') || { symbol: 'G', color: 'rose' };
    } else if (lowerCmd.includes('yok') || lowerCmd.includes('eksi') || lowerCmd.includes('eksik')) {
        chosenSymbolObj = state.symbols.find(s => s.symbol === '-' || s.symbol === 'YOK') || { symbol: '-', color: 'rose' };
    } else if (lowerCmd.includes('artı') || lowerCmd.includes('var') || lowerCmd.includes('tam')) {
        chosenSymbolObj = state.symbols.find(s => s.symbol === '+' || s.symbol === 'VAR') || { symbol: '+', color: 'emerald' };
    }

    const dates = getCurrentDates();
    const targetDate = document.getElementById('newDateInput')?.value || dates[dates.length - 1] || todayStr();
    if (!dates.includes(targetDate)) {
        dates.push(targetDate);
        dates.sort();
    }

    const evaluations = getCurrentEvaluations();
    if (!evaluations[matchedStudent.id]) evaluations[matchedStudent.id] = {};
    evaluations[matchedStudent.id][`${targetDate}_${matchedCrit.id}`] = {
        symbol: chosenSymbolObj.symbol,
        color: chosenSymbolObj.color
    };

    saveAppState();
    if (state.activeModule === 'sinif') {
        renderDailyTable();
    }
    showToast(`${matchedStudent.name} • ${matchedCrit.name}: "${chosenSymbolObj.symbol}" kaydedildi.`, 'success');
}

function createEmptyClassData() {
    return { students: [], dates: [todayStr()], evaluations: {}, homeworkNotes: {} };
}

// Eksik/bozuk alanları tamamlar. Hiçbir koşulda mevcut veriyi örnek veriyle EZMEZ.
function normalizeState(raw) {
    const base = {
        teacherName: '',
        academicYear: '2026/2027',
        lessonName: 'TÜRKÇE DERSİ',
        activeModule: 'yonetim',
        currentClass: '',
        classList: [],
        criteria: [],
        symbols: [],
        speakingCriteria: [],
        speakingCriteriaFontSize: '10px',
        participationCriteria: [],
        classData: {},
        speakingExams: {},
        speakingActiveExamKey: '1_1',
        participationExams: {},
        participationActiveTermKey: '1_1'
    };
    const s = { ...base, ...(raw && typeof raw === 'object' ? raw : {}) };
    delete s.takipleBooks;
    delete s.takipleBackup;

    const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
    if (!Array.isArray(s.criteria) || s.criteria.length === 0) s.criteria = DEFAULT_CRITERIA.map(c => ({ ...c }));
    if (!Array.isArray(s.symbols) || s.symbols.length === 0) s.symbols = DEFAULT_SYMBOLS.map(c => ({ ...c }));
    if (!Array.isArray(s.speakingCriteria) || s.speakingCriteria.length === 0) s.speakingCriteria = DEFAULT_SPEAKING_CRITERIA.map(c => ({ ...c }));
    if (!Array.isArray(s.participationCriteria) || s.participationCriteria.length === 0) s.participationCriteria = DEFAULT_PARTICIPATION_CRITERIA.map(c => ({ ...c }));
    if (!isObj(s.classData)) s.classData = {};
    if (!isObj(s.speakingExams)) s.speakingExams = {};
    if (!isObj(s.participationExams)) s.participationExams = {};
    if (!EXAM_TITLES[s.speakingActiveExamKey]) s.speakingActiveExamKey = '1_1';
    if (!PARTICIPATION_TERM_TITLES[s.participationActiveTermKey]) s.participationActiveTermKey = '1_1';
    if (!s.speakingCriteriaFontSize) s.speakingCriteriaFontSize = '10px';

    // Sınıf listesi ile sınıf verisini eşitle
    s.classList = Array.isArray(s.classList) ? s.classList.filter(c => typeof c === 'string' && c.trim()) : [];
    Object.keys(s.classData).forEach(cls => { if (!s.classList.includes(cls)) s.classList.push(cls); });
    if (s.classList.length === 0) s.classList = ['8-E'];
    s.classList = Array.from(new Set(s.classList));
    s.classList.forEach(cls => {
        const cd = isObj(s.classData[cls]) ? s.classData[cls] : createEmptyClassData();
        if (!Array.isArray(cd.students)) cd.students = [];
        if (!Array.isArray(cd.dates)) cd.dates = [];
        if (!isObj(cd.evaluations)) cd.evaluations = {};
        if (!isObj(cd.homeworkNotes)) cd.homeworkNotes = {};
        s.classData[cls] = cd;
    });
    if (!s.classList.includes(s.currentClass)) s.currentClass = s.classList[0];
    return s;
}

function loadAppState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
        initDefaults();
        return;
    }
    try {
        state = normalizeState(JSON.parse(saved));
    } catch (e) {
        console.error('State parse error:', e);
        // Bozuk veriyi silmeden kenara al, sonra temiz başla
        safeSetItem(STORAGE_KEY + '_bozuk_' + Date.now(), saved);
        showToast('Kayıtlı veri okunamadı; yedekten geri yükleyebilirsiniz.', 'warning');
        initDefaults();
    }
}

function initDefaults() {
    const today = todayStr();
    state = normalizeState({
        teacherName: 'Ahmet Yılmaz',
        academicYear: '2026/2027',
        lessonName: 'TÜRKÇE DERSİ',
        currentClass: '8-E',
        classList: ['8-E', '5-A', '6-B'],
        classData: {
            '8-E': {
                students: [
                    { id: 'std_8e_1', name: 'Ali Yılmaz' },
                    { id: 'std_8e_2', name: 'Ayşe Kaya' },
                    { id: 'std_8e_3', name: 'Burak Demir' },
                    { id: 'std_8e_4', name: 'Ceren Öztürk' },
                    { id: 'std_8e_5', name: 'Deniz Şahin' }
                ],
                dates: [today],
                evaluations: {},
                homeworkNotes: {}
            },
            '5-A': {
                students: [{ id: 'std_5a_1', name: 'Can Kaplan' }, { id: 'std_5a_2', name: 'Elif Yıldız' }],
                dates: [today],
                evaluations: {},
                homeworkNotes: {}
            },
            '6-B': {
                students: [{ id: 'std_6b_1', name: 'Mehmet Eren' }],
                dates: [today],
                evaluations: {},
                homeworkNotes: {}
            }
        },
        speakingExams: {
            '8-E_1_1': {
                examDate: today,
                topics: ['Atatürk ve Cumhuriyet', 'Kitap Okumanın Önemi', 'Doğal Afetler ve Önlemler', 'Dürüstlük ve Etik'],
                scores: {
                    'std_8e_1': { topic: 'Atatürk ve Cumhuriyet', sc_1: 10, sc_2: 9, sc_3: 10, sc_4: 10, sc_5: 9, sc_6: 9, sc_7: 8, sc_8: 10, sc_9: 9, sc_10: 10 },
                    'std_8e_2': { topic: 'Kitap Okumanın Önemi', sc_1: 9, sc_2: 9, sc_3: 8, sc_4: 9, sc_5: 10, sc_6: 8, sc_7: 9, sc_8: 9, sc_9: 10, sc_10: 9 }
                }
            }
        },
        participationExams: {
            '8-E_1_1': {
                startDate: today,
                endDate: today,
                scores: {
                    'std_8e_1': { pc_1: 10, pc_2: 10, pc_3: 9, pc_4: 10, pc_5: 10, pc_6: 9, pc_7: 10, pc_8: 10, pc_9: 9, pc_10: 10 },
                    'std_8e_2': { pc_1: 9, pc_2: 9, pc_3: 10, pc_4: 9, pc_5: 10, pc_6: 10, pc_7: 9, pc_8: 9, pc_9: 10, pc_10: 9 }
                }
            }
        }
    });
    saveAppState();
}

function saveAppState() {
    safeSetItem(STORAGE_KEY, JSON.stringify(state));
}

// ---------- Yedekleme ----------
// Yedek, eski sürümle de uyumludur: kök nesne yine "state"; kitaplar ek alanda.
function buildBackupObject() {
    return {
        ...state,
        takipleBooks: { catalog: bookCatalog, readingsByClass: bookReadingsByClass },
        takipleBackup: { format: 2, app: 'Takiple', version: APP_VERSION, exportedAt: new Date().toISOString() }
    };
}

function exportBackupData() {
    const json = JSON.stringify(buildBackupObject(), null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    offerFile(blob, `takiple_yedek_${fileStamp()}.json`, 'backup');
}

function saveSnapshot(reason) {
    const snap = { reason, at: Date.now(), data: buildBackupObject() };
    try {
        localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(snap));
    } catch (e) {
        console.warn('Snapshot could not be saved:', e);
    }
}

function readSnapshot() {
    try {
        return JSON.parse(localStorage.getItem(SNAPSHOT_KEY) || 'null');
    } catch (e) {
        return null;
    }
}

function applyBackupObject(obj) {
    state = normalizeState(obj);
    if (obj.takipleBooks && typeof obj.takipleBooks === 'object') {
        bookCatalog = Array.isArray(obj.takipleBooks.catalog) ? obj.takipleBooks.catalog : [];
        const rb = obj.takipleBooks.readingsByClass;
        bookReadingsByClass = rb && typeof rb === 'object' && !Array.isArray(rb) ? rb : {};
    }
    state.activeModule = 'yonetim';
    saveAppState();
    saveBookTrackingData();
    renderClassSelectOptions();
    switchModule('yonetim');
}

function importBackupData(event) {
    const input = event.target;
    const file = input.files && input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        input.value = '';
        let imported;
        try {
            imported = JSON.parse(e.target.result);
        } catch (err) {
            console.error(err);
            showToast('Dosya okunamadı. Takiple yedek dosyası (.json) seçin.', 'warning');
            return;
        }
        if (!imported || typeof imported !== 'object' || !imported.classData) {
            showToast('Bu dosya geçerli bir Takiple yedeği değil.', 'warning');
            return;
        }

        const classCount = Object.keys(imported.classData || {}).length;
        const studentCount = Object.values(imported.classData || {}).reduce((acc, c) => acc + ((c && c.students) ? c.students.length : 0), 0);
        const hasBooks = !!imported.takipleBooks;
        const when = imported.takipleBackup?.exportedAt ? new Date(imported.takipleBackup.exportedAt).toLocaleString('tr-TR') : 'eski sürüm yedeği';
        const msg = `Yedek: ${when}\n${classCount} sınıf, ${studentCount} öğrenci${hasBooks ? `, ${(imported.takipleBooks.catalog || []).length} kitap` : ''}.\n\nMevcut verilerin yerine bu yedek yüklenecek. (Şu anki veriler "önceki hâle dön" için saklanır.)` +
            (hasBooks ? '' : '\n\nNot: Bu eski yedekte kitap kayıtları yok; cihazdaki kitap kayıtları korunacak.');

        openConfirmModal('Yedeği Geri Yükle', msg, () => {
            saveSnapshot('Yedek yüklemeden önce');
            applyBackupObject(imported);
            showToast('Veriler başarıyla geri yüklendi!', 'success');
        }, { actionLabel: 'Yükle', tone: 'primary' });
    };
    reader.onerror = () => showToast('Dosya okunamadı.', 'warning');
    reader.readAsText(file);
}

function promptRestoreSnapshot() {
    const snap = readSnapshot();
    if (!snap || !snap.data) return showToast('Geri dönülecek kayıt yok.', 'info');
    const when = new Date(snap.at).toLocaleString('tr-TR');
    openConfirmModal('Önceki Hâle Dön', `${snap.reason || 'Son işlem'} (${when}) alınan kayda dönülecek. Şu anki veriler bunun yerine saklanır.`, () => {
        const current = buildBackupObject();
        applyBackupObject(snap.data);
        safeSetItem(SNAPSHOT_KEY, JSON.stringify({ reason: 'Geri dönmeden önce', at: Date.now(), data: current }));
        renderBackupStatus();
        showToast('Önceki verilere dönüldü.', 'success');
    }, { actionLabel: 'Geri Dön', tone: 'primary' });
}

function renderBackupStatus() {
    const card = document.getElementById('backupStatusCard');
    if (!card) return;
    const meta = readMeta();
    const icon = document.getElementById('backupStatusIcon');
    const title = document.getElementById('backupStatusTitle');
    const text = document.getElementById('backupStatusText');

    let tone, titleText, bodyText;
    if (!meta.lastBackupAt) {
        tone = 'amber';
        titleText = 'Henüz yedek alınmadı';
        bodyText = IS_NATIVE
            ? 'Telefon değişirse ya da uygulama silinirse kayıtlar kaybolur.'
            : 'Telefon değişirse ya da tarayıcı verisi silinirse kayıtlar kaybolur.';
    } else {
        const days = Math.floor((Date.now() - meta.lastBackupAt) / 86400000);
        const when = days === 0 ? 'bugün' : days === 1 ? 'dün' : `${days} gün önce`;
        tone = days >= 7 ? 'amber' : 'emerald';
        titleText = days >= 7 ? `Son yedek ${when} alındı` : `Yedek güncel (${when})`;
        bodyText = days >= 7 ? 'Haftalık yedek almanız önerilir.' : new Date(meta.lastBackupAt).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' });
    }
    const tones = {
        amber: { card: 'bg-amber-50 border-amber-200 text-amber-900', icon: 'bg-amber-100 text-amber-600', i: 'fa-triangle-exclamation' },
        emerald: { card: 'bg-emerald-50 border-emerald-200 text-emerald-900', icon: 'bg-emerald-100 text-emerald-600', i: 'fa-shield-halved' }
    }[tone];
    card.className = `rounded-2xl border px-4 py-3 flex items-center gap-3 ${tones.card}`;
    icon.className = `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tones.icon}`;
    icon.innerHTML = `<i class="fa-solid ${tones.i}"></i>`;
    title.textContent = titleText;
    text.textContent = bodyText;

    const snap = readSnapshot();
    const restoreBtn = document.getElementById('restoreSnapshotBtn');
    if (restoreBtn) {
        restoreBtn.classList.toggle('hidden', !snap);
        if (snap) {
            document.getElementById('restoreSnapshotLabel').textContent = `${snap.reason || 'Son işlem'} hâline dön (${new Date(snap.at).toLocaleDateString('tr-TR')})`;
        }
    }

    const info = document.getElementById('storageInfoText');
    if (info) {
        const bytes = (localStorage.getItem(STORAGE_KEY) || '').length + (localStorage.getItem(BOOK_READINGS_KEY) || '').length + (localStorage.getItem(BOOK_CATALOG_KEY) || '').length;
        info.textContent = `Veri boyutu: ${(bytes / 1024).toFixed(0)} KB`;
    }
}

function setupFlyingTooltip() {
    const tooltip = document.getElementById('flyingStudentTooltip');
    const tooltipText = document.getElementById('flyingStudentNameText');
    // Yalnızca fareli cihazlarda (telefonda dokununca ekranda takılı kalıyordu)
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.addEventListener('mousemove', (e) => {
        const target = e.target.closest('[data-student-name]');
        if (target && tooltip && tooltipText) {
            const studentName = target.getAttribute('data-student-name');
            if (studentName) {
                tooltipText.textContent = studentName;
                tooltip.style.left = `${e.clientX}px`;
                tooltip.style.top = `${e.clientY - 8}px`;
                tooltip.classList.remove('opacity-0', 'scale-95');
                tooltip.classList.add('opacity-100', 'scale-100');
                return;
            }
        }
        if (tooltip) {
            tooltip.classList.remove('opacity-100', 'scale-100');
            tooltip.classList.add('opacity-0', 'scale-95');
        }
    });
}

let toastTimer = null;
function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');
    const toastIcon = document.getElementById('toastIcon');
    if (!toast || !toastText) return;

    toastText.textContent = msg;
    const icons = {
        success: 'fa-solid fa-circle-check text-emerald-400 text-sm shrink-0',
        warning: 'fa-solid fa-triangle-exclamation text-amber-400 text-sm shrink-0',
        info: 'fa-solid fa-circle-info text-sky-400 text-sm shrink-0'
    };
    toastIcon.className = icons[type] || icons.info;

    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), type === 'warning' ? 3800 : 2600);
}

function openConfirmModal(title, message, actionFn, opts = {}) {
    document.getElementById('confirmModalTitle').textContent = title;
    const msgEl = document.getElementById('confirmModalMessage');
    msgEl.textContent = message;
    msgEl.style.whiteSpace = 'pre-line';
    const actionBtn = document.getElementById('confirmModalActionBtn');
    actionBtn.textContent = opts.actionLabel || 'Onayla';
    actionBtn.className = opts.tone === 'primary'
        ? 'px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-2xl transition'
        : 'px-4 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-2xl transition';
    pendingConfirmAction = actionFn;
    document.getElementById('confirmModal')?.classList.remove('hidden');
}

function closeConfirmModal() {
    document.getElementById('confirmModal')?.classList.add('hidden');
    pendingConfirmAction = null;
}

document.getElementById('confirmModalActionBtn').onclick = () => {
    const action = pendingConfirmAction;
    closeConfirmModal();
    if (action) action();
};
document.getElementById('confirmModalCancelBtn').onclick = closeConfirmModal;

// Basit metin girişi penceresi (yeniden adlandırma vb.)
let pendingPromptAction = null;
function openPromptModal(title, message, initialValue, actionFn, opts = {}) {
    document.getElementById('promptModalTitle').textContent = title;
    document.getElementById('promptModalMessage').textContent = message || '';
    const input = document.getElementById('promptModalInput');
    input.value = initialValue || '';
    input.style.textTransform = opts.uppercase ? 'uppercase' : '';
    pendingPromptAction = actionFn;
    document.getElementById('promptModal')?.classList.remove('hidden');
    setTimeout(() => { input.focus(); input.select(); }, 60);
}

function closePromptModal() {
    document.getElementById('promptModal')?.classList.add('hidden');
    pendingPromptAction = null;
}

function submitPromptModal() {
    const value = document.getElementById('promptModalInput').value.trim();
    const action = pendingPromptAction;
    if (!value) return showToast('Boş bırakılamaz.', 'warning');
    if (action && action(value) === false) return;
    closePromptModal();
}

const MODULE_VIEWS = {
    yonetim: 'viewYonetim',
    sinif: 'moduleSinifWrapper',
    konusma: 'moduleKonusmaWrapper',
    katilim: 'moduleKatilimWrapper',
    kitap: 'moduleKitapWrapper',
    raporlar: 'moduleRaporlarWrapper'
};

const MODULE_TITLES = {
    yonetim: '𝒯𝓪𝓀𝒾𝓅𝓁ℯ ✍️',
    sinif: 'Sınıf Değerlendirme',
    konusma: 'Konuşma Sınavı',
    katilim: 'Ders Katılımı',
    kitap: 'Kitap Okuma',
    raporlar: 'Raporlar & Analiz'
};

function switchModule(moduleName) {
    const normalizedModule = MODULE_VIEWS[moduleName] ? moduleName : 'yonetim';
    if (state.activeModule === 'konusma' || normalizedModule !== state.activeModule) closeSymbolMenuSilently();
    state.activeModule = normalizedModule;

    Object.entries(MODULE_VIEWS).forEach(([key, viewId]) => {
        document.getElementById(viewId)?.classList.toggle('hidden', key !== normalizedModule);
    });
    document.querySelectorAll('.bottom-nav .nav-btn').forEach(btn => {
        const active = btn.getAttribute('data-module') === normalizedModule;
        btn.classList.toggle('is-active', active);
        if (active) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
    });

    const topTitle = document.getElementById('topBarTitle');
    if (topTitle) topTitle.textContent = MODULE_TITLES[normalizedModule];

    saveAppState();
    renderAll();
}

function closeSymbolMenuSilently() {
    const menu = document.getElementById('symbolMenu');
    if (menu && !menu.classList.contains('hidden')) closeSymbolMenu();
}

function formatDateDisplay(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return `${parts[2]}.${parts[1]}.${parts[0]}`;
    }
    return dateStr;
}

// Olumlu sayılan girişler: +, ✓, VAR ve yeşil/mavi renkli özel semboller
function isPositiveEval(ev) {
    if (!ev) return false;
    if (['+', '✓', 'VAR'].includes(ev.symbol)) return true;
    return ev.color === 'emerald' || ev.color === 'blue';
}

function speakingMaxTotal() {
    return state.speakingCriteria.reduce((acc, c) => acc + (parseFloat(c.max) || 0), 0) || 100;
}

function participationMaxTotal() {
    return state.participationCriteria.reduce((acc, c) => acc + (parseFloat(c.max) || 0), 0);
}

// Konuşma toplamını 25 puan üzerinden nota çevirir (ölçüt toplamı 100 değilse de doğru hesaplar)
function toPercent25(total, maxTotal) {
    if (!maxTotal) return '0.00';
    return ((total / maxTotal) * 25).toFixed(2);
}

function getCurrentStudents() {
    return state.classData[state.currentClass]?.students || [];
}

function getCurrentDates() {
    return state.classData[state.currentClass]?.dates || [];
}

function getCurrentEvaluations() {
    return state.classData[state.currentClass]?.evaluations || {};
}

function getCurrentHomeworkNotes() {
    if (!state.classData[state.currentClass]) return {};
    if (!state.classData[state.currentClass].homeworkNotes) {
        state.classData[state.currentClass].homeworkNotes = {};
    }
    return state.classData[state.currentClass].homeworkNotes;
}

function getSpeakingExamData() {
    const key = `${state.currentClass}_${state.speakingActiveExamKey}`;
    if (!state.speakingExams[key]) {
        state.speakingExams[key] = {
            examDate: todayStr(),
            topics: [],
            scores: {}
        };
    }
    return state.speakingExams[key];
}

function getParticipationExamData() {
    const key = `${state.currentClass}_${state.participationActiveTermKey}`;
    if (!state.participationExams[key]) {
        state.participationExams[key] = {
            startDate: '',
            endDate: '',
            scores: {}
        };
    }
    return state.participationExams[key];
}

function renderDashboardAndTopBar() {
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('topBarSubtitle', `${state.currentClass} • ${state.lessonName || ''}`);
    setText('dashYearBadge', `${state.academicYear} Eğitim Yılı`);
    setText('dashTeacherName', state.teacherName || 'Öğretmen Adı');
    setText('dashLessonName', state.lessonName || 'DERS ADI');
    setText('dashActiveClassStat', state.currentClass);

    const students = getCurrentStudents();
    setText('dashStudentCountStat', students.length);
    setText('dashTotalClassesStat', state.classList.length);

    if (state.activeModule !== 'yonetim') return;

    // Modül kartlarındaki kısa özetler
    const dates = getCurrentDates();
    const evaluations = getCurrentEvaluations();
    const evalCount = Object.values(evaluations).reduce((acc, e) => acc + Object.keys(e || {}).length, 0);
    setText('dashStatSinif', `${dates.length} tarih • ${evalCount} giriş`);

    const countScored = (exams, criteria) => {
        const data = exams || { scores: {} };
        return students.filter(s => criteria.some(c => data.scores?.[s.id]?.[c.id] !== undefined)).length;
    };
    const sp = state.speakingExams[`${state.currentClass}_${state.speakingActiveExamKey}`];
    setText('dashStatKonusma', `${countScored(sp, state.speakingCriteria)}/${students.length} puanlandı`);
    const pa = state.participationExams[`${state.currentClass}_${state.participationActiveTermKey}`];
    setText('dashStatKatilim', `${countScored(pa, state.participationCriteria)}/${students.length} puanlandı`);

    const readings = bookReadingsByClass[state.currentClass] || [];
    setText('dashStatKitap', `${readings.filter(r => r.status === 'Okuyor').length} okuyor • ${readings.filter(r => r.status === 'Tamamlandı').length} bitti`);
    setText('dashStatRapor', 'Özet ve Excel çıktıları');

    renderBackupStatus();
}

function renderClassSelectOptions() {
    const select = document.getElementById('classSelect');
    if (!select) return;
    select.innerHTML = '';
    state.classList.forEach(cls => {
        const opt = document.createElement('option');
        opt.value = cls;
        opt.textContent = cls;
        if (cls === state.currentClass) opt.selected = true;
        select.appendChild(opt);
    });
}

function changeClass() {
    const select = document.getElementById('classSelect');
    if (!select) return;
    state.currentClass = select.value;
    saveAppState();
    showToast(`${state.currentClass} sınıfı seçildi.`, 'info');
    renderAll();
}

function renderAll() {
    renderDashboardAndTopBar();
    if (state.activeModule === 'sinif') {
        renderDailyTable();
        renderCriteriaModalList();
        renderSymbolsModalList();
    } else if (state.activeModule === 'konusma') {
        renderSpeakingExamView();
    } else if (state.activeModule === 'katilim') {
        renderParticipationView();
    } else if (state.activeModule === 'kitap') {
        renderClassBookReport();
    } else if (state.activeModule === 'raporlar') {
        renderReportsView();
        renderClassBookReport();
    }
    renderStudentsModalList();
}

// HOMEWORK NOTE FUNCTIONS
function openHomeworkNoteModal(dateStr) {
    activeHomeworkNoteDate = dateStr;
    const currentNotes = getCurrentHomeworkNotes();
    document.getElementById('homeworkNoteDateTitle').textContent = `${formatDateDisplay(dateStr)} • Ödev Notu`;
    document.getElementById('inputHomeworkNote').value = currentNotes[dateStr] || '';
    document.getElementById('homeworkNoteModal')?.classList.remove('hidden');
}

function closeHomeworkNoteModal() {
    document.getElementById('homeworkNoteModal')?.classList.add('hidden');
    activeHomeworkNoteDate = null;
}

function saveHomeworkNote() {
    if (!activeHomeworkNoteDate) return;
    const noteText = document.getElementById('inputHomeworkNote')?.value.trim() || '';
    const currentNotes = getCurrentHomeworkNotes();

    if (noteText) {
        currentNotes[activeHomeworkNoteDate] = noteText;
        showToast('Ödev notu kaydedildi.', 'success');
    } else {
        delete currentNotes[activeHomeworkNoteDate];
    }

    saveAppState();
    renderAll();
    closeHomeworkNoteModal();
}

function deleteHomeworkNote() {
    if (!activeHomeworkNoteDate) return;
    delete getCurrentHomeworkNotes()[activeHomeworkNoteDate];
    saveAppState();
    renderAll();
    closeHomeworkNoteModal();
    showToast('Ödev notu silindi.', 'info');
}

// MODULE 1: DAILY EVALUATION TABLE
function renderDailyTable() {
    const thead = document.getElementById('dailyTableHead');
    const tableBody = document.getElementById('studentTableBody');
    if (!thead || !tableBody) return;

    const dates = getCurrentDates();
    const students = getCurrentStudents();
    const evaluations = getCurrentEvaluations();
    const homeworkNotes = getCurrentHomeworkNotes();
    const critCount = state.criteria.length;

    if (dates.length === 0) {
        thead.innerHTML = '';
        tableBody.innerHTML = `
            <tr><td class="py-14 px-6 text-center bg-app">
                <div class="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mx-auto mb-2"><i class="fa-solid fa-calendar-plus"></i></div>
                <div class="text-xs font-bold text-slate-600">Henüz tarih eklenmedi</div>
                <div class="text-[11px] text-slate-400">Yukarıdan tarih seçip “Tarih Ekle”ye dokunun.</div>
            </td></tr>`;
        return;
    }

    // 1. satır: # | Öğrenci | her tarih için (ölçüt sayısı kadar genişlikte) başlık
    let head1 = `
        <tr class="dt-head-1">
            <th rowspan="2" class="dt-sticky-no bg-slate-100 text-center px-1 border-r border-slate-200 text-slate-500 font-extrabold text-xs">#</th>
            <th rowspan="2" class="dt-sticky-name bg-slate-100 py-2 px-2.5 border-r border-slate-200 text-slate-700 font-extrabold text-xs align-bottom">Öğrenci</th>`;
    dates.forEach(dateStr => {
        const dateNote = homeworkNotes[dateStr] || '';
        const noteBtn = dateNote
            ? `<button onclick="openHomeworkNoteModal('${jsq(dateStr)}')" class="w-full bg-amber-100/80 hover:bg-amber-100 text-amber-800 rounded-lg px-2 py-0.5 text-[10px] font-bold text-left flex items-center gap-1 transition" title="${esc(dateNote)}">
                    <i class="fa-solid fa-note-sticky text-amber-500 shrink-0"></i><span class="truncate">${esc(dateNote)}</span>
               </button>`
            : `<button onclick="openHomeworkNoteModal('${jsq(dateStr)}')" class="w-full bg-white/80 hover:bg-white text-slate-400 hover:text-teal-700 rounded-lg px-2 py-0.5 text-[10px] font-semibold flex items-center justify-center gap-1 transition">
                    <i class="fa-solid fa-plus text-[9px]"></i><span>Not</span>
               </button>`;
        head1 += `
            <th colspan="${critCount}" class="bg-slate-100 px-1.5 py-1.5 date-border-header font-normal" style="max-width:${critCount * 66}px">
                <div class="flex items-center justify-between gap-1 mb-1">
                    <span class="font-extrabold text-xs text-slate-700 mx-auto whitespace-nowrap">${formatDateDisplay(dateStr)} <span class="text-[10px] font-semibold text-slate-400">${dayName(dateStr)}</span></span>
                    <button onclick="removeDateColumn('${jsq(dateStr)}')" class="text-slate-400 hover:text-rose-500 w-5 h-5 rounded transition shrink-0" title="Tarihi Sil" aria-label="Tarihi sil">
                        <i class="fa-solid fa-xmark text-[11px]"></i>
                    </button>
                </div>
                ${noteBtn}
            </th>`;
    });
    head1 += `</tr>`;

    // 2. satır: ölçüt başlıkları (dokununca o sütuna toplu giriş)
    let head2 = `<tr class="dt-head-2">`;
    dates.forEach(dateStr => {
        state.criteria.forEach((crit, critIdx) => {
            const isLastCrit = critIdx === critCount - 1;
            const theme = COLOR_MAP[crit.color] || COLOR_MAP.cyan;
            head2 += `
                <th onclick="openBatchColumnMenuById('${jsq(dateStr)}', '${jsq(crit.id)}')" title="Tüm sınıfa toplu giriş"
                    class="text-center py-1.5 px-1 ${isLastCrit ? 'date-border-sub-header' : 'border-r border-slate-100'} ${theme.headerBg} min-w-[60px] font-bold text-[11px] ${theme.headerText} cursor-pointer hover:brightness-95 transition select-none">
                    <div class="flex items-center justify-center gap-1">
                        <span class="w-1.5 h-1.5 rounded-full ${theme.dot} shrink-0"></span>
                        <span class="truncate max-w-[70px]">${esc(crit.name)}</span>
                        <i class="fa-solid fa-bolt text-[8px] opacity-50"></i>
                    </div>
                </th>`;
        });
    });
    head2 += `</tr>`;
    thead.innerHTML = head1 + head2;

    // 2. satırın yapışma yüksekliği = 1. satırın gerçek yüksekliği
    const row1 = thead.querySelector('.dt-head-1');
    const row1Height = row1 ? row1.getBoundingClientRect().height : 58;
    thead.querySelectorAll('.dt-head-2 th').forEach(th => { th.style.top = `${row1Height}px`; });

    if (students.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="${2 + dates.length * critCount}" class="py-10 text-center text-slate-400 text-xs font-medium bg-white">
                    Bu sınıfta öğrenci yok. <button onclick="openStudentModal()" class="text-teal-700 font-bold underline">Öğrenci ekleyin</button>.
                </td>
            </tr>`;
        return;
    }

    let bodyHtml = '';
    students.forEach((student, index) => {
        const stdEvals = evaluations[student.id] || {};
        bodyHtml += `<tr class="hover:bg-slate-50/80 transition-colors">
            <td class="dt-sticky-no text-center py-2.5 px-1 border-r border-slate-100 text-slate-400 font-bold text-xs bg-slate-50">${index + 1}</td>
            <td class="dt-sticky-name py-2.5 px-2.5 border-r border-slate-100 font-bold text-slate-700 text-xs truncate bg-white">${esc(student.name)}</td>`;
        dates.forEach(dateStr => {
            state.criteria.forEach((crit, critIdx) => {
                const isLastCrit = critIdx === critCount - 1;
                const evalData = stdEvals[`${dateStr}_${crit.id}`] || null;
                const cell = evalData
                    ? `<span class="inline-flex items-center justify-center min-w-[30px] h-7 px-1.5 text-xs font-extrabold rounded-lg border ${BADGE_COLOR_MAP[evalData.color] || BADGE_COLOR_MAP.indigo}">${esc(evalData.symbol)}</span>`
                    : `<span class="inline-block w-7 h-7 rounded-lg bg-slate-50 text-slate-300 leading-7 text-[10px]">•</span>`;
                bodyHtml += `<td data-student-name="${esc(student.name)}" data-cell="${esc(student.id)}|${esc(dateStr)}|${esc(crit.id)}"
                    class="text-center py-1.5 px-1 ${isLastCrit ? 'date-border-cell' : 'border-r border-slate-100'} cursor-pointer cell-hover select-none">${cell}</td>`;
            });
        });
        bodyHtml += `</tr>`;
    });
    tableBody.innerHTML = bodyHtml;

    // Tek bir dinleyici: hücreye dokununca sembol menüsü
    if (!tableBody.dataset.bound) {
        tableBody.dataset.bound = '1';
        tableBody.addEventListener('click', (e) => {
            const td = e.target.closest('td[data-cell]');
            if (!td) return;
            const [studentId, dateStr, critId] = td.getAttribute('data-cell').split('|');
            const student = getCurrentStudents().find(s => s.id === studentId);
            const crit = state.criteria.find(c => c.id === critId);
            if (student && crit) openSymbolMenu(student.id, student.name, dateStr, crit, td);
        });
    }
}

function dayName(dateStr) {
    const parts = (dateStr || '').split('-').map(Number);
    if (parts.length !== 3) return '';
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'][d.getDay()] || '';
}

function openBatchColumnMenuById(dateStr, critId) {
    const crit = state.criteria.find(c => c.id === critId);
    if (crit) openBatchColumnMenu(dateStr, crit);
}

function openBatchColumnMenu(dateStr, crit) {
    activeBatchColumnData = { dateStr, crit };
    document.getElementById('activeBatchInfo').innerHTML = `${formatDateDisplay(dateStr)} • <span class="font-extrabold">${esc(crit.name)}</span> sütunu`;

    const grid = document.getElementById('batchSymbolGrid');
    grid.innerHTML = '';

    state.symbols.forEach(sym => {
        const btn = document.createElement('button');
        const badgeClass = BADGE_COLOR_MAP[sym.color] || BADGE_COLOR_MAP.slate;
        btn.className = `app-btn-press p-2.5 rounded-2xl border font-bold text-xs flex flex-col items-center justify-center gap-1 transition ${badgeClass}`;
        btn.innerHTML = `
            <span class="text-sm font-extrabold">${esc(sym.symbol)}</span>
            <span class="text-[9px] opacity-80 truncate max-w-full">${esc(sym.label)}</span>
        `;
        btn.onclick = () => applyBatchSymbolToColumn(sym);
        grid.appendChild(btn);
    });

    document.getElementById('batchColumnMenu')?.classList.remove('hidden');
}

function closeBatchColumnMenu() {
    document.getElementById('batchColumnMenu')?.classList.add('hidden');
    activeBatchColumnData = null;
}

function applyBatchSymbolToColumn(symObj) {
    if (!activeBatchColumnData) return;
    const { dateStr, crit } = activeBatchColumnData;
    const students = getCurrentStudents();
    const evaluations = getCurrentEvaluations();

    students.forEach(student => {
        if (!evaluations[student.id]) evaluations[student.id] = {};
        evaluations[student.id][`${dateStr}_${crit.id}`] = { symbol: symObj.symbol, color: symObj.color };
    });

    saveAppState();
    renderDailyTable();
    closeBatchColumnMenu();
    showToast(`${crit.name} sütunundaki tüm öğrencilere "${symObj.symbol}" uygulandı.`, 'success');
}

// MODULE 2: SPEAKING EXAM TABLE (Konu sütunu serbest bırakıldı)
function changeSpeakingExam(examKey) {
    state.speakingActiveExamKey = examKey;
    saveAppState();
    renderSpeakingExamView();
}

function updateSpeakingFontSize(sizeVal) {
    state.speakingCriteriaFontSize = sizeVal;
    saveAppState();
    renderSpeakingExamView();
}

function renderSpeakingExamView() {
    const examData = getSpeakingExamData();
    const students = getCurrentStudents();

    const examSelect = document.getElementById('speakingExamSelect');
    if (examSelect) examSelect.value = state.speakingActiveExamKey;

    const dateInput = document.getElementById('speakingExamDate');
    if (dateInput) dateInput.value = examData.examDate || '';

    document.getElementById('speakingBannerSubtitle').textContent = `${state.academicYear} EĞİTİM ÖĞRETİM YILI • ${state.lessonName}`;
    document.getElementById('speakingBannerTitle').textContent = `${state.currentClass} SINIFI ${EXAM_TITLES[state.speakingActiveExamKey]}`;
    document.getElementById('speakingBannerDate').textContent = examData.examDate ? formatDateDisplay(examData.examDate) : 'Girilmedi';

    const fontSizeSelect = document.getElementById('speakingCriteriaFontSizeSelect');
    if (fontSizeSelect) fontSizeSelect.value = state.speakingCriteriaFontSize || '10px';

    const headerRow = document.getElementById('speakingHeaderRow');
    if (headerRow) {
        headerRow.innerHTML = '';

        const thNo = document.createElement('th');
        thNo.className = 'sticky-speaking-corner-1 py-2 px-1 text-center border-r border-b border-slate-200 text-slate-500 font-extrabold';
        thNo.textContent = '#';
        headerRow.appendChild(thNo);

        const thName = document.createElement('th');
        thName.className = 'sticky-speaking-corner-2 py-2 px-3 border-r border-b border-slate-200 min-w-[155px] max-w-[190px] text-slate-700 font-extrabold';
        thName.textContent = 'Öğrenci Adı Soyadı';
        headerRow.appendChild(thName);

        const thTopic = document.createElement('th');
        thTopic.className = 'speaking-sticky-top-header py-2 px-3 border-r border-b border-slate-200 min-w-[150px] text-slate-700 font-extrabold bg-slate-100 shadow-[0_1px_0_0_#cbd5e1]';
        thTopic.textContent = 'Konuşma Konusu';
        headerRow.appendChild(thTopic);

        state.speakingCriteria.forEach((crit, idx) => {
            const thCrit = document.createElement('th');
            thCrit.className = 'speaking-sticky-top-header py-3 px-1 border-r border-b border-slate-200 w-[55px] min-w-[55px] max-w-[55px] text-center bg-sky-50 text-slate-700 h-40 relative align-bottom shadow-[0_1px_0_0_#cbd5e1]';
            thCrit.title = `${crit.name} (Max ${crit.max} Puan)`;
            
            thCrit.innerHTML = `
                <div class="flex flex-col items-center justify-between h-full py-1">
                    <span class="text-sky-600 font-extrabold text-[10px]">(${crit.max}p)</span>
                    <div class="vertical-text-header font-bold tracking-wide text-slate-700 max-h-[110px] overflow-hidden leading-tight" style="font-size: ${state.speakingCriteriaFontSize || '10px'};">
                        Ö${idx + 1}. ${esc(crit.name)}
                    </div>
                    <span class="text-slate-400 font-bold text-[10px]">Ö${idx + 1}</span>
                </div>
            `;
            headerRow.appendChild(thCrit);
        });

        const thTotal = document.createElement('th');
        thTotal.className = 'speaking-sticky-top-header py-2 px-1 text-center border-r border-b border-slate-200 bg-teal-100 text-teal-950 min-w-[65px] w-16 align-middle shadow-[0_1px_0_0_#cbd5e1]';
        thTotal.innerHTML = `TOPLAM<br><span class="text-[9px] font-semibold text-teal-700">(${speakingMaxTotal()})</span>`;
        headerRow.appendChild(thTotal);

        const thPercent = document.createElement('th');
        thPercent.className = 'speaking-sticky-top-header py-2 px-1 text-center border-r border-b border-slate-200 bg-emerald-100 text-emerald-950 min-w-[65px] w-16 align-middle shadow-[0_1px_0_0_#cbd5e1]';
        thPercent.innerHTML = `%25 NOTU<br><span class="text-[9px] font-semibold text-emerald-700">(25 Puan)</span>`;
        headerRow.appendChild(thPercent);
    }

    const tbody = document.getElementById('speakingStudentTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (students.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="1000" class="py-8 text-center text-slate-400 font-medium bg-white">
                    Bu sınıfta öğrenci bulunmamaktadır. Yönetim sekmesinden öğrenci ekleyebilirsiniz.
                </td>
            </tr>
        `;
        return;
    }

    students.forEach((student, sIdx) => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-sky-50/30 transition border-b border-slate-100';

        const studentScoreData = examData.scores[student.id] || {};

        const tdNo = document.createElement('td');
        tdNo.className = 'sticky-speaking-no py-2 px-1 text-center text-slate-400 font-bold border-r border-slate-100';
        tdNo.textContent = sIdx + 1;
        tr.appendChild(tdNo);

        const tdName = document.createElement('td');
        tdName.className = 'sticky-speaking-name py-2 px-2.5 font-bold border-r border-slate-100 min-w-[155px] max-w-[190px] truncate bg-white text-slate-700';
        tdName.textContent = student.name;
        tr.appendChild(tdName);

        const tdTopic = document.createElement('td');
        tdTopic.className = 'py-1.5 px-2 border-r border-slate-100 min-w-[150px] bg-white';
        
        let topicOptionsHtml = `<option value="">-- Konu Seçin --</option>`;
        (examData.topics || []).forEach(t => {
            const sel = studentScoreData.topic === t ? 'selected' : '';
            topicOptionsHtml += `<option value="${esc(t)}" ${sel}>${esc(t)}</option>`;
        });

        tdTopic.innerHTML = `
            <select onchange="updateStudentTopic('${jsq(student.id)}', this.value)" class="w-full bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-semibold rounded-xl p-1.5 focus:outline-none cursor-pointer">
                ${topicOptionsHtml}
            </select>
        `;
        tr.appendChild(tdTopic);

        let studentTotalScore = 0;

        state.speakingCriteria.forEach(crit => {
            const scoreVal = studentScoreData[crit.id] !== undefined ? studentScoreData[crit.id] : '';
            if (scoreVal !== '') {
                studentTotalScore += parseFloat(scoreVal) || 0;
            }

            const tdScore = document.createElement('td');
            tdScore.className = 'p-1 border-r border-slate-100 w-[55px] min-w-[55px] max-w-[55px] text-center cursor-pointer cell-hover relative select-none bg-white';
            tdScore.setAttribute('data-student-name', student.name);
            const maxScore = crit.max || 10;
            tdScore.onclick = () => openSpeakingSymbolMenu(student.id, student.name, crit, tdScore);

            if (scoreVal !== '') {
                tdScore.innerHTML = `
                    <span class="inline-flex items-center justify-center min-w-[30px] h-7 px-1.5 text-xs font-black rounded-xl bg-sky-100/80 text-sky-900 border border-sky-300 shadow-2xs">
                        ${scoreVal}
                    </span>
                `;
            } else {
                tdScore.innerHTML = `
                    <span class="inline-block w-6 h-6 rounded-lg bg-slate-50 text-slate-300 font-medium leading-6 text-[10px]">
                        •
                    </span>
                `;
            }
            tr.appendChild(tdScore);
        });

        const tdTotal = document.createElement('td');
        tdTotal.className = 'py-2 px-1 text-center font-extrabold text-sm text-teal-800 bg-teal-50/60 border-r border-slate-100 min-w-[65px] w-16';
        tdTotal.setAttribute('data-student-name', student.name);
        tdTotal.textContent = studentTotalScore;
        tr.appendChild(tdTotal);

        const score25 = toPercent25(studentTotalScore, speakingMaxTotal());
        const td25 = document.createElement('td');
        td25.className = 'py-2 px-1 text-center font-extrabold text-sm text-emerald-800 bg-emerald-50/60 border-r border-slate-100 min-w-[65px] w-16';
        td25.setAttribute('data-student-name', student.name);
        td25.textContent = score25;
        tr.appendChild(td25);

        tbody.appendChild(tr);
    });
}

function updateSpeakingExamDate() {
    const input = document.getElementById('speakingExamDate');
    if (!input) return;
    getSpeakingExamData().examDate = input.value;
    saveAppState();
    renderSpeakingExamView();
}

function updateStudentTopic(studentId, topicVal) {
    const examData = getSpeakingExamData();
    if (!examData.scores[studentId]) examData.scores[studentId] = {};
    examData.scores[studentId].topic = topicVal;
    saveAppState();
}

function openSpeakingSymbolMenu(studentId, studentName, crit, tdElem) {
    activeSpeakingCell = { studentId, studentName, crit, tdElem };
    activeParticipationCell = null;
    const maxVal = crit.max || 10;

    document.getElementById('activeCellInfo').innerHTML = `<strong>${esc(studentName)}</strong> • <span class="text-sky-800 font-black">${esc(crit.name)}</span> (en fazla ${maxVal} puan)`;

    const grid = document.getElementById('symbolGrid');
    grid.innerHTML = '';

    for (let i = 0; i <= maxVal; i++) {
        const btn = document.createElement('button');
        btn.className = `app-btn-press p-2.5 rounded-2xl border font-black text-xs flex flex-col items-center justify-center gap-1 transition bg-sky-50 hover:bg-sky-100 text-sky-900 border-sky-200`;
        btn.innerHTML = `<span class="text-sm">${i}</span>`;
        btn.onclick = () => selectSpeakingScoreValue(i);
        grid.appendChild(btn);
    }

    const extraBtn = document.getElementById('symbolMenuExtraBtn');
    if (extraBtn) {
        extraBtn.style.display = 'none';
    }

    document.getElementById('symbolMenu')?.classList.remove('hidden');
}

function selectSpeakingScoreValue(scoreVal) {
    if (!activeSpeakingCell) return;
    const { studentId, crit } = activeSpeakingCell;
    const examData = getSpeakingExamData();
    if (!examData.scores[studentId]) examData.scores[studentId] = {};

    examData.scores[studentId][crit.id] = scoreVal;
    saveAppState();
    renderSpeakingExamView();
    closeSymbolMenu();
}

// MODULE 3: DERS KATILIMI TABLE
function changeParticipationTerm(termKey) {
    state.participationActiveTermKey = termKey;
    saveAppState();
    renderParticipationView();
}

function renderParticipationView() {
    const examData = getParticipationExamData();
    const students = getCurrentStudents();

    const termSelect = document.getElementById('participationTermSelect');
    if (termSelect) termSelect.value = state.participationActiveTermKey;

    const startDateInput = document.getElementById('participationStartDate');
    const endDateInput = document.getElementById('participationEndDate');
    if (startDateInput) startDateInput.value = examData.startDate || '';
    if (endDateInput) endDateInput.value = examData.endDate || '';

    document.getElementById('partBannerSubtitle').textContent = `${state.academicYear} EĞİTİM ÖĞRETİM YILI • ${state.lessonName}`;
    document.getElementById('partBannerTitle').textContent = `${state.currentClass} SINIFI ${PARTICIPATION_TERM_TITLES[state.participationActiveTermKey]}`;
    
    let formattedDateStr = 'Girilmedi';
    if (examData.startDate && examData.endDate) {
        formattedDateStr = `${formatDateDisplay(examData.startDate)} - ${formatDateDisplay(examData.endDate)}`;
    } else if (examData.startDate) {
        formattedDateStr = formatDateDisplay(examData.startDate);
    } else if (examData.endDate) {
        formattedDateStr = formatDateDisplay(examData.endDate);
    }
    document.getElementById('partBannerDate').textContent = formattedDateStr;

    const headerRow = document.getElementById('participationHeaderRow');
    if (headerRow) {
        headerRow.innerHTML = '';

        const thNo = document.createElement('th');
        thNo.className = 'sticky-part-corner-1 bg-amber-50 py-2 px-1 text-center border-r border-b border-amber-200/70 text-amber-800';
        thNo.textContent = '#';
        headerRow.appendChild(thNo);

        const thName = document.createElement('th');
        thName.className = 'sticky-part-corner-2 bg-amber-50 py-2 px-3 border-r border-b border-amber-200/70 min-w-[155px] max-w-[190px] text-amber-950';
        thName.textContent = 'Öğrenci Adı Soyadı';
        headerRow.appendChild(thName);

        state.participationCriteria.forEach((crit, idx) => {
            const thCrit = document.createElement('th');
            thCrit.className = 'sticky top-0 z-30 py-3 px-1 border-r border-b border-amber-200/70 w-[55px] min-w-[55px] max-w-[55px] text-center bg-amber-100/90 text-slate-800 h-36 relative align-bottom shadow-[0_1px_0_0_#fcd34d]';
            thCrit.title = `${crit.name} (Max ${crit.max} Puan)`;
            
            thCrit.innerHTML = `
                <div class="flex flex-col items-center justify-between h-full py-1">
                    <span class="text-amber-700 font-extrabold text-[10px]">(${crit.max}p)</span>
                    <div class="vertical-text-header font-bold text-xs tracking-wide text-slate-800 max-h-[100px] overflow-hidden leading-tight">
                        K${idx + 1}. ${esc(crit.name)}
                    </div>
                    <span class="text-slate-500 font-bold text-[10px]">K${idx + 1}</span>
                </div>
            `;
            headerRow.appendChild(thCrit);
        });

        const thTotal = document.createElement('th');
        thTotal.className = 'sticky top-0 z-30 py-2 px-1 text-center border-r border-b border-amber-200/70 bg-amber-200 text-amber-950 min-w-[70px] w-20 align-middle font-extrabold text-xs shadow-[0_1px_0_0_#fcd34d]';
        
        const maxSum = state.participationCriteria.reduce((acc, curr) => acc + (parseInt(curr.max, 10) || 0), 0);
        thTotal.innerHTML = `TOPLAM<br><span class="text-[10px] font-semibold text-amber-800">(${maxSum} Puan)</span>`;
        headerRow.appendChild(thTotal);
    }

    const tbody = document.getElementById('participationStudentTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (students.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="1000" class="py-8 text-center text-slate-400 font-medium bg-white">
                    Bu sınıfta öğrenci bulunmamaktadır. Yönetim sekmesinden öğrenci ekleyebilirsiniz.
                </td>
            </tr>
        `;
        return;
    }

    students.forEach((student, sIdx) => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-amber-50/30 transition border-b border-slate-100';

        const studentScoreData = examData.scores[student.id] || {};

        const tdNo = document.createElement('td');
        tdNo.className = 'sticky-col-part-no py-2 px-1 text-center text-slate-400 font-bold border-r border-slate-100';
        tdNo.textContent = sIdx + 1;
        tr.appendChild(tdNo);

        const tdName = document.createElement('td');
        tdName.className = 'sticky-col-part-name py-2 px-2.5 font-bold border-r border-slate-100 min-w-[155px] max-w-[190px] truncate bg-white text-slate-700';
        tdName.textContent = student.name;
        tr.appendChild(tdName);

        let studentTotalScore = 0;

        state.participationCriteria.forEach(crit => {
            const scoreVal = studentScoreData[crit.id] !== undefined ? studentScoreData[crit.id] : '';
            if (scoreVal !== '') {
                studentTotalScore += parseFloat(scoreVal) || 0;
            }

            const tdScore = document.createElement('td');
            tdScore.className = 'p-1 border-r border-slate-100 w-[55px] min-w-[55px] max-w-[55px] text-center cursor-pointer cell-hover relative select-none';
            tdScore.setAttribute('data-student-name', student.name);
            tdScore.onclick = () => openParticipationSymbolMenu(student.id, student.name, crit, tdScore);

            if (scoreVal !== '') {
                tdScore.innerHTML = `
                    <span class="inline-flex items-center justify-center min-w-[30px] h-7 px-1.5 text-xs font-black rounded-xl bg-amber-100/80 text-amber-900 border border-amber-300 shadow-2xs">
                        ${scoreVal}
                    </span>
                `;
            } else {
                tdScore.innerHTML = `
                    <span class="inline-block w-6 h-6 rounded-lg bg-slate-50 text-slate-300 font-medium leading-6 text-[10px]">
                        •
                    </span>
                `;
            }
            tr.appendChild(tdScore);
        });

        const tdTotal = document.createElement('td');
        tdTotal.className = 'py-2 px-1 text-center font-extrabold text-sm text-amber-900 bg-amber-50/80 border-r border-slate-100 min-w-[70px] w-20';
        tdTotal.setAttribute('data-student-name', student.name);
        tdTotal.textContent = studentTotalScore;
        tr.appendChild(tdTotal);

        tbody.appendChild(tr);
    });
}

function openParticipationSymbolMenu(studentId, studentName, crit, tdElem) {
    activeParticipationCell = { studentId, studentName, crit, tdElem };
    activeSpeakingCell = null;
    const maxVal = crit.max || 10;

    document.getElementById('activeCellInfo').innerHTML = `<strong>${esc(studentName)}</strong> • <span class="text-amber-800 font-black">${esc(crit.name)}</span> (en fazla ${maxVal} puan)`;

    const grid = document.getElementById('symbolGrid');
    grid.innerHTML = '';

    for (let i = 0; i <= maxVal; i++) {
        const btn = document.createElement('button');
        btn.className = `app-btn-press p-2.5 rounded-2xl border font-black text-xs flex flex-col items-center justify-center gap-1 transition bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-200`;
        btn.innerHTML = `<span class="text-sm">${i}</span>`;
        btn.onclick = () => selectParticipationScoreValue(i);
        grid.appendChild(btn);
    }

    const extraBtn = document.getElementById('symbolMenuExtraBtn');
    if (extraBtn) {
        extraBtn.style.display = 'none';
    }

    document.getElementById('symbolMenu')?.classList.remove('hidden');
}

function selectParticipationScoreValue(scoreVal) {
    if (!activeParticipationCell) return;
    const { studentId, crit } = activeParticipationCell;
    const examData = getParticipationExamData();
    if (!examData.scores[studentId]) examData.scores[studentId] = {};

    examData.scores[studentId][crit.id] = scoreVal;
    saveAppState();
    renderParticipationView();
    closeSymbolMenu();
}

function updateParticipationExamDates() {
    const examData = getParticipationExamData();
    examData.startDate = document.getElementById('participationStartDate')?.value || '';
    examData.endDate = document.getElementById('participationEndDate')?.value || '';
    saveAppState();
    renderParticipationView();
}

function openParticipationCriteriaModal() {
    renderParticipationCriteriaModalList();
    document.getElementById('participationCriteriaModal')?.classList.remove('hidden');
}

function closeParticipationCriteriaModal() {
    document.getElementById('participationCriteriaModal')?.classList.add('hidden');
}

function renderParticipationCriteriaModalList() {
    const container = document.getElementById('participationCriteriaList');
    if (!container) return;
    container.innerHTML = '';

    state.participationCriteria.forEach((crit, idx) => {
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200/70 rounded-2xl text-xs gap-2';
        row.innerHTML = `
            <div class="flex items-center gap-2 flex-1">
                <span class="w-5 h-5 flex items-center justify-center rounded-full bg-amber-100 text-amber-800 font-extrabold text-[10px]">K${idx + 1}</span>
                <input type="text" value="${esc(crit.name)}" onchange="updateParticipationCritName('${crit.id}', this.value)" class="flex-1 bg-white border border-slate-200 rounded-xl p-1.5 font-bold text-slate-700 focus:outline-none">
            </div>
            <div class="flex items-center gap-1">
                <input type="number" min="1" max="100" value="${crit.max}" onchange="updateParticipationCritMax('${crit.id}', this.value)" class="w-12 text-center bg-white border border-slate-200 rounded-xl p-1.5 font-extrabold text-amber-800 focus:outline-none">
            </div>
            <button onclick="deleteParticipationCriteria('${crit.id}')" class="text-rose-400 hover:text-rose-600 p-1.5">
                <i class="fa-solid fa-trash-can text-xs"></i>
            </button>
        `;
        container.appendChild(row);
    });
}

function updateParticipationCritName(id, val) {
    const crit = state.participationCriteria.find(c => c.id === id);
    if (crit && val.trim()) {
        crit.name = val.trim();
        saveAppState();
        renderParticipationView();
    }
}

function updateParticipationCritMax(id, val) {
    const crit = state.participationCriteria.find(c => c.id === id);
    let num = parseInt(val, 10);
    if (crit && !isNaN(num) && num > 0) {
        crit.max = num;
        saveAppState();
        renderParticipationView();
    }
}

function addParticipationCriteria() {
    const nameInput = document.getElementById('newPartCritName');
    const maxInput = document.getElementById('newPartCritMax');
    const name = nameInput?.value.trim() || '';
    const max = parseInt(maxInput?.value, 10) || 10;

    if (!name) return showToast('Lütfen ölçüt adı girin.', 'warning');

    state.participationCriteria.push({ id: 'pc_' + Date.now(), name, max });
    if (nameInput) nameInput.value = '';
    saveAppState();
    renderParticipationCriteriaModalList();
    renderParticipationView();
    showToast('Katılım ölçütü eklendi.', 'success');
}

function deleteParticipationCriteria(id) {
    if (state.participationCriteria.length <= 1) return showToast('En az bir ölçüt kalmalıdır.', 'warning');
    state.participationCriteria = state.participationCriteria.filter(c => c.id !== id);
    saveAppState();
    renderParticipationCriteriaModalList();
    renderParticipationView();
}

function promptResetParticipationCriteria() {
    openConfirmModal('Ölçütleri Sıfırla', 'Katılım ölçütleri varsayılan 10 kritere sıfırlansın mı?', () => {
        state.participationCriteria = [...DEFAULT_PARTICIPATION_CRITERIA];
        saveAppState();
        renderParticipationCriteriaModalList();
        renderParticipationView();
        showToast('Ölçütler sıfırlandı.', 'info');
    });
}

// MODULE 4: RAPORLAR & ANALİZLER LOGIC
function renderReportsView() {
    const students = getCurrentStudents();
    document.getElementById('reportActiveClassName').textContent = state.currentClass;
    document.getElementById('repStatTotalStudents').textContent = students.length;

    const modType = document.getElementById('reportModuleSelect')?.value || 'sinif';
    
    let columnsCount = 0;
    let avgVal = '-';

    if (modType === 'sinif') {
        const dates = getCurrentDates();
        columnsCount = dates.length * state.criteria.length;
        let totalSymbols = 0;
        let plusCount = 0;
        const evaluations = getCurrentEvaluations();
        students.forEach(s => {
            const stdEvals = evaluations[s.id] || {};
            Object.values(stdEvals).forEach(ev => {
                totalSymbols++;
                if (isPositiveEval(ev)) plusCount++;
            });
        });
        avgVal = totalSymbols > 0 ? `%${Math.round((plusCount / totalSymbols) * 100)} Olumlu` : 'Veri Yok';
    } else if (modType === 'konusma') {
        columnsCount = state.speakingCriteria.length;
        const examData = getSpeakingExamData();
        let sumScores = 0;
        let countScores = 0;
        students.forEach(s => {
            const sData = examData.scores[s.id] || {};
            let sTot = 0;
            state.speakingCriteria.forEach(c => {
                if (sData[c.id] !== undefined) sTot += parseFloat(sData[c.id]) || 0;
            });
            if (sTot > 0) {
                sumScores += sTot;
                countScores++;
            }
        });
        avgVal = countScores > 0 ? `${(sumScores / countScores).toFixed(1)} Puan` : 'Veri Yok';
    } else if (modType === 'katilim') {
        columnsCount = state.participationCriteria.length;
        const examData = getParticipationExamData();
        let sumScores = 0;
        let countScores = 0;
        students.forEach(s => {
            const sData = examData.scores[s.id] || {};
            let sTot = 0;
            state.participationCriteria.forEach(c => {
                if (sData[c.id] !== undefined) sTot += parseFloat(sData[c.id]) || 0;
            });
            if (sTot > 0) {
                sumScores += sTot;
                countScores++;
            }
        });
        avgVal = countScores > 0 ? `${(sumScores / countScores).toFixed(1)} Puan` : 'Veri Yok';
    }

    document.getElementById('repStatColumns').textContent = columnsCount;
    document.getElementById('repStatAverage').textContent = avgVal;
    document.getElementById('repStatStatus').textContent = students.length > 0 ? 'Aktif Takip' : 'Öğrenci Yok';

    const studentSelect = document.getElementById('reportStudentSelect');
    if (studentSelect) {
        const prevSelected = studentSelect.value;
        studentSelect.innerHTML = '';
        if (students.length === 0) {
            studentSelect.innerHTML = `<option value="">Öğrenci bulunmuyor</option>`;
        } else {
            students.forEach(s => {
                const opt = document.createElement('option');
                opt.value = s.id;
                opt.textContent = s.name;
                if (s.id === prevSelected) opt.selected = true;
                studentSelect.appendChild(opt);
            });
        }
    }

    renderStudentReportCard();
}

function renderStudentReportCard() {
    const studentSelect = document.getElementById('reportStudentSelect');
    const container = document.getElementById('studentReportContent');
    if (!container || !studentSelect) return;

    const studentId = studentSelect.value;
    const students = getCurrentStudents();
    const student = students.find(s => s.id === studentId);

    if (!student) {
        container.innerHTML = `<div class="text-center py-6 text-xs text-slate-400 font-medium">Lütfen bir öğrenci seçin.</div>`;
        return;
    }

    const modType = document.getElementById('reportModuleSelect')?.value || 'sinif';

    if (modType === 'sinif') {
        const evaluations = getCurrentEvaluations();
        const stdEvals = evaluations[student.id] || {};
        let symbolCounts = {};
        let totalEntries = 0;

        Object.values(stdEvals).forEach(ev => {
            totalEntries++;
            symbolCounts[ev.symbol] = (symbolCounts[ev.symbol] || 0) + 1;
        });

        let badgesHtml = '';
        if (Object.keys(symbolCounts).length === 0) {
            badgesHtml = `<div class="text-xs text-slate-400 italic">Bu öğrenci için henüz günlük değerlendirme girilmemiş.</div>`;
        } else {
            badgesHtml = `<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">`;
            Object.entries(symbolCounts).forEach(([sym, count]) => {
                badgesHtml += `
                    <div class="bg-slate-50 border border-slate-200/70 p-2.5 rounded-2xl flex items-center justify-between">
                        <span class="font-extrabold text-sm px-2 py-0.5 rounded-lg bg-white border border-slate-200">${esc(sym)}</span>
                        <span class="text-xs font-extrabold text-slate-700">${count} Adet</span>
                    </div>
                `;
            });
            badgesHtml += `</div>`;
        }

        container.innerHTML = `
            <div class="space-y-3">
                <div class="bg-gradient-to-r from-teal-50 to-sky-50 border border-teal-100 p-3 rounded-2xl flex items-center justify-between">
                    <div>
                        <h4 class="font-extrabold text-sm text-slate-800">${esc(student.name)}</h4>
                        <p class="text-[11px] text-slate-500">Sınıf Değerlendirme Özeti</p>
                    </div>
                    <div class="text-right">
                        <div class="text-xs font-bold text-teal-700">Toplam Kayıt: ${totalEntries}</div>
                    </div>
                </div>
                <div>
                    <h5 class="text-xs font-bold text-slate-400 uppercase mb-2">Sembol Dağılımı (Artı, Eksi vb.)</h5>
                    ${badgesHtml}
                </div>
            </div>
        `;
    } else if (modType === 'konusma') {
        const examData = getSpeakingExamData();
        const sData = examData.scores[student.id] || {};
        let totalScore = 0;

        let critListHtml = `<div class="space-y-1.5 max-h-48 overflow-y-auto pr-1">`;
        state.speakingCriteria.forEach((c, idx) => {
            const val = sData[c.id] !== undefined ? sData[c.id] : '-';
            if (val !== '-') totalScore += parseFloat(val) || 0;
            critListHtml += `
                <div class="flex items-center justify-between bg-slate-50 border border-slate-200/70 p-2 rounded-xl text-xs">
                    <span class="font-semibold text-slate-700">Ö${idx + 1}. ${esc(c.name)}</span>
                    <span class="font-extrabold text-sky-800 bg-sky-50 px-2 py-0.5 rounded-lg">${val} / ${c.max}p</span>
                </div>
            `;
        });
        critListHtml += `</div>`;

        container.innerHTML = `
            <div class="space-y-3">
                <div class="bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-100 p-3.5 rounded-2xl flex items-center justify-between">
                    <div>
                        <h4 class="font-extrabold text-sm text-slate-800">${esc(student.name)}</h4>
                        <p class="text-[11px] text-slate-500">Seçilen Konu: <strong class="text-slate-700">${esc(sData.topic || 'Seçilmedi')}</strong></p>
                    </div>
                    <div class="text-right">
                        <div class="text-sm font-black text-teal-800">Toplam: ${totalScore} Puan</div>
                        <div class="text-[11px] font-extrabold text-emerald-700">%25 Notu: ${toPercent25(totalScore, speakingMaxTotal())}</div>
                    </div>
                </div>
                <div>
                    <h5 class="text-xs font-bold text-slate-400 uppercase mb-2">Ölçüt Bazlı Konuşma Notları</h5>
                    ${critListHtml}
                </div>
            </div>
        `;
    } else if (modType === 'katilim') {
        const examData = getParticipationExamData();
        const sData = examData.scores[student.id] || {};
        let totalScore = 0;

        let critListHtml = `<div class="space-y-1.5 max-h-48 overflow-y-auto pr-1">`;
        state.participationCriteria.forEach((c, idx) => {
            const val = sData[c.id] !== undefined ? sData[c.id] : '-';
            if (val !== '-') totalScore += parseFloat(val) || 0;
            critListHtml += `
                <div class="flex items-center justify-between bg-slate-50 border border-slate-200/70 p-2 rounded-xl text-xs">
                    <span class="font-semibold text-slate-700">K${idx + 1}. ${esc(c.name)}</span>
                    <span class="font-extrabold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-lg">${val} / ${c.max}p</span>
                </div>
            `;
        });
        critListHtml += `</div>`;

        container.innerHTML = `
            <div class="space-y-3">
                <div class="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 p-3.5 rounded-2xl flex items-center justify-between">
                    <div>
                        <h4 class="font-extrabold text-sm text-slate-800">${esc(student.name)}</h4>
                        <p class="text-[11px] text-slate-500">Ders Katılımı Performansı</p>
                    </div>
                    <div class="text-right">
                        <div class="text-sm font-black text-amber-900">Toplam Puan: ${totalScore}</div>
                    </div>
                </div>
                <div>
                    <h5 class="text-xs font-bold text-slate-400 uppercase mb-2">Ölçüt Bazlı Katılım Notları</h5>
                    ${critListHtml}
                </div>
            </div>
        `;
    }
}

// SYMBOL MENU & CELL ACTIONS
function openSymbolMenu(studentId, studentName, dateStr, crit, tdElem) {
    activeParticipationCell = null;
    activeSpeakingCell = null;
    activeTargetCell = { studentId, studentName, dateStr, crit, tdElem };
    document.getElementById('activeCellInfo').innerHTML = `<strong>${esc(studentName)}</strong> • ${formatDateDisplay(dateStr)} • <span class="text-teal-700">${esc(crit.name)}</span>`;

    const extraBtn = document.getElementById('symbolMenuExtraBtn');
    if (extraBtn) extraBtn.style.display = 'flex';

    const grid = document.getElementById('symbolGrid');
    grid.innerHTML = '';
    state.symbols.forEach(sym => {
        const btn = document.createElement('button');
        const badgeClass = BADGE_COLOR_MAP[sym.color] || BADGE_COLOR_MAP.slate;
        btn.className = `app-btn-press p-2.5 rounded-2xl border font-bold text-xs flex flex-col items-center justify-center gap-1 transition ${badgeClass}`;
        btn.innerHTML = `
            <span class="text-sm font-extrabold">${esc(sym.symbol)}</span>
            <span class="text-[9px] opacity-80 truncate max-w-full">${esc(sym.label)}</span>
        `;
        btn.onclick = () => selectSymbol(sym);
        grid.appendChild(btn);
    });

    document.getElementById('symbolMenu')?.classList.remove('hidden');
}

function closeSymbolMenu() {
    document.getElementById('symbolMenu')?.classList.add('hidden');
    activeTargetCell = null;
    activeParticipationCell = null;
    activeSpeakingCell = null;
}

function selectSymbol(symObj) {
    if (!activeTargetCell) return;
    const { studentId, dateStr, crit } = activeTargetCell;
    const evaluations = getCurrentEvaluations();
    if (!evaluations[studentId]) evaluations[studentId] = {};
    evaluations[studentId][`${dateStr}_${crit.id}`] = { symbol: symObj.symbol, color: symObj.color };
    saveAppState();
    renderDailyTable();
    closeSymbolMenu();
}

function clearCurrentCell() {
    if (activeParticipationCell) {
        const { studentId, crit } = activeParticipationCell;
        const examData = getParticipationExamData();
        if (examData.scores[studentId]) delete examData.scores[studentId][crit.id];
        saveAppState();
        renderParticipationView();
        closeSymbolMenu();
        return;
    }

    if (activeSpeakingCell) {
        const { studentId, crit } = activeSpeakingCell;
        const examData = getSpeakingExamData();
        if (examData.scores[studentId]) delete examData.scores[studentId][crit.id];
        saveAppState();
        renderSpeakingExamView();
        closeSymbolMenu();
        return;
    }

    if (!activeTargetCell) return;
    const { studentId, dateStr, crit } = activeTargetCell;
    const evaluations = getCurrentEvaluations();
    if (evaluations[studentId]) delete evaluations[studentId][`${dateStr}_${crit.id}`];
    saveAppState();
    renderDailyTable();
    closeSymbolMenu();
}

function markAllAbsentForStudentDate() {
    if (!activeTargetCell) return;
    const { studentId, dateStr } = activeTargetCell;
    const evaluations = getCurrentEvaluations();
    if (!evaluations[studentId]) evaluations[studentId] = {};
    const absentSym = state.symbols.find(s => s.symbol === 'G') || { symbol: 'G', color: 'rose' };

    state.criteria.forEach(crit => {
        evaluations[studentId][`${dateStr}_${crit.id}`] = { symbol: absentSym.symbol, color: absentSym.color };
    });

    saveAppState();
    renderDailyTable();
    closeSymbolMenu();
    showToast('Tüm ölçütlere "G" girildi.', 'info');
}

function addDateColumn() {
    const dateInput = document.getElementById('newDateInput');
    if (!dateInput || !dateInput.value) return showToast('Lütfen tarih seçin.', 'warning');

    const dates = getCurrentDates();
    if (dates.includes(dateInput.value)) return showToast('Bu tarih zaten mevcut.', 'warning');

    dates.push(dateInput.value);
    dates.sort();
    saveAppState();
    renderDailyTable();
    showToast('Tarih eklendi.', 'success');
}

function removeDateColumn(dateStr) {
    openConfirmModal('Tarihi Sil', `${formatDateDisplay(dateStr)} tarihini silmek istediğinize emin misiniz?`, () => {
        const dates = getCurrentDates();
        const idx = dates.indexOf(dateStr);
        if (idx !== -1) dates.splice(idx, 1);
        delete getCurrentHomeworkNotes()[dateStr];
        saveAppState();
        renderDailyTable();
        showToast('Tarih silindi.', 'info');
    });
}

// CRITERIA MODAL
function openCriteriaModal() {
    renderCriteriaModalList();
    document.getElementById('criteriaModal')?.classList.remove('hidden');
}

function closeCriteriaModal() {
    document.getElementById('criteriaModal')?.classList.add('hidden');
}

function renderCriteriaModalList() {
    const list = document.getElementById('criteriaList');
    if (!list) return;
    list.innerHTML = '';

    state.criteria.forEach(crit => {
        const colorTheme = COLOR_MAP[crit.color] || COLOR_MAP.cyan;
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between p-2.5 bg-slate-50 rounded-2xl border border-slate-200/70 text-xs';
        row.innerHTML = `
            <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full ${colorTheme.dot}"></span>
                <span class="font-bold text-slate-700">${esc(crit.name)}</span>
            </div>
            <button onclick="removeCriteria('${crit.id}')" class="text-rose-400 hover:text-rose-600 p-1">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        list.appendChild(row);
    });
}

function addNewCriteria() {
    const nameInput = document.getElementById('newCriteriaName');
    const colorSelect = document.getElementById('newCriteriaColor');
    const name = nameInput?.value.trim() || '';
    if (!name) return showToast('Lütfen ölçüt adı girin.', 'warning');

    state.criteria.push({ id: 'crit_' + Date.now(), name, color: colorSelect?.value || 'cyan' });
    if (nameInput) nameInput.value = '';
    saveAppState();
    renderCriteriaModalList();
    renderDailyTable();
    showToast('Yeni ölçüt eklendi.', 'success');
}

function removeCriteria(id) {
    if (state.criteria.length <= 1) return showToast('En az 1 ölçüt olmalıdır.', 'warning');
    state.criteria = state.criteria.filter(c => c.id !== id);
    saveAppState();
    renderCriteriaModalList();
    renderDailyTable();
}

// SYMBOLS MODAL
function openSymbolModal() {
    renderSymbolsModalList();
    document.getElementById('symbolModal')?.classList.remove('hidden');
}

function closeSymbolModal() {
    document.getElementById('symbolModal')?.classList.add('hidden');
}

function renderSymbolsModalList() {
    const container = document.getElementById('symbolsListContainer');
    if (!container) return;
    container.innerHTML = '';

    state.symbols.forEach(sym => {
        const badgeClass = BADGE_COLOR_MAP[sym.color] || BADGE_COLOR_MAP.slate;
        const card = document.createElement('div');
        card.className = `p-2.5 rounded-2xl border flex items-center justify-between text-xs ${badgeClass}`;
        card.innerHTML = `
            <div class="flex items-center gap-2 truncate">
                <span class="font-extrabold text-sm min-w-[20px] text-center">${esc(sym.symbol)}</span>
                <span class="truncate font-semibold text-[11px]">${esc(sym.label)}</span>
            </div>
            <button onclick="removeSymbol('${sym.id}')" class="text-rose-500 hover:text-rose-700 p-1">
                <i class="fa-solid fa-xmark"></i>
            </button>
        `;
        container.appendChild(card);
    });
}

function addNewSymbol() {
    const txtInput = document.getElementById('newSymText');
    const lblInput = document.getElementById('newSymLabel');
    const clrSelect = document.getElementById('newSymColor');
    const symbol = txtInput?.value.trim() || '';
    const label = lblInput?.value.trim() || '';

    if (!symbol || !label) return showToast('Sembol ve açıklama girin.', 'warning');

    state.symbols.push({ id: 'sym_' + Date.now(), symbol, label, color: clrSelect?.value || 'emerald' });
    if (txtInput) txtInput.value = '';
    if (lblInput) lblInput.value = '';
    saveAppState();
    renderSymbolsModalList();
    showToast('Yeni sembol eklendi.', 'success');
}

function removeSymbol(id) {
    if (state.symbols.length <= 1) return showToast('En az 1 sembol olmalıdır.', 'warning');
    state.symbols = state.symbols.filter(s => s.id !== id);
    saveAppState();
    renderSymbolsModalList();
}

// STUDENT MODAL & TABS
function openStudentModal() {
    document.getElementById('modalCurrentClassName').textContent = state.currentClass;
    document.getElementById('newStudentOrder').value = getCurrentStudents().length + 1;
    switchStudentTab('single');
    renderStudentsModalList();
    document.getElementById('studentModal')?.classList.remove('hidden');
}

function closeStudentModal() {
    document.getElementById('studentModal')?.classList.add('hidden');
}

function switchStudentTab(tabName) {
    const btnSingle = document.getElementById('studentTabSingleBtn');
    const btnBatch = document.getElementById('studentTabBatchBtn');
    const contentSingle = document.getElementById('studentTabSingleContent');
    const contentBatch = document.getElementById('studentTabBatchContent');

    if (tabName === 'single') {
        btnSingle.className = 'flex-1 py-1.5 rounded-xl text-xs font-extrabold transition bg-white text-indigo-700 shadow-2xs';
        btnBatch.className = 'flex-1 py-1.5 rounded-xl text-xs font-bold transition text-slate-500 hover:text-slate-700';
        contentSingle.classList.remove('hidden');
        contentBatch.classList.add('hidden');
    } else {
        btnBatch.className = 'flex-1 py-1.5 rounded-xl text-xs font-extrabold transition bg-white text-indigo-700 shadow-2xs';
        btnSingle.className = 'flex-1 py-1.5 rounded-xl text-xs font-bold transition text-slate-500 hover:text-slate-700';
        contentBatch.classList.remove('hidden');
        contentSingle.classList.add('hidden');
    }
}

function renderStudentsModalList() {
    const container = document.getElementById('studentsListModal');
    if (!container) return;

    const students = getCurrentStudents();
    const titleEl = document.getElementById('modalCurrentClassName');
    if (titleEl) titleEl.textContent = state.currentClass;

    if (students.length === 0) {
        container.innerHTML = `<div class="text-center py-4 text-xs font-semibold text-slate-400">Bu sınıfta henüz öğrenci yok.</div>`;
        return;
    }

    container.innerHTML = students.map((std, idx) => `
        <div class="flex items-center justify-between p-1.5 bg-slate-50 border border-slate-200/70 rounded-2xl text-xs gap-1.5">
            <span class="w-6 h-6 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-800 font-extrabold text-[10px] shrink-0">${idx + 1}</span>
            <input type="text" value="${esc(std.name)}" onchange="updateStudentName('${jsq(std.id)}', this.value)" class="flex-1 min-w-0 bg-white border border-slate-200 rounded-xl px-2 py-1.5 font-bold text-slate-700 focus:outline-none focus:border-indigo-400">
            <div class="flex items-center shrink-0">
                <button onclick="moveStudent('${jsq(std.id)}', -1)" ${idx === 0 ? 'disabled' : ''} class="w-7 h-7 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-white disabled:opacity-25 transition" title="Yukarı taşı" aria-label="Yukarı taşı"><i class="fa-solid fa-chevron-up text-[10px]"></i></button>
                <button onclick="moveStudent('${jsq(std.id)}', 1)" ${idx === students.length - 1 ? 'disabled' : ''} class="w-7 h-7 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-white disabled:opacity-25 transition" title="Aşağı taşı" aria-label="Aşağı taşı"><i class="fa-solid fa-chevron-down text-[10px]"></i></button>
                <button onclick="removeStudent('${jsq(std.id)}')" class="w-7 h-7 rounded-lg text-rose-400 hover:text-rose-600 hover:bg-white transition" title="Öğrenciyi sil" aria-label="Öğrenciyi sil"><i class="fa-solid fa-trash-can text-[11px]"></i></button>
            </div>
        </div>
    `).join('');
}

function moveStudent(studentId, dir) {
    const students = getCurrentStudents();
    const idx = students.findIndex(s => s.id === studentId);
    const to = idx + dir;
    if (idx === -1 || to < 0 || to >= students.length) return;
    [students[idx], students[to]] = [students[to], students[idx]];
    saveAppState();
    renderAll();
}

function addStudent() {
    const nameInput = document.getElementById('newStudentName');
    const orderInput = document.getElementById('newStudentOrder');
    const name = cleanStudentName(nameInput?.value || '');
    const targetOrder = parseInt(orderInput?.value, 10) || 1;

    if (!name) return showToast('Lütfen öğrenci adı girin.', 'warning');

    const students = getCurrentStudents();
    const newStudent = { id: newId('std'), name };

    if (targetOrder <= 1) {
        students.unshift(newStudent);
    } else if (targetOrder >= students.length + 1) {
        students.push(newStudent);
    } else {
        students.splice(targetOrder - 1, 0, newStudent);
    }

    if (nameInput) nameInput.value = '';
    if (orderInput) orderInput.value = students.length + 1;

    saveAppState();
    renderAll();
    nameInput?.focus();
    showToast(`${name} eklendi.`, 'success');
}

// Excel / e-Okul listesinden yapıştırılan satırı temizler:
// "1  1234  Ali Yılmaz", "1. Ali Yılmaz", "Ali Yılmaz\t5" → "Ali Yılmaz"
function cleanStudentName(raw) {
    let line = String(raw || '').replace(/ /g, ' ').trim();
    if (!line) return '';
    if (line.includes('\t') || line.includes(';')) {
        const cells = line.split(/[\t;]+/).map(c => c.trim()).filter(c => c && !/^\d+[.)]?$/.test(c));
        line = cells.join(' ');
    }
    line = line.replace(/^\d+\s*[.)\-]?\s+/, '');   // baştaki sıra no
    line = line.replace(/^\d+\s+/, '');             // okul no
    line = line.replace(/\s+\d+$/, '');              // sondaki numara
    return line.replace(/\s+/g, ' ').trim();
}

function addBatchStudents() {
    const textarea = document.getElementById('batchStudentTextarea');
    const names = (textarea?.value || '').split(/\r?\n/).map(cleanStudentName).filter(n => n.length > 1);

    if (names.length === 0) return showToast('Lütfen en az bir öğrenci ismi girin.', 'warning');

    const students = getCurrentStudents();
    const existing = new Set(students.map(s => s.name.toLocaleLowerCase('tr-TR')));
    let added = 0, skipped = 0;
    names.forEach(name => {
        const key = name.toLocaleLowerCase('tr-TR');
        if (existing.has(key)) { skipped++; return; }
        existing.add(key);
        students.push({ id: newId('std'), name });
        added++;
    });

    if (textarea) textarea.value = '';
    saveAppState();
    renderAll();
    switchStudentTab('single');
    showToast(`${added} öğrenci eklendi${skipped ? `, ${skipped} tekrar eden atlandı` : ''}.`, 'success');
}

function updateStudentName(studentId, newName) {
    const std = getCurrentStudents().find(s => s.id === studentId);
    const name = String(newName || '').trim();
    if (std && name) {
        std.name = name;
        saveAppState();
        renderAll();
    }
}

function removeStudent(studentId) {
    const students = getCurrentStudents();
    const std = students.find(s => s.id === studentId);
    openConfirmModal('Öğrenciyi Sil', `${std ? std.name : 'Öğrenci'} ve bu sınıftaki tüm notları / kitap kayıtları silinsin mi?`, () => {
        const idx = students.findIndex(s => s.id === studentId);
        if (idx !== -1) students.splice(idx, 1);
        delete getCurrentEvaluations()[studentId];
        Object.keys(state.speakingExams).concat(Object.keys(state.participationExams)).forEach(key => {
            if (!key.startsWith(state.currentClass + '_')) return;
            const exam = state.speakingExams[key] || state.participationExams[key];
            if (exam && exam.scores) delete exam.scores[studentId];
        });
        if (bookReadingsByClass[state.currentClass]) {
            bookReadingsByClass[state.currentClass] = bookReadingsByClass[state.currentClass].filter(r => r.studentId !== studentId);
            saveBookTrackingData();
        }
        saveAppState();
        renderAll();
        showToast('Öğrenci silindi.', 'info');
    }, { actionLabel: 'Sil' });
}

// CLASS MANAGEMENT MODAL
function openManageClassesModal() {
    renderClassesModalList();
    document.getElementById('manageClassesModal')?.classList.remove('hidden');
}

function closeManageClassesModal() {
    document.getElementById('manageClassesModal')?.classList.add('hidden');
}

function renderClassesModalList() {
    const container = document.getElementById('classListContainer');
    if (!container) return;

    container.innerHTML = state.classList.map(cls => {
        const isCurrent = cls === state.currentClass;
        const count = (state.classData[cls]?.students || []).length;
        return `
            <div class="flex items-center justify-between gap-2 p-2.5 rounded-2xl border text-xs ${isCurrent ? 'bg-sky-50 border-sky-200' : 'bg-slate-50 border-slate-200/70'}">
                <button class="flex items-center gap-2.5 flex-1 min-w-0 text-left" onclick="selectClassFromModal('${jsq(cls)}')">
                    <span class="w-9 h-9 rounded-xl ${isCurrent ? 'bg-sky-600 text-white' : 'bg-white text-sky-700 border border-slate-200'} flex items-center justify-center font-extrabold text-[11px] shrink-0">${esc(cls)}</span>
                    <span class="min-w-0">
                        <span class="block font-extrabold text-slate-800 truncate">${esc(cls)} Sınıfı</span>
                        <span class="block text-[10.5px] font-semibold text-slate-400">${count} öğrenci${isCurrent ? ' • seçili' : ''}</span>
                    </span>
                </button>
                <button onclick="renameClass('${jsq(cls)}')" class="w-8 h-8 rounded-xl bg-white border border-slate-200 text-sky-700 hover:bg-sky-50 transition shrink-0" title="Yeniden adlandır" aria-label="Yeniden adlandır"><i class="fa-solid fa-pen text-[11px]"></i></button>
                <button onclick="deleteClass('${jsq(cls)}')" class="w-8 h-8 rounded-xl bg-white border border-rose-100 text-rose-500 hover:bg-rose-50 transition shrink-0" title="Sil" aria-label="Sınıfı sil"><i class="fa-solid fa-trash-can text-[11px]"></i></button>
            </div>`;
    }).join('');
}

function selectClassFromModal(clsName) {
    state.currentClass = clsName;
    saveAppState();
    renderClassSelectOptions();
    renderClassesModalList();
    renderAll();
    showToast(`${clsName} aktif sınıf yapıldı.`, 'info');
}

function handleAddNewClass() {
    const input = document.getElementById('newClassInput');
    const newCls = (input?.value || '').trim().toLocaleUpperCase('tr-TR');
    if (!newCls) return showToast('Lütfen sınıf adı girin.', 'warning');
    if (state.classList.includes(newCls)) return showToast('Bu sınıf zaten mevcut.', 'warning');

    state.classList.push(newCls);
    if (!state.classData[newCls]) state.classData[newCls] = createEmptyClassData();
    state.currentClass = newCls;
    if (input) input.value = '';

    saveAppState();
    renderClassSelectOptions();
    renderClassesModalList();
    renderAll();
    showToast(`${newCls} oluşturuldu.`, 'success');
}

function renameClass(oldName) {
    openPromptModal('Sınıfı Yeniden Adlandır', `${oldName} sınıfının yeni adı (tüm veriler korunur):`, oldName, (value) => {
        const newName = value.trim().toLocaleUpperCase('tr-TR');
        if (newName === oldName) return true;
        if (state.classList.includes(newName)) {
            showToast('Bu adda bir sınıf zaten var.', 'warning');
            return false;
        }
        state.classList = state.classList.map(c => c === oldName ? newName : c);
        state.classData[newName] = state.classData[oldName];
        delete state.classData[oldName];
        [state.speakingExams, state.participationExams].forEach(store => {
            Object.keys(store).forEach(key => {
                if (key.startsWith(oldName + '_')) {
                    store[newName + key.slice(oldName.length)] = store[key];
                    delete store[key];
                }
            });
        });
        if (bookReadingsByClass[oldName]) {
            bookReadingsByClass[newName] = bookReadingsByClass[oldName];
            delete bookReadingsByClass[oldName];
            saveBookTrackingData();
        }
        if (state.currentClass === oldName) state.currentClass = newName;
        saveAppState();
        renderClassSelectOptions();
        renderClassesModalList();
        renderAll();
        showToast(`${oldName} → ${newName} olarak değiştirildi.`, 'success');
        return true;
    }, { uppercase: true });
}

function deleteClass(clsName) {
    if (state.classList.length <= 1) return showToast('En az bir sınıf kalmalıdır.', 'warning');
    openConfirmModal('Sınıfı Sil', `${clsName} sınıfı ve tüm verileri (öğrenciler, notlar, konuşma/katılım puanları, kitap kayıtları) silinsin mi?`, () => {
        state.classList = state.classList.filter(c => c !== clsName);
        delete state.classData[clsName];
        [state.speakingExams, state.participationExams].forEach(store => {
            Object.keys(store).forEach(key => { if (key.startsWith(clsName + '_')) delete store[key]; });
        });
        if (bookReadingsByClass[clsName]) {
            delete bookReadingsByClass[clsName];
            saveBookTrackingData();
        }
        if (state.currentClass === clsName) state.currentClass = state.classList[0];
        saveAppState();
        renderClassSelectOptions();
        renderClassesModalList();
        renderAll();
        showToast('Sınıf silindi.', 'info');
    }, { actionLabel: 'Sil' });
}

// TEACHER SETTINGS MODAL
function openTeacherModal() {
    document.getElementById('inputTeacherName').value = state.teacherName || '';
    document.getElementById('inputAcademicYear').value = state.academicYear || '';
    document.getElementById('inputLessonName').value = state.lessonName || '';
    document.getElementById('teacherModal')?.classList.remove('hidden');
}

function closeTeacherModal() {
    document.getElementById('teacherModal')?.classList.add('hidden');
}

function saveTeacherSettings() {
    state.teacherName = document.getElementById('inputTeacherName')?.value.trim() || '';
    state.academicYear = document.getElementById('inputAcademicYear')?.value.trim() || state.academicYear;
    state.lessonName = document.getElementById('inputLessonName')?.value.trim().toLocaleUpperCase('tr-TR') || state.lessonName;
    saveAppState();
    renderAll();
    closeTeacherModal();
    showToast('Bilgiler güncellendi.', 'success');
}

// SPEAKING TOPICS MODAL
function openSpeakingTopicsModal() {
    renderSpeakingTopicsList();
    document.getElementById('speakingTopicsModal')?.classList.remove('hidden');
}

function closeSpeakingTopicsModal() {
    document.getElementById('speakingTopicsModal')?.classList.add('hidden');
    renderSpeakingExamView();
}

function renderSpeakingTopicsList() {
    const container = document.getElementById('speakingTopicsList');
    if (!container) return;
    container.innerHTML = '';

    const topics = getSpeakingExamData().topics || [];
    if (topics.length === 0) {
        container.innerHTML = `<div class="text-center py-4 text-xs font-semibold text-slate-400">Henüz konu eklenmedi.</div>`;
        return;
    }

    topics.forEach((top, idx) => {
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200/70 rounded-2xl text-xs';
        row.innerHTML = `
            <span class="font-bold text-slate-700">${idx + 1}. ${esc(top)}</span>
            <button onclick="removeSpeakingTopic(${idx})" class="text-rose-400 hover:text-rose-600 p-1">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        container.appendChild(row);
    });
}

function addSpeakingTopic() {
    const input = document.getElementById('newSpeakingTopicInput');
    const topicStr = input?.value.trim() || '';
    if (!topicStr) return;

    const examData = getSpeakingExamData();
    if (!examData.topics) examData.topics = [];
    examData.topics.push(topicStr);
    if (input) input.value = '';
    saveAppState();
    renderSpeakingTopicsList();
    showToast('Konu eklendi.', 'success');
}

function removeSpeakingTopic(idx) {
    const examData = getSpeakingExamData();
    if (examData.topics && examData.topics[idx] !== undefined) {
        examData.topics.splice(idx, 1);
        saveAppState();
        renderSpeakingTopicsList();
    }
}

// SPEAKING CRITERIA MODAL
function openSpeakingCriteriaModal() {
    renderSpeakingCriteriaModalList();
    document.getElementById('speakingCriteriaModal')?.classList.remove('hidden');
}

function closeSpeakingCriteriaModal() {
    document.getElementById('speakingCriteriaModal')?.classList.add('hidden');
}

function renderSpeakingCriteriaModalList() {
    const container = document.getElementById('speakingCriteriaList');
    if (!container) return;
    container.innerHTML = '';

    state.speakingCriteria.forEach((crit, idx) => {
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200/70 rounded-2xl text-xs gap-2';
        row.innerHTML = `
            <div class="flex items-center gap-2 flex-1">
                <span class="w-5 h-5 flex items-center justify-center rounded-full bg-sky-100 text-sky-800 font-extrabold text-[10px]">Ö${idx + 1}</span>
                <input type="text" value="${esc(crit.name)}" onchange="updateSpeakingCritName('${crit.id}', this.value)" class="flex-1 bg-white border border-slate-200 rounded-xl p-1.5 font-bold text-slate-700 focus:outline-none">
            </div>
            <input type="number" min="1" max="100" value="${crit.max}" onchange="updateSpeakingCritMax('${crit.id}', this.value)" class="w-12 text-center bg-white border border-slate-200 rounded-xl p-1.5 font-extrabold text-sky-800 focus:outline-none">
            <button onclick="deleteSpeakingCriteria('${crit.id}')" class="text-rose-400 hover:text-rose-600 p-1.5">
                <i class="fa-solid fa-trash-can text-xs"></i>
            </button>
        `;
        container.appendChild(row);
    });
}

function updateSpeakingCritName(id, val) {
    const crit = state.speakingCriteria.find(c => c.id === id);
    if (crit && val.trim()) {
        crit.name = val.trim();
        saveAppState();
        renderSpeakingExamView();
    }
}

function updateSpeakingCritMax(id, val) {
    const crit = state.speakingCriteria.find(c => c.id === id);
    let num = parseInt(val, 10);
    if (crit && !isNaN(num) && num > 0) {
        crit.max = num;
        saveAppState();
        renderSpeakingExamView();
    }
}

function addSpeakingCriteria() {
    const nameInput = document.getElementById('newSpeakingCritName');
    const maxInput = document.getElementById('newSpeakingCritMax');
    const name = nameInput?.value.trim() || '';
    const max = parseInt(maxInput?.value, 10) || 10;

    if (!name) return showToast('Lütfen ölçüt adı girin.', 'warning');

    state.speakingCriteria.push({ id: 'sc_' + Date.now(), name, max });
    if (nameInput) nameInput.value = '';
    saveAppState();
    renderSpeakingCriteriaModalList();
    renderSpeakingExamView();
    showToast('Ölçüt eklendi.', 'success');
}

function deleteSpeakingCriteria(id) {
    if (state.speakingCriteria.length <= 1) return showToast('En az bir ölçüt kalmalıdır.', 'warning');
    state.speakingCriteria = state.speakingCriteria.filter(c => c.id !== id);
    saveAppState();
    renderSpeakingCriteriaModalList();
    renderSpeakingExamView();
}

function promptResetSpeakingCriteria() {
    openConfirmModal('Ölçütleri Sıfırla', 'Konuşma ölçütleri varsayılan 10 kritere sıfırlansın mı?', () => {
        state.speakingCriteria = [...DEFAULT_SPEAKING_CRITERIA];
        state.speakingCriteriaFontSize = '10px';
        saveAppState();
        renderSpeakingCriteriaModalList();
        renderSpeakingExamView();
        showToast('Ölçütler sıfırlandı.', 'info');
    });
}

function promptResetData() {
    openConfirmModal('Tüm Verileri Sıfırla', 'Sınıflar, öğrenciler, tüm puanlar ve kitap kayıtları silinip örnek verilere dönülecek.\n\nŞu anki veriler "önceki hâle dön" için bir kez saklanır, yine de önce yedek almanız önerilir.', () => {
        saveSnapshot('Sıfırlamadan önce');
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(BOOK_CATALOG_KEY);
        localStorage.removeItem(BOOK_READINGS_KEY);
        bookCatalog = [];
        bookReadingsByClass = {};
        initDefaults();
        initBookTrackingData();
        renderClassSelectOptions();
        switchModule('yonetim');
        showToast('Sistem sıfırlandı.', 'info');
    }, { actionLabel: 'Sıfırla' });
}

// =========================================================
// EXCEL ÇIKTILARI
// =========================================================
const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

// Satır dizisinden sayfa oluşturur; başlık satırını birleştirir, sütun genişliklerini ayarlar
function appendSheet(wb, name, rows, headerRowIndex) {
    const ws = XLSX.utils.aoa_to_sheet(rows);
    const colCount = rows.reduce((m, r) => Math.max(m, r.length), 0);
    const widths = Array.from({ length: colCount }, (_, c) => {
        let w = 4;
        rows.forEach((r, ri) => {
            if (ri < headerRowIndex) return; // başlık/üst bilgi satırları genişliği bozmasın
            const v = r[c];
            if (v !== undefined && v !== null) w = Math.max(w, String(v).length + 2);
        });
        return { wch: Math.min(w, 42) };
    });
    ws['!cols'] = widths;
    if (colCount > 1) {
        ws['!merges'] = [];
        for (let r = 0; r < headerRowIndex; r++) {
            if (rows[r] && rows[r].length === 1) ws['!merges'].push({ s: { r, c: 0 }, e: { r, c: colCount - 1 } });
        }
    }
    let sheetName = String(name).replace(/[\\/?*[\]:]/g, '-').slice(0, 31);
    let n = 2;
    while (wb.SheetNames.includes(sheetName)) sheetName = `${String(name).slice(0, 28)} ${n++}`;
    XLSX.utils.book_append_sheet(wb, ws, sheetName);
}

function downloadWorkbook(wb, baseName) {
    const out = XLSX.write(wb, { bookType: 'xlsx', type: 'array', compression: true });
    const blob = new Blob([out], { type: XLSX_MIME });
    offerFile(blob, `${safeFileName(baseName)}_${todayStr()}.xlsx`, 'excel');
}

function classOf(cls) {
    return state.classData[cls] || createEmptyClassData();
}

function buildSinifRows(cls) {
    const cd = classOf(cls);
    const dates = cd.dates || [];
    const header1 = ['#', 'Öğrenci Adı Soyadı'];
    const header2 = ['', ''];
    dates.forEach(d => state.criteria.forEach((c, i) => {
        header1.push(i === 0 ? `${formatDateDisplay(d)} ${dayName(d)}` : '');
        header2.push(c.name);
    }));
    header1.push('Olumlu', 'Olumsuz', 'Gelmedi');
    header2.push('', '', '');

    const rows = [
        [`${state.academicYear} ${state.lessonName} - ${cls} SINIFI DEĞERLENDİRME ÇİZELGESİ`],
        [`Öğretmen: ${state.teacherName}`],
        [],
        header1,
        header2
    ];
    cd.students.forEach((s, idx) => {
        const ev = cd.evaluations[s.id] || {};
        const row = [idx + 1, s.name];
        let pos = 0, neg = 0, absent = 0;
        dates.forEach(d => state.criteria.forEach(crit => {
            const e = ev[`${d}_${crit.id}`];
            row.push(e ? e.symbol : '');
            if (!e) return;
            if (e.symbol === 'G') absent++;
            else if (isPositiveEval(e)) pos++;
            else if (e.color === 'rose') neg++;
        }));
        row.push(pos, neg, absent);
        rows.push(row);
    });

    const notes = cd.homeworkNotes || {};
    const noteDates = dates.filter(d => notes[d]);
    if (noteDates.length) {
        rows.push([], ['Tarih', 'Ödev / Ders Notu']);
        noteDates.forEach(d => rows.push([formatDateDisplay(d), notes[d]]));
    }
    return rows;
}

function buildKonusmaRows(cls, examKey) {
    const examData = state.speakingExams[`${cls}_${examKey}`] || { scores: {} };
    const maxTotal = speakingMaxTotal();
    const rows = [
        [`${state.academicYear} ${state.lessonName}`],
        [`${cls} SINIFI ${EXAM_TITLES[examKey]}`],
        [`Öğretmen: ${state.teacherName}`, '', `Tarih: ${examData.examDate ? formatDateDisplay(examData.examDate) : '-'}`],
        []
    ];
    const header = ['#', 'Öğrenci Adı Soyadı', 'Konuşma Konusu'];
    state.speakingCriteria.forEach((crit, i) => header.push(`Ö${i + 1}. ${crit.name} (${crit.max}p)`));
    header.push(`TOPLAM (${maxTotal})`, '%25 NOTU (25)');
    rows.push(header);

    classOf(cls).students.forEach((s, idx) => {
        const d = (examData.scores || {})[s.id] || {};
        let total = 0;
        const row = [idx + 1, s.name, d.topic || ''];
        state.speakingCriteria.forEach(crit => {
            const val = d[crit.id] !== undefined ? d[crit.id] : '';
            if (val !== '') total += parseFloat(val) || 0;
            row.push(val);
        });
        row.push(total, Number(toPercent25(total, maxTotal)));
        rows.push(row);
    });
    return rows;
}

function buildKatilimRows(cls, termKey) {
    const examData = state.participationExams[`${cls}_${termKey}`] || { scores: {} };
    const dateRangeStr = (examData.startDate && examData.endDate)
        ? `${formatDateDisplay(examData.startDate)} - ${formatDateDisplay(examData.endDate)}`
        : (examData.startDate ? formatDateDisplay(examData.startDate) : '-');
    const rows = [
        [`${state.academicYear} ${state.lessonName}`],
        [`${cls} SINIFI ${PARTICIPATION_TERM_TITLES[termKey]}`],
        [`Öğretmen: ${state.teacherName}`, '', `Tarih: ${dateRangeStr}`],
        []
    ];
    const header = ['#', 'Öğrenci Adı Soyadı'];
    state.participationCriteria.forEach((crit, i) => header.push(`K${i + 1}. ${crit.name} (${crit.max}p)`));
    header.push(`KATILIM TOPLAMI (${participationMaxTotal()})`);
    rows.push(header);

    classOf(cls).students.forEach((s, idx) => {
        const d = (examData.scores || {})[s.id] || {};
        let total = 0;
        const row = [idx + 1, s.name];
        state.participationCriteria.forEach(crit => {
            const val = d[crit.id] !== undefined ? d[crit.id] : '';
            if (val !== '') total += parseFloat(val) || 0;
            row.push(val);
        });
        row.push(total);
        rows.push(row);
    });
    return rows;
}

function buildBookRows(cls) {
    const readings = bookReadingsByClass[cls] || [];
    const students = classOf(cls).students;
    const rows = [
        [`${state.academicYear} ${state.lessonName} - ${cls} SINIFI KİTAP OKUMA RAPORU`],
        [`Öğretmen: ${state.teacherName}`],
        [],
        ['#', 'Öğrenci Adı Soyadı', 'Kitap Adı', 'Yazar', 'Yayınevi', 'Sayfa Sayısı', 'Başlama Tarihi', 'Bitirme Tarihi', 'Durum', 'Okuma Sayısı']
    ];
    readings.forEach((rec, idx) => {
        const st = students.find(s => s.id === rec.studentId);
        const bk = bookCatalog.find(b => b.id === rec.bookId);
        rows.push([
            idx + 1,
            st ? st.name : '',
            bk ? bk.title : '',
            bk ? bk.author : '',
            bk && bk.publisher ? bk.publisher : '',
            bk ? (parseInt(bk.pages, 10) || bk.pages) : '',
            rec.startDate ? formatDateDisplay(rec.startDate) : '',
            rec.endDate ? formatDateDisplay(rec.endDate) : '',
            rec.status,
            rec.readCount || 1
        ]);
    });
    return rows;
}

function buildBookSummaryRows(cls) {
    const readings = bookReadingsByClass[cls] || [];
    const rows = [
        [`${cls} SINIFI ÖĞRENCİ KİTAP OKUMA ÖZETİ`],
        [],
        [],
        ['#', 'Öğrenci Adı Soyadı', 'Bitirdiği Kitap', 'Okunan Sayfa', 'Şu An Okuduğu']
    ];
    classOf(cls).students.forEach((s, idx) => {
        const recs = readings.filter(r => r.studentId === s.id);
        const done = recs.filter(r => r.status === 'Tamamlandı');
        const pages = done.reduce((acc, r) => acc + (parseInt(bookCatalog.find(b => b.id === r.bookId)?.pages, 10) || 0), 0);
        const current = recs.find(r => r.status === 'Okuyor');
        const currentBook = current ? bookCatalog.find(b => b.id === current.bookId) : null;
        rows.push([idx + 1, s.name, done.length, pages, currentBook ? currentBook.title : '']);
    });
    return rows;
}

function hasScores(exam) {
    return !!(exam && ((exam.scores && Object.values(exam.scores).some(v => v && Object.keys(v).length)) || (exam.topics && exam.topics.length)));
}

function exportToExcel(type) {
    if (typeof XLSX === 'undefined') return showToast('Excel modülü yüklenemedi.', 'warning');
    const cls = state.currentClass;
    const wb = XLSX.utils.book_new();

    if (type === 'sinif') {
        appendSheet(wb, 'Sınıf Değerlendirme', buildSinifRows(cls), 3);
        downloadWorkbook(wb, `${cls}_Sinif_Degerlendirme`);
    } else if (type === 'konusma') {
        appendSheet(wb, 'Konuşma Sınavı', buildKonusmaRows(cls, state.speakingActiveExamKey), 4);
        downloadWorkbook(wb, `${cls}_Konusma_Sinavi_${state.speakingActiveExamKey.replace('_', '-')}`);
    } else if (type === 'katilim') {
        appendSheet(wb, 'Ders Katılımı', buildKatilimRows(cls, state.participationActiveTermKey), 4);
        downloadWorkbook(wb, `${cls}_Ders_Katilimi_${state.participationActiveTermKey.replace('_', '-')}`);
    }
}

// Sınıfın tüm modülleri tek Excel dosyasında (her biri ayrı sayfa)
function exportFullClassWorkbook() {
    if (typeof XLSX === 'undefined') return showToast('Excel modülü yüklenemedi.', 'warning');
    const cls = state.currentClass;
    const wb = XLSX.utils.book_new();

    appendSheet(wb, 'Değerlendirme', buildSinifRows(cls), 3);
    Object.keys(EXAM_TITLES).forEach(key => {
        if (hasScores(state.speakingExams[`${cls}_${key}`])) {
            appendSheet(wb, `Konuşma ${key.replace('_', '.')}`, buildKonusmaRows(cls, key), 4);
        }
    });
    Object.keys(PARTICIPATION_TERM_TITLES).forEach(key => {
        if (hasScores(state.participationExams[`${cls}_${key}`])) {
            appendSheet(wb, `Katılım ${key.replace('_', '.')}`, buildKatilimRows(cls, key), 4);
        }
    });
    if ((bookReadingsByClass[cls] || []).length) {
        appendSheet(wb, 'Kitap Okuma', buildBookRows(cls), 4);
        appendSheet(wb, 'Kitap Özeti', buildBookSummaryRows(cls), 4);
    }
    const studentRows = [[`${cls} SINIFI ÖĞRENCİ LİSTESİ`], [`${state.academicYear} • ${state.lessonName} • Öğretmen: ${state.teacherName}`], [], ['#', 'Öğrenci Adı Soyadı']];
    classOf(cls).students.forEach((s, i) => studentRows.push([i + 1, s.name]));
    appendSheet(wb, 'Öğrenci Listesi', studentRows, 4);

    downloadWorkbook(wb, `${cls}_Tum_Veriler`);
}
