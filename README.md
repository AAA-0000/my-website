# SAMZ TOOLS - Portal Multi-Tools (Portrait Mobile-First)

Website portal kumpulan utilitas digital dengan desain **Potret (Mobile-First)**, sistem **Preview Terkunci untuk Pengunjung (Guest)**, **Akses Penuh setelah Login**, serta integrasi langsung ke halaman **19 Wallet Kripto & QR Donasi**.

## Fitur Utama
1. **Tampilan Potret (Mobile App Style):** Dioptimalkan khusus untuk layar ponsel potret (`max-width: 480px`) dengan navigasi bawah (*bottom bar*).
2. **Mode Pengunjung vs Member (Login Gating):**
   - **Tanpa Login:** Pengunjung dapat melihat seluruh daftar tools, mencari, dan memfilter kategori, namun tombol aksi terkunci.
   - **Setelah Login:** Seluruh tools otomatis terbuka dan dapat langsung dijalankan.
3. **Terhubung ke 19 Crypto Wallet + QR:** Tombol akses cepat di kartu utama dan navigasi bawah mengarah langsung ke `https://all-wallet-crypto-samzstore.vercel.app/`.
4. **Siap Deploy ke GitHub & Vercel:** Tanpa perlu proses *build* rumit.

## Cara Upload ke GitHub & Vercel
1. Ekstrak file `.zip` ini.
2. Upload ketiga file (`index.html`, `app.js`, `vercel.json`) ke repository GitHub baru kamu.
3. Buka [Vercel](https://vercel.com), klik **Add New Project**, pilih repository GitHub tersebut, lalu klik **Deploy**.
