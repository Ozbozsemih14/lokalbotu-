# Tech Stack
## LokalBotu

---

## Neden Bu Teknolojiler?

Basit, ücretsiz başlangıç, hızlı geliştirme, Vercel'e kolay deploy.

---

## Stack

### Frontend
**Next.js 14 (App Router)**
- React tabanlı, Vercel ile mükemmel uyum
- API route'ları built-in, ayrı backend gerekmez
- `app/[slug]/page.tsx` → her işletmeye özel URL

**Tailwind CSS**
- Hızlı stil yazımı
- Mobil uyumluluk kolay

### AI
**Claude API - claude-haiku-4-5**
- Hızlı yanıt süresi
- Düşük maliyet (1000 mesaj = birkaç dolar)
- Türkçe çok iyi

### Database (MVP sonrası)
**Supabase**
- Ücretsiz başlangıç planı
- MVP'de JSON dosyası kullanılır, Supabase sonra eklenir

### Deploy
**Vercel**
- Ücretsiz plan yeterli MVP için
- GitHub'a push = otomatik deploy
- Custom domain eklenebilir

---

## Klasör Yapısı

```
lokalbotu/
├── app/
│   ├── [slug]/
│   │   └── page.tsx          # İşletmeye özel chatbot sayfası
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # Claude API endpoint
│   ├── layout.tsx
│   └── page.tsx              # Ana sayfa (landing)
├── data/
│   └── isletmeler/
│       └── demo-restoran.json # İşletme bilgileri
├── components/
│   ├── ChatWindow.tsx
│   ├── ChatMessage.tsx
│   └── ChatInput.tsx
├── lib/
│   └── claude.ts             # Claude API helper
├── docs/                     # Proje dökümanları
├── .env.local                # API keys (git'e gitmez)
├── .gitignore
└── README.md
```

---

## Environment Variables

```
ANTHROPIC_API_KEY=sk-ant-...
```

---

## Maliyet Tahmini

| Servis | Plan | Maliyet |
|--------|------|---------|
| Vercel | Hobby (ücretsiz) | 0 TL |
| Supabase | Free tier | 0 TL |
| Claude API | Pay as you go | ~50-200 TL/ay (kullanıma göre) |
| Domain | lokalbotu.com.tr | ~300 TL/yıl |

**Başlangıç maliyeti neredeyse sıfır.**
