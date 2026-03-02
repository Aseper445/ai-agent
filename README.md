# 🤖 AI Chat — Panduan Deploy ke Vercel

## 📁 Struktur File
```
ai-chat-project/
├── index.html        ← tampilan chat
├── vercel.json       ← konfigurasi Vercel
└── api/
    └── chat.js       ← backend (API key aman di sini)
```

---

## 🚀 Cara Deploy (lewat HP)

### Langkah 1 — Buat Repo GitHub
1. Buka [github.com](https://github.com) → login
2. Tap **+** → **New repository**
3. Nama repo: `ai-chat` → pilih **Public** → **Create repository**

### Langkah 2 — Upload File ke GitHub
1. Di halaman repo, tap **Add file** → **Upload files**
2. Upload `index.html` dan `vercel.json` dulu
3. Tap **Commit changes**
4. Sekarang buat folder `api`:
   - Tap **Add file** → **Create new file**
   - Ketik nama file: `api/chat.js` (ketik slash untuk buat folder)
   - Copy-paste isi file `chat.js` ke editor
   - Tap **Commit changes**

### Langkah 3 — Deploy ke Vercel
1. Buka [vercel.com](https://vercel.com) → **Sign up with GitHub**
2. Tap **Add New Project** → pilih repo `ai-chat`
3. Tap **Deploy** — tunggu selesai

### Langkah 4 — Set API Key (PENTING!)
1. Di dashboard Vercel → pilih project `ai-chat`
2. Tap **Settings** → **Environment Variables**
3. Tambah variable baru:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** API key Gemini kamu
   - Tap **Save**
4. Pergi ke tab **Deployments** → tap **⋯** → **Redeploy**

### Langkah 5 — Selesai! 🎉
Buka URL Vercel kamu, contoh: `https://ai-chat-namakamu.vercel.app`

---

## 🎭 Fitur Mode AI
Tap tombol **Mode** di chat untuk ganti karakter AI:
- 😇 **Baik** — ramah & sopan
- 😈 **Jahat** — sarkastik & blak-blakan  
- 🕌 **Alim** — religius & bijak
- ✏️ **Custom** — tulis prompt sendiri

## 🔍 Fitur Search
Tap **Search** untuk aktifkan Google Search — Gemini otomatis browsing internet.

---

## ⚠️ Catatan
- API Key **TIDAK** ada di `index.html` atau `chat.js` — aman untuk di-upload ke GitHub
- API Key hanya ada di Environment Variables Vercel yang terenkripsi
- Gratis untuk penggunaan normal (Vercel free tier + Gemini free tier)
