# Nawawwow Portfolio

Personal portfolio website for **Ahmad Nawawi** — Full-Stack Software Engineer, Simulator Developer, and Bachelor of Computer Science (Cum Laude).

🔗 **Live:** [nawawwow.my.id](https://nawawwow.my.id) (when deployed)
🔗 **LinkedIn:** [linkedin.com/in/nawawwow](https://www.linkedin.com/in/nawawwow)
🔗 **GitHub:** [github.com/nawawwow](https://github.com/nawawwow)

---

## ✨ Features

- 🎨 **Modern + Dark Mode** with smooth theme transitions
- 🌐 **Bilingual** (Indonesian + English) with language switcher
- ✨ **Framer Motion** animations (scroll, hover, page transitions)
- 📱 **Fully responsive** (mobile, tablet, desktop)
- 🚀 **Fast** with Next.js 16 App Router + Server Components
- 🔍 **SEO optimized** with metadata API, sitemap, robots, and Open Graph
- ♿ **Accessible** with semantic HTML + ARIA
- 📝 **Data-driven Blog** with explicit published/draft status
- 📊 **Sections:** Hero, About, Skills, Experience, Projects, Education, Certifications, Blog, Contact

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/) + CSS Variables
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Font Awesome](https://fontawesome.com/)
- **Theme:** [next-themes](https://github.com/pacocoursey/next-themes)
- **Forms:** [react-hook-form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Utilities:** [clsx](https://github.com/lukeed/clsx), [tailwind-merge](https://github.com/dcastil/tailwind-merge), [class-variance-authority](https://cva.style/)

---

## 📁 Project Structure

```
nawawwow-portfolio/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   ├── about/              # About page
│   ├── projects/           # Projects list + detail
│   ├── blog/               # Blog list + detail
│   ├── contact/            # Contact page
│   ├── not-found.tsx       # 404 page
│   ├── loading.tsx         # Loading state
│   ├── providers.tsx       # Theme, motion, and locale providers
│   ├── robots.ts           # Robots metadata route
│   ├── sitemap.ts          # Sitemap metadata route
│   └── globals.css         # Global styles
│
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── sections/           # Hero, About, Skills, Experience, Projects, etc.
│   ├── providers/          # Client-side context providers
│   └── ui/                 # Reusable UI components (Button, ThemeToggle, etc.)
│
├── data/                   # Content data (TypeScript)
│   ├── personal.ts
│   ├── experience.ts
│   ├── projects.ts
│   ├── skills.ts
│   ├── education.ts
│   ├── certifications.ts
│   ├── posts.ts             # Published post metadata only
│   └── draft-posts.ts       # Server-only unpublished metadata
│
├── lib/                    # Utilities
│   ├── content.ts          # Published content and sorted views
│   ├── contact.ts           # Contact validation and mailto builder
│   ├── server-locale.ts    # Server-side locale resolution
│   ├── utils.ts            # cn(), date utilities, etc.
│   └── i18n.ts             # Bilingual translations
│
├── public/                 # Static assets
│   └── profile.jpg         # Optional profile photo
│
├── .env.example            # Environment variables example
├── next.config.mjs         # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20.19+ (LTS recommended for Next.js 16 and Vitest)
- **npm**

### Installation

```bash
# Clone the repository
git clone https://github.com/nawawwow/nawawwow-portfolio.git
cd nawawwow-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

### Validation

```bash
npm run lint
npm run typecheck
npm test
npm run format:check
npm run build
```

---

## 🎨 Customization

### 1. Personal Information

Edit `data/personal.ts` to update:

- Name, role, and rotating roles
- Bio (English + Indonesian)
- Email, phone, location
- Social media links
- Stats (followers, experience, projects, and community)

### 2. Experience

Edit `data/experience.ts` to add/remove/modify work experience entries. Each entry supports bilingual descriptions.

### 3. Projects

Edit `data/projects.ts` to add/modify your portfolio projects. Include:

- Title, slug, descriptions (bilingual)
- Image, technologies, category
- GitHub & live URLs
- Highlights, date

### 4. Skills

Edit `data/skills.ts` to add/modify skills. Each skill has:

- Name
- Level (`expert`, `advanced`, `intermediate`, `beginner`)
- Years of experience

### 5. Blog Posts

Edit `data/posts.ts` to add or modify published post metadata. Keep unpublished metadata in the server-only `data/draft-posts.ts` module so it is not shipped to the browser. A post must also be listed in `routablePostSlugs` in `lib/content.ts` after its article content exists in `app/blog/[slug]/page.tsx`.

### 6. Profile Photo

Replace `public/profile.jpg` with your own photo (recommended: 800x800px, square).

### 7. Theme Colors

Edit `tailwind.config.ts` to change theme colors. The current palette uses:

- Primary: Google Blue, with green, yellow, and red accents
- Background: White / Dark
- Motion: reduced automatically when the user requests reduced motion

---

## 📝 Adding a Blog Post

1. Add the unpublished metadata to `data/draft-posts.ts`.
2. Add the matching article content to `app/blog/[slug]/page.tsx`.
3. Move the metadata to `data/posts.ts` and add its slug to `routablePostSlugs` only after the content is complete and validated.

The contact form opens a prefilled `mailto:` draft in the visitor's email client; this project does not send form data to a server.

---

## 🌐 Deployment

### Vercel (Recommended — Free)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com) and import the repository
3. Vercel will auto-detect Next.js and deploy

### Custom Domain

1. In Vercel dashboard, go to **Settings → Domains**
2. Add `nawawwow.my.id` (or your custom domain)
3. Update DNS records as instructed by Vercel

### Other Platforms

- **Netlify:** Use the platform's Next.js runtime/adapter; this app is not a static export.
- **GitHub Pages:** Not supported without removing SSR locale handling and dynamic routes.
- **Self-hosted:** Use `next start` after `next build` on a server-capable Node runtime.

---

## 🐛 Troubleshooting

### Port already in use

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use a different port
npm run dev -- -p 3001
```

### Build errors

```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### Module not found

```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Credits

- Inspired by many open-source portfolio templates (developerFolio, masterPortfolio, etc.)
- Icons by [Font Awesome](https://fontawesome.com/)
- Fonts: [Outfit](https://fonts.google.com/specimen/Outfit) + [Inter](https://fonts.google.com/specimen/Inter) + [Fira Code](https://fonts.google.com/specimen/Fira+Code)

---

Built with ♥ by [Ahmad Nawawi](https://www.linkedin.com/in/nawawwow)
