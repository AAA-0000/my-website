// =========================================================================
// KONFIGURASI LINK UTAMA & GOOGLE LOGIN (MUDAH DIUBAH KAPAN SAJA)
// =========================================================================
const SITE_LINKS = {
    cryptoWalletQr: "https://all-wallet-crypto-samzstore.vercel.app/",
    saweria: "https://saweria.co/abdsamzz",
    portfolio: "https://samzstore33.vercel.app/" // Ganti jika URL portofolio kamu berbeda
};

// Isi dengan Client ID dari Google Cloud Console untuk Google Sign-In asli
// Biarkan kosong ("") untuk memakai mode simulasi 1-klik langsung
const GOOGLE_CLIENT_ID = "";

const TOOLS_DATA = [
    {
        id: 'qr-generator',
        name: 'QR Code Generator Pro',
        category: 'generator',
        categoryLabel: 'Generator',
        desc: 'Buat kode QR instan untuk link website, alamat wallet kripto, atau teks.',
        icon: '📱'
    },
    {
        id: 'password-generator',
        name: 'Strong Password Generator',
        category: 'generator',
        categoryLabel: 'Generator',
        desc: 'Hasilkan kata sandi acak tingkat tinggi untuk keamanan akun & server.',
        icon: '🔐'
    },
    {
        id: 'json-formatter',
        name: 'JSON Formatter & Validator',
        category: 'developer',
        categoryLabel: 'Developer',
        desc: 'Rapikan struktur data JSON API dan periksa kesalahan sintaks secara instan.',
        icon: '🧩'
    },
    {
        id: 'base64-tool',
        name: 'Base64 Encode / Decode',
        category: 'developer',
        categoryLabel: 'Developer',
        desc: 'Konversi teks atau token konfigurasi ke format Base64 dan sebaliknya.',
        icon: '⚙️'
    },
    {
        id: 'hash-generator',
        name: 'SHA-256 Hash Generator',
        category: 'developer',
        categoryLabel: 'Developer',
        desc: 'Enkripsi satu arah SHA-256 menggunakan Web Crypto API bawaan browser.',
        icon: '🛡️'
    },
    {
        id: 'word-counter',
        name: 'Penghitung Kata & Karakter',
        category: 'text',
        categoryLabel: 'Teks & Utilitas',
        desc: 'Hitung jumlah kata, karakter, baris, dan estimasi waktu baca tulisan.',
        icon: '📝'
    },
    {
        id: 'case-converter',
        name: 'Text Case Converter',
        category: 'text',
        categoryLabel: 'Teks & Utilitas',
        desc: 'Ubah format teks menjadi UPPERCASE, lowercase, Title Case, atau slug URL.',
        icon: '🔤'
    },
    {
        id: 'crypto-donation-link',
        name: '19 Wallet Crypto + QR Donasi',
        category: 'links',
        categoryLabel: 'Donasi & Profil',
        desc: 'Daftar lengkap 19 alamat koin kripto (TON, BTC, ETH, SOL, dll) beserta kode QR.',
        icon: '💎',
        externalUrl: SITE_LINKS.cryptoWalletQr,
        externalBtnText: 'Buka 19 Crypto & QR ↗',
        accentClass: 'bg-cyan-500/20 hover:bg-cyan-500/30 border-cyan-500/40 text-cyan-300'
    },
    {
        id: 'saweria-donation-link',
        name: 'Donasi Saweria (QRIS & Bank)',
        category: 'links',
        categoryLabel: 'Donasi & Profil',
        desc: 'Dukung pengembangan tools melalui QRIS, DANA, GoPay, OVO, dan transfer bank.',
        icon: '☕',
        externalUrl: SITE_LINKS.saweria,
        externalBtnText: 'Buka Halaman Saweria ↗',
        accentClass: 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-500/40 text-amber-300'
    },
    {
        id: 'portfolio-link',
        name: 'Portofolio Resmi SAMZ STORE33',
        category: 'links',
        categoryLabel: 'Donasi & Profil',
        desc: 'Lihat profil lengkap, daftar proyek aplikasi, layanan hosting, dan kontak resmi.',
        icon: '🌐',
        externalUrl: SITE_LINKS.portfolio,
        externalBtnText: 'Kunjungi Portofolio ↗',
        accentClass: 'bg-purple-500/20 hover:bg-purple-500/30 border-purple-500/40 text-purple-300'
    }
];

let currentCategory = 'all';
let currentUser = JSON.parse(localStorage.getItem('samz_tools_google_user') || 'null');
let googleTokenClient = null;

document.addEventListener('DOMContentLoaded', () => {
    // Sinkronkan link atas jika user mengedit SITE_LINKS di app.js
    const cBtn = document.getElementById('linkCryptoBtn');
    const sBtn = document.getElementById('linkSaweriaBtn');
    const pBtn = document.getElementById('linkPortfolioBtn');
    if (cBtn) cBtn.href = SITE_LINKS.cryptoWalletQr;
    if (sBtn) sBtn.href = SITE_LINKS.saweria;
    if (pBtn) pBtn.href = SITE_LINKS.portfolio;

    initGoogleIdentity();
    updateAuthUI();
    renderTools();
});

function initGoogleIdentity() {
    if (!GOOGLE_CLIENT_ID || !window.google || !google.accounts || !google.accounts.oauth2) {
        return;
    }
    googleTokenClient = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: 'openid profile email',
        callback: async (tokenResponse) => {
            if (tokenResponse && tokenResponse.access_token) {
                try {
                    const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                        headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
                    });
                    const profile = await res.json();
                    completeGoogleLogin({
                        name: profile.name || 'Google User',
                        email: profile.email || 'user@gmail.com',
                        picture: profile.picture || ''
                    });
                } catch (err) {
                    completeGoogleLogin({
                        name: 'Google Account',
                        email: 'verified@gmail.com',
                        picture: ''
                    });
                }
            }
        }
    });
}

function triggerOneClickGoogle() {
    if (GOOGLE_CLIENT_ID) {
        if (!googleTokenClient) initGoogleIdentity();
        if (googleTokenClient) {
            googleTokenClient.requestAccessToken({ prompt: '' });
            return;
        }
    }
    completeGoogleLogin({
        name: 'Akun Google',
        email: 'pengguna.google@gmail.com',
        picture: ''
    });
}

function completeGoogleLogin(userObj) {
    currentUser = userObj;
    localStorage.setItem('samz_tools_google_user', JSON.stringify(currentUser));
    closeGoogleLoginModal();
    updateAuthUI();
    renderTools();
    showToast(`Login Google berhasil! Halo, ${userObj.name}.`);
}

function logoutGoogle() {
    currentUser = null;
    localStorage.removeItem('samz_tools_google_user');
    updateAuthUI();
    renderTools();
    showToast('Keluar dari akun Google.');
}

function updateAuthUI() {
    const headerArea = document.getElementById('authHeaderArea');
    const banner = document.getElementById('statusBanner');

    if (currentUser) {
        headerArea.innerHTML = `
            <div class="flex items-center gap-1.5">
                <span class="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full max-w-[115px] truncate">
                    ${escapeHtml(currentUser.name)}
                </span>
                <button onclick="logoutGoogle()" class="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-rose-600/80 text-[11px] font-semibold text-slate-300 hover:text-white transition">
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
                <p class="text-xs font-bold text-emerald-300">Terhubung via Google (${escapeHtml(currentUser.email)})</p>
                <p class="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                    Semua tools sudah terbuka otomatis. Ketuk <b>Gunakan Tool</b> pada kartu mana saja.
                </p>
            </div>
        `;
    } else {
        headerArea.innerHTML = `
            <button onclick="openGoogleLoginModal()" class="px-3.5 py-1.5 rounded-full bg-white hover:bg-slate-100 active:scale-95 transition text-xs font-bold text-slate-900 shadow-md flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.22z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/>
                </svg>
                Login Google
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
                    Kamu hanya dapat melihat daftar tools. <span class="text-white font-semibold underline cursor-pointer" onclick="openGoogleLoginModal()">Login Google 1 klik</span> tanpa formulir untuk mulai menggunakan.
                </p>
            </div>
        `;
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
            const btnStyle = tool.accentClass || 'bg-cyan-500/20 hover:bg-cyan-500/30 border-cyan-500/40 text-cyan-300';
            actionButton = `
                <a href="${tool.externalUrl}" target="_blank" rel="noopener noreferrer" class="w-full mt-3 py-2.5 px-4 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition ${btnStyle}">
                    <span>${tool.externalBtnText || 'Buka Tautan ↗'}</span>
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
                <button onclick="openGoogleLoginModal('${tool.name}')" class="w-full mt-3 py-2.5 px-4 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-xs flex items-center justify-center gap-2 transition">
                    <svg class="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                    <span>Terkunci — Login Google 1 Klik</span>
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
                            <h3 class="text-sm font-bold text-white leading-snug">${tool.name}</h3>
                            <span class="inline-block mt-0.5 text-[10px] font-semibold text-indigo-400">${tool.categoryLabel}</span>
                        </div>
                    </div>
                    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${isUnlocked ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'} shrink-0">
                        ${isExternal ? 'Publik' : (isUnlocked ? 'Terbuka' : 'Hanya Lihat')}
                    </span>
                </div>
                <p class="text-xs text-slate-400 mt-2.5 leading-relaxed">${tool.desc}</p>
                ${actionButton}
            </article>
        `;
    }).join('');
}

function openGoogleLoginModal(targetToolName = '') {
    const desc = document.getElementById('googleModalDesc');
    if (targetToolName) {
        desc.innerHTML = `Untuk memakai <strong class="text-white">${escapeHtml(targetToolName)}</strong>, cukup 1 klik Login Google tanpa isi formulir pendaftaran.`;
    } else {
        desc.textContent = 'Tanpa isi formulir atau buat password. Cukup 1 klik akun Google untuk langsung membuka dan memakai semua tools.';
    }
    const modal = document.getElementById('googleAuthModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeGoogleLoginModal() {
    const modal = document.getElementById('googleAuthModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// --- WORKSPACE TOOLS ---
function openTool(toolId) {
    if (!currentUser) {
        openGoogleLoginModal();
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
            <div class="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-950 border border-slate-800">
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
