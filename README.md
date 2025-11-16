<<<<<<< HEAD
# WedTalku - Indonesian Wedding Invitation Marketplace

Platform undangan pernikahan digital terbaik di Indonesia dengan fitur lengkap dan desain yang elegan.

## 🌟 Fitur Utama

- **500+ Template Premium** - Berbagai pilihan desain undangan yang modern dan elegan
- **Kustomisasi Lengkap** - Sesuaikan warna, font, musik, dan konten sesuai keinginan
- **RSVP Online** - Kelola tamu undangan secara digital
- **Galeri Foto** - Upload dan tampilkan momen spesial Anda
- **Countdown Timer** - Hitung mundur menuju hari H
- **Responsive Design** - Tampilan sempurna di semua perangkat
- **SEO Friendly** - Undangan mudah ditemukan di mesin pencari

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase (Database + Auth + Storage)
- **Routing**: React Router v6
- **UI Components**: Headless UI + Lucide Icons
- **Animation**: Framer Motion

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm atau yarn

### Installation

1. Clone repository:
```bash
git clone https://github.com/yourusername/wedtalku.git
cd wedtalku
```

2. Install dependencies:
```bash
npm install
```

3. Setup environment variables:
```bash
cp .env.example .env
# Edit .env file dengan Supabase credentials Anda
```

4. Jalankan development server:
```bash
npm run dev
```

5. Buka [http://localhost:5173](http://localhost:5173) di browser

## 📁 Project Structure

```
wedtalku/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   └── TemplateCard.tsx
│   ├── pages/              # Page components
│   │   ├── Home.tsx
│   │   ├── Templates.tsx
│   │   ├── Customize.tsx
│   │   └── Dashboard.tsx
│   ├── services/           # API services
│   │   └── supabase.ts
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   └── assets/             # Static assets
├── public/                 # Public files
└── tailwind.config.js      # Tailwind configuration
```

## 🎨 Components

### Header Component
- Navigation bar dengan responsive design
- Logo dan branding
- User authentication buttons
- Mobile-friendly hamburger menu

### Template Card Component
- Menampilkan template undangan dengan gambar preview
- Informasi harga, rating, dan fitur
- Interactive hover effects
- Quick action buttons (Preview, Pilih)

### Hero Section Component
- Eye-catching landing page design
- Call-to-action buttons
- Statistics display
- Responsive layout dengan gambar

## 📱 Pages

### Home Page
- Hero section dengan headline dan CTA
- Feature highlights
- Template preview grid
- Testimonials section

### Templates Page
- Grid layout untuk semua template
- Search dan filter functionality
- Category sorting
- Price filtering (Gratis/Premium)

### Customize Page
- Multi-step form untuk kustomisasi
- Real-time preview
- Tab navigation untuk berbagai bagian
- Image upload functionality

### Dashboard Page
- User invitation management
- Analytics dan statistics
- Quick actions untuk setiap undangan
- Settings dan preferences

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Key Features Implementation

### Template System
- Dynamic template loading dari Supabase
- Template categorization dan tagging
- Price management (Gratis/Premium)
- Preview dan live customization

### User Authentication
- Supabase Auth integration
- Social login options (Google, Facebook)
- Protected routes
- User profile management

### Customization Engine
- Real-time preview updates
- Color scheme selection
- Font customization
- Music upload dan background music
- Image gallery management

### RSVP System
- Guest list management
- Confirmation tracking
- Dietary preferences
- Plus-one handling

## 🌐 Deployment

### Environment Variables
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Build & Deploy
```bash
npm run build
# Deploy dist/ folder ke hosting provider
```

## 📊 Database Schema (Supabase)

### Tables
- `users` - User information dan profiles
- `templates` - Template catalog dengan metadata
- `invitations` - User-generated invitations
- `rsvps` - Guest confirmations
- `orders` - Payment dan subscription data

### Storage
- `templates/` - Template images dan assets
- `user-uploads/` - User uploaded images
- `music/` - Background music files

## 🎨 Design System

### Colors
- **Primary**: Red (#ef4444) - untuk wedding theme
- **Secondary**: Gold (#f59e0b) - untuk elegant accents
- **Neutral**: Gray scale untuk text dan backgrounds

### Typography
- **Headings**: Georgia serif untuk elegant feel
- **Body**: System fonts untuk readability
- **Decorative**: Script fonts untuk special elements

### Components
- Consistent spacing dan sizing
- Smooth animations dan transitions
- Mobile-first responsive design
- Accessibility focused markup

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

Jika Anda memiliki pertanyaan atau butuh bantuan:
- Email: info@wedtalku.com
- WhatsApp: +62 812-3456-7890
- Documentation: [docs.wedtalku.com](https://docs.wedtalku.com)

---

Made with ❤️ in Indonesia
=======
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# wedtalku
>>>>>>> 5af89b4a48569dbcb9a626198aca791ce2568f09
