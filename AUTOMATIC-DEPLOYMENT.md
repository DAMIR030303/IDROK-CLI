# IDROK CLI - Avtomatik Deployment Sozlamasi

## 🚀 Avtomatik Push va Deployment

Bu loyiha GitHub Actions va Node.js scriptlari yordamida to'liq avtomatlashtirilgan deployment tizimiga ega.

## 📋 Qanday ishlaydi

### 1. GitHub Actions Workflows

#### `auto-push.yml`
- **Trigger**: Push, PR, har kuni 6:00, manual
- **Vazifalar**:
  - Dependencies o'rnatish
  - Testlar ishga tushirish
  - Build qilish
  - Avtomatik commit va push
  - GitHub Pages ga deploy
  - Release yaratish

### 2. Local Deployment Script

#### `scripts/auto-deploy.js`
```bash
# Deployment ishga tushirish
npm run auto-deploy

# Avtomatik scheduling
npm run auto-schedule

# Faqat testlar
npm run auto-test
```

## ⚙️ Sozlamalar

### GitHub Repository Sozlamalari

1. **Repository yaratish**:
   ```bash
   # GitHub da yangi repository yarating
   # Masalan: https://github.com/username/idrok-cli
   ```

2. **Remote qo'shish**:
   ```bash
   git remote add origin https://github.com/username/idrok-cli.git
   git push -u origin master
   ```

3. **GitHub Actions yoqish**:
   - Repository Settings > Actions > General
   - "Allow all actions and reusable workflows" ni tanlang

### Environment Variables (Secrets)

GitHub Repository Settings > Secrets and variables > Actions:

```
GITHUB_TOKEN - Avtomatik yaratiladi
```

## 🔄 Avtomatik Jarayonlar

### Har kuni avtomatik:
- **Vaqt**: Har kuni ertalab 6:00 (UTC)
- **Amallar**:
  - Dependencies update
  - Test ishga tushirish
  - Build qilish
  - O'zgarishlar bo'lsa commit qilish

### Push qilganda:
- **Quality Check**: Lint, TypeScript, Test
- **Build**: Production build
- **Deploy**: GitHub Pages va Release

### Pull Request da:
- **Quality Check**: Barcha testlar
- **Build Verification**: Build muvaffaqiyatli bo'lishi

## 📊 Monitoring

### GitHub Actions Dashboard
- Repository > Actions tab
- Har bir workflow status ko'rish
- Log va xatolarni tekshirish

### Deployment Logs
```bash
# Local log fayl
cat deploy.log

# GitHub Actions log
# Repository > Actions > Workflow run > Job
```

## 🛠️ Manual Boshqarish

### Workflow manual ishga tushirish
1. GitHub > Repository > Actions
2. Kerakli workflow ni tanlash
3. "Run workflow" tugmasini bosish

### Local deployment
```bash
# To'liq deployment
npm run auto-deploy

# Faqat testlar
npm run auto-test

# Scheduling sozlash
npm run auto-schedule
```

## 🔧 Troubleshooting

### Umumiy muammolar

1. **GitHub Actions ishlamayapti**:
   - Repository Settings > Actions ni tekshiring
   - Workflow fayllar `.github/workflows/` da ekanligini tekshiring

2. **Build xatosi**:
   - `package.json` da scriptlar to'g'ri ekanligini tekshiring
   - Dependencies to'liq o'rnatilganini tekshiring

3. **Push xatosi**:
   - Git credentials to'g'ri ekanligini tekshiring
   - Repository permissions ni tekshiring

### Log tekshirish
```bash
# Local log
tail -f deploy.log

# GitHub Actions log
# Repository > Actions > Failed workflow > Job > Step
```

## 📈 Keyingi qadamlar

1. **GitHub repository yarating**
2. **Remote qo'shing**: `git remote add origin <repo-url>`
3. **Push qiling**: `git push -u origin master`
4. **GitHub Actions ni kuzating**: Repository > Actions
5. **Manual test**: Actions > Run workflow

## 🎯 Foydali buyruqlar

```bash
# Git status
git status

# Remote repozitoriyalar
git remote -v

# Branch ko'rish
git branch -a

# GitHub Actions workflow manual ishga tushirish
gh workflow run auto-push.yml

# Log ko'rish
gh run list
gh run view <run-id>
```

---

✅ **Avtomatik deployment tizimi tayyor!** 

Endi GitHub repository yaratib, remote qo'shing va push qiling. GitHub Actions avtomatik ravishda ishlay boshlaydi.
