# 🎨 DESIGN GUIDE — Portfolio TJKT

## Keputusan Desain & Rationale

### 1. **Skema Warna**

#### Dark Mode (Default)
- **Background**: `#0a192f` (Navy Deep) — Profesional, tech-savvy, mengurangi eye strain
- **Accent**: `#64ffda` (Teal Electric) — Energik, modern, kontras tinggi untuk aksesibilitas
- **Gradient**: Navy → Slate → Dark Blue — Depth tanpa flat

**Alasan**: Tema dark populer di kalangan developer/IT professional. Navy memberikan kesan sophisticated, teal memberikan pop color yang tidak mengganggu.

#### Light Mode
- **Background**: `#f8fafc` (Slate Gray terang) — Soft white, tidak menyilaukan
- **Accent**: `#0ea5e9` (Sky Blue) — Lebih cocok untuk light background
- **Gradient**: Soft gray tones — Clean & minimal

**Alasan**: Untuk user yang lebih suka brightness. Sky blue memberikan kesan trust & professionalism.

---

### 2. **Typography**

#### Body: **Inter** (sans-serif)
- Modern, readable, designed for screen
- Variable font support (hemat bandwidth)
- Neutral, profesional

#### Accent: **JetBrains Mono** (monospace)
- Developer-centric, tech identity
- Digunakan untuk: nomor section, greeting, stat numbers
- Memberikan karakter tanpa berlebihan

**Alasan**: Inter sangat readable di semua ukuran screen. JetBrains Mono memberikan "tech vibe" yang sesuai dengan TJKT background tanpa terlalu "hacker" atau "gaming".

---

### 3. **Layout & Spacing**

- **Container max-width**: `1100px` — Tidak terlalu lebar, mudah dibaca
- **Section padding**: `100px` vertical — Generous whitespace
- **Grid system**: CSS Grid & Flexbox — Modern, responsive, tidak perlu framework
- **Border radius**: `6px` (small), `12px` (medium), `20px` (large) — Konsisten, soft edges

**Alasan**: Whitespace yang cukup membuat konten "bernapas". Max-width 1100px optimal untuk readability tanpa membuang space di layar besar.

---

### 4. **Animasi & Interaksi**

#### Prinsip:
- **Subtle, tidak mengganggu** — Duration 0.3s, easing cubic-bezier
- **Purposeful** — Setiap animasi punya tujuan (feedback, guide attention)
- **Respect motion preference** — `prefers-reduced-motion` support

#### Animasi Key:
1. **Scroll Reveal** — Fade up saat element masuk viewport (professional entrance)
2. **Typing Effect** — Hero subtitle (dynamic, engaging)
3. **Hover States** — Transform translateY(-4px) + shadow (feedback interaktif)
4. **Counter Animation** — Stat numbers (visual interest)
5. **Navbar Hide/Show** — Scroll down = hide, scroll up = show (maximizes content space)

**Alasan**: Animasi menciptakan sense of quality & polish, tapi harus smooth & fast agar tidak mengganggu UX.

---

### 5. **Component Design**

#### Cards (Project, Certificate, Contact)
- **Background**: Slightly lighter than page bg
- **Border**: Subtle accent color dengan low opacity
- **Hover**: Lift effect (translateY + shadow + border glow)
- **Padding**: 24-28px — Comfortable hit area

**Rationale**: Card-based design modular, mudah scan, dan memberi struktur visual yang jelas.

#### Buttons
- **Primary**: Gradient accent (eye-catching, CTA)
- **Outline**: Border accent (secondary action)
- **States**: Hover lift + shadow (tactile feedback)

**Rationale**: Clear hierarchy antara primary & secondary actions.

#### Form Inputs
- **Background**: Card color (not pure white/black)
- **Focus**: Accent border + subtle shadow (clear focus state)
- **Placeholder**: Low opacity secondary text

**Rationale**: Form harus nyaman diisi, focus state jelas untuk accessibility.

---

### 6. **Responsiveness Breakpoints**

| Breakpoint | Target        | Changes                                    |
|------------|---------------|--------------------------------------------|
| 900px      | Tablet        | Hero stack vertical, About 1-column        |
| 640px      | Mobile        | Mobile nav (hamburger), smaller text       |
| 380px      | Small mobile  | CTA buttons full width                     |

**Alasan**: Breakpoint dipilih berdasarkan konten, bukan device spesifik. 900px adalah sweet spot untuk tablet portrait.

---

### 7. **Performance Strategy**

1. **No heavy libraries** — Vanilla JS, native CSS
2. **Font optimization** — Preconnect, display=swap, only 2 weights
3. **Lazy loading** — Images below fold (tambahkan `loading="lazy"`)
4. **CSS custom properties** — Easy theming, browser-cached
5. **IntersectionObserver** — Efficient scroll detection
6. **Minimal reflows** — Transform/opacity animations (GPU-accelerated)

**Target Metrics**:
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Total Size: < 200KB (uncompressed)

---

### 8. **Accessibility (A11y)**

✅ **Semantic HTML** — `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`  
✅ **ARIA labels** — Buttons, icons, navigation  
✅ **Skip link** — Jump to main content  
✅ **Focus visible** — Clear keyboard navigation  
✅ **Color contrast** — WCAG AA compliant  
✅ **Alt text** — All images descriptive  
✅ **Keyboard navigable** — Tab order logical  
✅ **Motion preference** — Reduced motion support  

**Rationale**: Accessible website = professional website. Plus, good for SEO.

---

### 9. **Design Patterns yang Digunakan**

#### Hero Section
- **Pattern**: Split hero (text + visual)
- **Gradient background** + **grid pattern overlay** — Depth & texture
- **Floating icons** — Playful, tech-themed
- **Typing animation** — Dynamic, keeps attention
- **CTA buttons** — Clear action path

#### Portfolio Cards
- **Pattern**: Card grid dengan filter
- **Icon header** — Visual quick scan
- **Tech tags** — Scannable skills
- **Hover lift** — Interactive feedback

#### Certificate Timeline
- **Pattern**: Vertical timeline dengan badges
- **Visual line** — Shows progression
- **Chronological order** — Latest first
- **Issuer badge** — Trust signals

---

### 10. **Best Practices yang Diterapkan**

✅ **Mobile-first mindset** — Responsive dari ground up  
✅ **Progressive enhancement** — Fallback untuk browser lama  
✅ **Separation of concerns** — HTML (structure), CSS (presentation), JS (behavior)  
✅ **DRY principle** — CSS custom properties, reusable components  
✅ **Performance budget** — < 200KB total uncompressed  
✅ **SEO optimization** — Meta tags, semantic HTML, Open Graph  
✅ **Git-friendly** — Single HTML file, modular CSS/JS  

---

## 🎯 Target Audience Analysis

### Primary: Recruiters / HR
**Needs**: Quick scan, clear skills, contact info  
**Solution**: 
- Hero menampilkan expertise di 3 detik pertama
- About section dengan skill list yang scannable
- Contact form prominent

### Secondary: Technical Hiring Managers
**Needs**: Project depth, technical competency  
**Solution**:
- Portfolio dengan GitHub links
- Tech stack badges
- Certificate section untuk credibility

### Tertiary: Peers / Collaborators
**Needs**: Social proof, blog posts, personality  
**Solution**:
- Social links prominent
- Blog posts di portfolio
- Friendly tone, professional tapi approachable

---

## 🔄 Iterasi Potensial (Future Enhancements)

1. **Blog section** terpisah jika konten blog banyak
2. **Project detail pages** — Modal atau separate pages
3. **Testimonials** — Social proof dari klien/kolega
4. **Skills chart** — Visual representation dari skill level
5. **Dark mode toggle** dengan smooth theme transition animation
6. **Language toggle** — ID/EN jika target international
7. **Service Worker** — PWA untuk offline access
8. **Loading skeleton** — Better perceived performance

---

Desain ini dibuat dengan prinsip: **Professional, Modern, Performant, Accessible**. Setiap keputusan desain mempertimbangkan target audience (recruiter, hiring manager) dan tujuan (showcase skill, get hired).
