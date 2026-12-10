// Daftar Tools pada Portal SAMZ TOOLS
const TOOLS_DATA = [
    {
        id: 'qr-generator',
        name: 'QR Code Generator Pro',
        category: 'generator',
        categoryLabel: 'Generator',
        desc: 'Buat kode QR instan untuk link website, alamat wallet kripto, atau teks.',
        badge: 'Populer',
        icon: '📱'
    },
    {
        id: 'password-generator',
        name: 'Strong Password Generator',
        category: 'generator',
        categoryLabel: 'Generator',
        desc: 'Hasilkan kata sandi acak tingkat tinggi untuk keamanan akun & server.',
        badge: 'Keamanan',
        icon: '🔐'
    },
    {
        id: 'json-formatter',
        name: 'JSON Formatter & Validator',
        category: 'developer',
        categoryLabel: 'Developer',
        desc: 'Rapikan struktur data JSON API dan periksa kesalahan sintaks secara instan.',
        badge: 'Dev',
        icon: '🧩'
    },
    {
        id: 'base64-tool',
        name: 'Base64 Encode / Decode',
        category: 'developer',
        categoryLabel: 'Developer',
        desc: 'Konversi teks atau token konfigurasi ke format Base64 dan sebaliknya.',
        badge: 'Dev',
        icon: '⚙️'
    },
    {
        id: 'hash-generator',
        name: 'SHA-256 Hash Generator',
        category: 'developer',
        categoryLabel: 'Developer',
        desc: 'Enkripsi satu arah SHA-256 menggunakan Web Crypto API bawaan browser.',
        badge: 'Kripto',
        icon: '🛡️'
    },
    {
        id: 'word-counter',
        name: 'Penghitung Kata & Karakter',
        category: 'text',
        categoryLabel: 'Teks & Utilitas',
        desc: 'Hitung jumlah kata, karakter, baris, dan estimasi waktu baca tulisan.',
        badge: 'Utilitas',
        icon: '📝'
    },
    {
        id: 'case-converter',
        name: 'Text Case Converter',
        category: 'text',
        categoryLabel: 'Teks & Utilitas',
        desc: 'Ubah format teks menjadi UPPERCASE, lowercase, Title Case, atau slug URL.',
        badge: 'Utilitas',
        icon: '🔤'
    },
    {
        id: 'crypto-donation-link',
        name: '19 Wallet Crypto + QR Donasi',
        category: 'generator',
        categoryLabel: 'Kripto & Donasi',
        desc: 'Akses langsung daftar 19 alamat koin kripto (TON, BTC, ETH, SOL, dll) beserta QR.',
        badge: 'Gratis Publik',
        icon: '💎',
        externalUrl: 'https://all-wallet-crypto-samzstore.vercel.app/'
    }
];

let currentCategory = 'all';
let authMode = 'login';
let currentUser = JSON.parse(localStorage.getItem('samz_tools_user') || 'null');

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
    renderTools();
});

// Update tampilan header & banner berdasarkan status login
function updateAuthUI() {
    const headerArea = document.getElementById('authHeaderArea');
    const banner = document.getElementById('statusBanner');
    const navLabel = document.getElementById('navAccountLabel');

    if (currentUser) {
        headerArea.innerHTML = `
            <div class="flex items-center gap-2">
                <span class="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full">
                    ● ${escapeHtml(currentUser.name)}
                </span>
                <button onclick="logoutUser()" class="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-rose-600/80 text-[11px] font-semibold text-slate-300 hover:text-white transition">
                    Keluar
                </button>
            </div>
        `;
        banner.className = "mx-4 mt-4 p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-transparent border border-emerald-500/30 flex items-start gap-3";
        banner.innerHTML = `
            <div class="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <div class="flex-1">
                <p class="text-xs font-bold text-emerald-300">Akses Penuh Aktif (${escapeHtml(currentUser.name)})</p>
                <p class="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                    Semua tools telah terbuka. Ketuk tombol <b>Gunakan Tool</b> pada kartu mana saja untuk mulai bekerja.
                </p>
            </div>
        `;
        navLabel.textContent = currentUser.name;
    } else {
        headerArea.innerHTML = `
            <button onclick="openAuthModal('login')" class="px-3.5 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition text-xs font-semibold text-white shadow-md shadow-indigo-600/25 flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/></svg>
                Masuk
            </button>
        `;
        banner.className = "mx-4 mt-4 p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-transparent border border-amber-500/30 flex items-start gap-3";
        banner.innerHTML = `
            <div class="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
            </div>
            <div class="flex-1">
                <p class="text-xs font-bold text-amber-300">Mode Pengunjung (Hanya Lihat)</p>
                <p class="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                    Kamu dapat melihat seluruh katalog tools. <span class="text-white font-semibold underline cursor-pointer" onclick="openAuthModal('login')">Login / Daftar</span> untuk membuka kunci dan menggunakannya.
                </p>
            </div>
        `;
        navLabel.textContent = 'Masuk';
    }
}

function setCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        if (btn.dataset.cat === cat) {
            btn.className = 'cat-btn active px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-600 text-white whitespace-nowrap';
        } else {
            btn.className = 'cat-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-800/80 text-slate-300 hover:bg-slate-700 whitespace-nowrap';
        }
    });
    renderTools();
}

// Render daftar kartu tools dalam tata letak potret
function renderTools() {
    const container = document.getElementById('toolsContainer');
    const query = document.getElementById('searchInput').value.toLowerCase().trim();

    const filtered = TOOLS_DATA.filter(tool => {
        const matchCat = currentCategory === 'all' || tool.category === currentCategory;
        const matchQuery = tool.name.toLowerCase().includes(query) || tool.desc.toLowerCase().includes(query);
        return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="text-center py-10 glass-card rounded-2xl">
                <p class="text-sm font-bold text-slate-300">Tool tidak ditemukan</p>
                <p class="text-xs text-slate-500 mt-1">Coba kata kunci pencarian yang lain.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(tool => {
        const isExternal = Boolean(tool.externalUrl);
        const isUnlocked = Boolean(currentUser) || isExternal;

        let actionButton = '';
        if (isExternal) {
            actionButton = `
                <a href="${tool.externalUrl}" target="_blank" rel="noopener noreferrer" class="w-full mt-3 py-2.5 px-4 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center justify-center gap-2 transition">
                    <span>Buka Halaman 19 Crypto & QR</span>
                    <span>↗</span>
                </a>
            `;
        } else if (isUnlocked) {
            actionButton = `
                <button onclick="openTool('${tool.id}')" class="w-full mt-3 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 transition">
                    <span>Gunakan Tool Sekarang</span>
                    <span>→</span>
                </button>
            `;
        } else {
            actionButton = `
                <button onclick="openAuthModal('login', '${tool.name}')" class="w-full mt-3 py-2.5 px-4 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-xs flex items-center justify-center gap-2 transition">
                    <svg class="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                    <span>Terkunci — Login untuk Menggunakan</span>
                </button>
            `;
        }

        return `
            <article class="glass-card rounded-2xl p-4 transition hover:border-slate-600/80">
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-center gap-3">
                        <div class="w-11 h-11 rounded-2xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center text-xl shrink-0">
                            ${tool.icon}
                        </div>
                        <div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <h3 class="text-sm font-bold text-white leading-snug">${tool.name}</h3>
                            </div>
                            <span class="inline-block mt-0.5 text-[10px] font-semibold text-indigo-400">${tool.categoryLabel}</span>
                        </div>
                    </div>
                    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${isUnlocked ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'} shrink-0">
                        ${isUnlocked ? 'Terbuka' : 'Preview'}
                    </span>
                </div>
                <p class="text-xs text-slate-400 mt-2.5 leading-relaxed">${tool.desc}</p>
                ${actionButton}
            </article>
        `;
    }).join('');
}

// --- SISTEM LOGIN & REGISTER (CLIENT-SIDE DEMO / SIAP INTEGRASI BACKEND) ---
function openAuthModal(mode = 'login', targetToolName = '') {
    authMode = mode;
    switchAuthTab(mode);
    const desc = document.getElementById('authModalDesc');
    if (targetToolName) {
        desc.innerHTML = `Tool <strong class="text-white">${escapeHtml(targetToolName)}</strong> hanya dapat dijalankan oleh pengguna terdaftar. Masuk sekarang untuk langsung membukanya.`;
    } else {
        desc.textContent = 'Pengunjung tanpa login hanya dapat melihat katalog tools. Masuk atau buat akun untuk memakai semua fitur.';
    }
    const modal = document.getElementById('authModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function switchAuthTab(mode) {
    authMode = mode;
    const tabLogin = document.getElementById('tabLogin');
    const tabRegister = document.getElementById('tabRegister');
    const nameWrap = document.getElementById('nameFieldWrap');
    const submitBtn = document.getElementById('authSubmitBtn');

    if (mode === 'login') {
        tabLogin.className = 'py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white transition';
        tabRegister.className = 'py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition';
        nameWrap.classList.add('hidden');
        submitBtn.textContent = 'Masuk & Buka Semua Tools';
    } else {
        tabRegister.className = 'py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white transition';
        tabLogin.className = 'py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition';
        nameWrap.classList.remove('hidden');
        submitBtn.textContent = 'Daftar Akun & Buka Tools';
    }
}

function handleAuthSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('authEmail').value.trim();
    const nameInput = document.getElementById('authName').value.trim();
    const displayName = nameInput || email.split('@')[0] || 'Member';

    currentUser = {
        name: displayName,
        email: email,
        loggedInAt: new Date().toISOString()
    };
    localStorage.setItem('samz_tools_user', JSON.stringify(currentUser));
    closeAuthModal();
    updateAuthUI();
    renderTools();
    showToast(`Selamat datang, ${displayName}! Semua tools terbuka.`);
}

function demoQuickLogin() {
    currentUser = {
        name: 'SamzMember',
        email: 'member@samzstore.id',
        loggedInAt: new Date().toISOString()
    };
    localStorage.setItem('samz_tools_user', JSON.stringify(currentUser));
    closeAuthModal();
    updateAuthUI();
    renderTools();
    showToast('Login Demo berhasil! Semua tools aktif.');
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('samz_tools_user');
    updateAuthUI();
    renderTools();
    showToast('Kamu keluar ke Mode Pengunjung.');
}

function handleAccountNav() {
    if (currentUser) {
        if (confirm(`Masuk sebagai ${currentUser.name}. Ingin keluar akun?`)) {
            logoutUser();
        }
    } else {
        openAuthModal('login');
    }
}

// --- WORKSPACE TOOLS (HANYA BISA DIAKSES JIKA SUDAH LOGIN) ---
function openTool(toolId) {
    if (!currentUser) {
        openAuthModal('login');
        return;
    }
    const tool = TOOLS_DATA.find(t => t.id === toolId);
    if (!tool) return;

    document.getElementById('wsCategory').textContent = tool.categoryLabel;
    document.getElementById('wsTitle').textContent = tool.name;
    const body = document.getElementById('wsBody');

    if (toolId === 'qr-generator') {
        body.innerHTML = `
            <div>
                <label class="block text-xs font-semibold text-slate-300 mb-1.5">Masukkan Teks atau URL</label>
                <input type="text" id="qrText" value="https://all-wallet-crypto-samzstore.vercel.app/" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white">
            </div>
            <button onclick="generateQR()" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white">Buat QR Code</button>
            <div id="qrResult" class="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <img id="qrImage" src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://all-wallet-crypto-samzstore.vercel.app/" alt="QR Code" class="rounded-xl bg-white p-2">
                <p class="text-[11px] text-slate-400 mt-2">Siap dipindai kamera HP</p>
            </div>
        `;
    } else if (toolId === 'password-generator') {
        body.innerHTML = `
            <div>
                <label class="block text-xs font-semibold text-slate-300 mb-1">Panjang Karakter: <span id="pwLenVal" class="text-indigo-400 font-bold">16</span></label>
                <input type="range" id="pwLen" min="8" max="32" value="16" oninput="document.getElementById('pwLenVal').textContent=this.value" class="w-full accent-indigo-500">
            </div>
            <button onclick="generatePassword()" class="w-full py-2.5 rounded-xl bg-indigo-600 text-xs font-bold text-white">Generate Password Baru</button>
            <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
                <code id="pwOutput" class="text-xs text-emerald-400 font-mono break-all">Klik tombol di atas</code>
                <button onclick="copyText(document.getElementById('pwOutput').textContent)" class="px-3 py-1.5 rounded-lg bg-slate-800 text-[11px] font-bold text-white shrink-0">Salin</button>
            </div>
        `;
        setTimeout(generatePassword, 50);
    } else if (toolId === 'json-formatter') {
        body.innerHTML = `
            <textarea id="jsonInput" rows="5" placeholder='{"store":"SAMZSTORE","coins":19}' class="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-white"></textarea>
            <div class="grid grid-cols-2 gap-2">
                <button onclick="formatJSON(true)" class="py-2 rounded-xl bg-indigo-600 text-xs font-bold text-white">Rapikan (Beautify)</button>
                <button onclick="formatJSON(false)" class="py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-200">Padatkan (Minify)</button>
            </div>
            <pre id="jsonOutput" class="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-cyan-300 overflow-x-auto min-h-[80px]">Hasil akan muncul di sini...</pre>
        `;
    } else if (toolId === 'base64-tool') {
        body.innerHTML = `
            <textarea id="b64Input" rows="4" placeholder="Masukkan teks biasa atau kode Base64..." class="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"></textarea>
            <div class="grid grid-cols-2 gap-2">
                <button onclick="runBase64('encode')" class="py-2 rounded-xl bg-indigo-600 text-xs font-bold text-white">Encode Base64</button>
                <button onclick="runBase64('decode')" class="py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-200">Decode Base64</button>
            </div>
            <div class="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <p id="b64Output" class="text-xs font-mono text-emerald-400 break-all">Hasil...</p>
                <button onclick="copyText(document.getElementById('b64Output').textContent)" class="mt-2 px-3 py-1 rounded-lg bg-slate-800 text-[11px] font-semibold text-white">Salin Hasil</button>
            </div>
        `;
    } else if (toolId === 'hash-generator') {
        body.innerHTML = `
            <input type="text" id="hashInput" placeholder="Ketik teks untuk di-hash SHA-256..." oninput="runSha256()" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white">
            <div class="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span class="text-[10px] text-slate-400 block mb-1">SHA-256 Digest:</span>
                <p id="hashOutput" class="text-xs font-mono text-amber-300 break-all">-</p>
                <button onclick="copyText(document.getElementById('hashOutput').textContent)" class="mt-2 px-3 py-1 rounded-lg bg-slate-800 text-[11px] font-semibold text-white">Salin Hash</button>
            </div>
        `;
    } else if (toolId === 'word-counter') {
        body.innerHTML = `
            <textarea id="wcInput" rows="5" oninput="countWords()" placeholder="Tempel atau ketik paragraf di sini..." class="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"></textarea>
            <div class="grid grid-cols-3 gap-2 text-center">
                <div class="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <div id="wcWords" class="text-base font-extrabold text-indigo-400">0</div>
                    <div class="text-[10px] text-slate-400">Kata</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <div id="wcChars" class="text-base font-extrabold text-cyan-400">0</div>
                    <div class="text-[10px] text-slate-400">Karakter</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <div id="wcLines" class="text-base font-extrabold text-emerald-400">0</div>
                    <div class="text-[10px] text-slate-400">Baris</div>
                </div>
            </div>
        `;
    } else if (toolId === 'case-converter') {
        body.innerHTML = `
            <textarea id="caseInput" rows="4" placeholder="Ketik teks di sini..." class="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"></textarea>
            <div class="grid grid-cols-3 gap-2">
                <button onclick="convertCase('upper')" class="py-2 rounded-xl bg-indigo-600 text-[11px] font-bold text-white">UPPERCASE</button>
                <button onclick="convertCase('lower')" class="py-2 rounded-xl bg-slate-800 text-[11px] font-bold text-white">lowercase</button>
                <button onclick="convertCase('slug')" class="py-2 rounded-xl bg-slate-800 text-[11px] font-bold text-white">url-slug</button>
            </div>
            <button onclick="copyText(document.getElementById('caseInput').value)" class="w-full py-2 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold">Salin Teks</button>
        `;
    }

    const modal = document.getElementById('toolWorkspaceModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeWorkspace() {
    const modal = document.getElementById('toolWorkspaceModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Helper Functions for Tools
function generateQR() {
    const val = encodeURIComponent(document.getElementById('qrText').value.trim() || 'https://samzstore.id');
    document.getElementById('qrImage').src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${val}`;
}

function generatePassword() {
    const len = parseInt(document.getElementById('pwLen').value, 10);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=';
    const array = new Uint32Array(len);
    crypto.getRandomValues(array);
    let pw = '';
    for (let i = 0; i < len; i++) {
        pw += chars[array[i] % chars.length];
    }
    document.getElementById('pwOutput').textContent = pw;
}

function formatJSON(pretty) {
    const raw = document.getElementById('jsonInput').value;
    const out = document.getElementById('jsonOutput');
    try {
        const parsed = JSON.parse(raw);
        out.textContent = pretty ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed);
        out.className = 'p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-cyan-300 overflow-x-auto';
    } catch (err) {
        out.textContent = 'Error JSON tidak valid: ' + err.message;
        out.className = 'p-3 rounded-xl bg-slate-950 border border-rose-500/50 text-[11px] text-rose-400 overflow-x-auto';
    }
}

function runBase64(action) {
    const val = document.getElementById('b64Input').value;
    const out = document.getElementById('b64Output');
    try {
        out.textContent = action === 'encode' ? btoa(unescape(encodeURIComponent(val))) : decodeURIComponent(escape(atob(val)));
    } catch (e) {
        out.textContent = 'Format Base64 tidak valid.';
    }
}

async function runSha256() {
    const text = document.getElementById('hashInput').value;
    const out = document.getElementById('hashOutput');
    if (!text) { out.textContent = '-'; return; }
    const msgBuffer = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    out.textContent = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function countWords() {
    const text = document.getElementById('wcInput').value;
    const trimmed = text.trim();
    document.getElementById('wcWords').textContent = trimmed ? trimmed.split(/\s+/).length : 0;
    document.getElementById('wcChars').textContent = text.length;
    document.getElementById('wcLines').textContent = text ? text.split(/\r\n|\r|\n/).length : 0;
}

function convertCase(type) {
    const el = document.getElementById('caseInput');
    if (type === 'upper') el.value = el.value.toUpperCase();
    if (type === 'lower') el.value = el.value.toLowerCase();
    if (type === 'slug') el.value = el.value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
}

function copyText(text) {
    navigator.clipboard.writeText(text).then(() => showToast('Teks berhasil disalin!'));
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 2500);
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function escapeHtml(str) {
    return str.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}
