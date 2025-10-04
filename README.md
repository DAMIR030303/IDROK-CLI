# IDROK CLI

🚀 **IDROK CLI** - Kuchli va moslashuvchan command-line interface asbobi

## ✨ Xususiyatlar

- 🔧 **Avtomatik deployment** - GitHub Actions bilan to'liq avtomatlashtirilgan
- 🔒 **Xavfsizlik** - OAuth credentials va secret fayllar himoyalangan
- 📦 **Modulli arxitektura** - Kengaytiriladigan va moslashuvchan
- 🎯 **TypeScript** - To'liq type safety
- 🧪 **Test coverage** - Keng qamrovli testlar
- 📚 **Hujjatlar** - To'liq qo'llanma va misollar

## 🚀 Tezkor boshlash

### O'rnatish

```bash
# Repository ni clone qiling
git clone https://github.com/DAMIR030303/IDROK-CLI.git
cd IDROK-CLI

# Dependencies o'rnating
npm install

# Loyihani ishga tushiring
npm start
```

### Avtomatik deployment

```bash
# Local deployment
npm run auto-deploy

# Faqat testlar
npm run auto-test

# Avtomatik scheduling
npm run auto-schedule
```

## 📋 Mavjud buyruqlar

- `npm start` - Loyihani ishga tushirish
- `npm run auto-deploy` - Avtomatik deployment
- `npm run auto-test` - Testlar ishga tushirish
- `npm run auto-schedule` - Avtomatik scheduling
- `npm run build` - Loyihani build qilish
- `npm test` - Testlar ishga tushirish

## 🔧 Sozlash

### GitHub Actions

Loyiha avtomatik ravishda:
- Har kuni 6:00 da test va build qiladi
- Push qilganda quality check o'tkazadi
- Pull request da barcha testlarni ishga tushiradi

### Xavfsizlik

- OAuth credentials `.gitignore` da himoyalangan
- Secret fayllar avtomatik ravishda filtrlangan
- GitHub Push Protection yoqilgan

## 📁 Loyiha struktura

```
IDROK-CLI/
├── .github/workflows/     # GitHub Actions workflows
├── packages/              # Modullar
│   ├── cli/              # CLI interface
│   ├── core/             # Asosiy funksionallik
│   └── test-utils/       # Test yordamchilari
├── scripts/              # Build va deployment scriptlari
├── docs/                 # Hujjatlar
└── integration-tests/    # Integration testlar
```

## 🤝 Hissa qo'shish

1. Repository ni fork qiling
2. Yangi branch yarating: `git checkout -b feature/yangi-xususiyat`
3. O'zgarishlarni commit qiling: `git commit -m 'feat: yangi xususiyat qo'shildi'`
4. Branch ni push qiling: `git push origin feature/yangi-xususiyat`
5. Pull request yarating

## 📄 Litsenziya

Bu loyiha MIT litsenziyasi ostida tarqatilmoqda. Batafsil ma'lumot uchun [LICENSE](LICENSE) faylini ko'ring.

## 📞 Bog'lanish

- **Repository**: https://github.com/DAMIR030303/IDROK-CLI
- **Issues**: https://github.com/DAMIR030303/IDROK-CLI/issues
- **Discussions**: https://github.com/DAMIR030303/IDROK-CLI/discussions

## 🙏 Minnatdorchilik

Bu loyiha quyidagi ochiq manba loyihalariga asoslangan:
- [Gemini CLI](https://github.com/google-gemini/gemini-cli) - Asosiy CLI framework
- [Node.js](https://nodejs.org/) - Runtime environment
- [TypeScript](https://www.typescriptlang.org/) - Type system

---

⭐ **Agar loyiha sizga yordam berdi bo'lsa, star qo'ying!**
