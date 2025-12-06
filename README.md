# 🎓 Quiz Generator - Interactive Learning Platform

Modern quiz creation platform với AI-powered features, multiple game modes, và real-time collaboration.

## ✨ Features

- 🎮 **7 Game Modes**: Hangman, True/False, Blast, Flashcard, Fill Blank, Image Matching, Anagram
- 🤖 **AI Assistant**: ChatBot hỗ trợ tạo quiz (powered by OpenAI/Ollama)
- 👥 **Community Quizzes**: Chia sẻ và chơi quiz từ community
- 🎨 **Dark Mode**: Full support với responsive design
- 🌍 **Multi-language**: English, Vietnamese, Japanese, Chinese
- 📊 **Dashboard**: Theo dõi quizzes và thống kê
- 🔍 **Search**: Tìm kiếm quiz đã lưu
- 👤 **User Profiles**: Avatar upload, role management
- 🎯 **Host Mode**: Tạo session với QR code 6 số

## 🛠️ Tech Stack

**Frontend**: React 19 + Vite + Bootstrap  
**Backend**: Node.js + Express + MySQL  
**AI**: OpenAI API (optional)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MySQL 8+
- npm or yarn

### Installation

```bash
# 1. Clone & install frontend
git clone https://github.com/yourusername/quiz-generator.git
cd quiz-generator
npm install

# 2. Setup backend
mkdir backend && cd backend
cp ../backend-complete.js index.js
cp ../backend-package.json package.json
npm install

# 3. Setup database
mysql -u root -p < ../database-setup.sql

# 4. Create .env file
cp .env.example .env
# Edit with your credentials

# 5. Run dev servers
# Terminal 1: npm run dev (frontend)
# Terminal 2: cd backend && npm run dev (backend)
```

## 📖 Documentation

- **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** - Hướng dẫn deploy lên Railway + Vercel (FREE)
- **[AI_SETUP_GUIDE.md](./AI_SETUP_GUIDE.md)** - Setup OpenAI cho AI chat (~$0.5/tháng)

## 💰 Deployment Cost

| Service | Cost |
|---------|------|
| Frontend (Vercel) | FREE |
| Backend (Railway) | FREE |
| Database (Railway) | FREE |
| OpenAI API | ~$0.5/tháng |
| **TOTAL** | **~$0.5/tháng** |

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
