# Website Specification

## 1. Overview

This project is a corporate website for a Vietnamese construction company.

The website is designed to:

- Introduce the company
- Showcase company capabilities
- Present construction services
- Display completed and ongoing projects
- Introduce specialized business areas
- Provide company contact information
- Collect customer consultation requests

The website should follow these principles:

- Static Website
- SEO First
- Mobile First
- High Performance
- Reusable Components

Project constraints:

- No Backend
- No Database
- No CMS

---

# 2. Website Layout

Every page shares the same layout.

```
Header

↓

Main Content

↓

Footer
```

Header and Footer must be reusable across the entire website.

---

# 3. Website Navigation

## Home

```
/
```

---

## Giới thiệu

```
/gioi-thieu
```

Sub pages

```
/lich-su-hinh-thanh

/ho-so-nang-luc

/dich-vu

/tin-tuc

/lien-he
```

---

## Dự án

```
/du-an
```

Project categories

```
/du-an/da-hoan-thien

/du-an/dang-thi-cong

/du-an/dang-tu-van-thiet-ke
```

---

## Eco Resort

```
/eco-resort
```

Categories

```
/eco-resort/canh-quan-san-vuon

/eco-resort/cong-vien-cay-xanh

/eco-resort/khu-du-lich-sinh-thai
```

---

## Công viên nước

```
/cong-vien-nuoc
```

Categories

```
/cong-vien-nuoc/ho-tao-song

/cong-vien-nuoc/mang-truot-da-lan

/cong-vien-nuoc/nha-lien-hoan

/cong-vien-nuoc/song-luoi
```

---

## Hồ và Núi

```
/ho-va-nui
```

Categories

```
/ho-va-nui/nui-nhan-tao

/ho-va-nui/ho-boi-sinh-thai
```

---

# 4. Shared Layout Components

The following components must be reused across the website.

## Header

Contains

- Company Logo
- Navigation Menu
- Mega Menu
- Hotline
- Contact CTA
- Mobile Menu

---

## Footer

Contains

- Company Information
- Address
- Hotline
- Email
- Google Map
- Social Links
- Copyright

---

## Floating Components

Visible on every page

- Hotline Button
- Zalo Button
- Back To Top

---

# 5. Common Page Structure

Each page should follow this structure whenever applicable.

```
Hero Banner

↓

Breadcrumb

↓

Main Content

↓

Gallery

↓

Call To Action

↓

Contact Form
```

---

# 6. Shared Components

Layout

- Header
- Footer
- Page Container
- Section
- Hero Banner
- Breadcrumb

Content

- Section Title
- Rich Text
- CTA Banner

Cards

- Service Card
- Project Card
- News Card
- Gallery Card

Media

- Image Gallery
- Carousel
- Lightbox

Forms

- Contact Form
- Newsletter Form

Utilities

- Button
- Badge
- Accordion
- Pagination
- Loading
- Empty State

---

# 7. Responsive Design

The website must be fully responsive.

Breakpoints

Desktop

```
>=1280px
```

Laptop

```
1024px - 1279px
```

Tablet

```
768px - 1023px
```

Mobile

```
<768px
```

Requirements

- No horizontal scrolling
- Responsive navigation
- Responsive images
- Mobile-friendly forms

---

# 8. SEO Requirements

The website targets Vietnamese customers.

Requirements

- UI content must be written in Vietnamese.
- URLs must use Vietnamese slugs without accents.
- Do not use English URLs.

Examples

```
/gioi-thieu

/du-an

/cong-vien-nuoc

/ho-va-nui
```

Every page must include

- Title
- Meta Description
- Canonical URL
- Open Graph
- Twitter Card
- Robots Metadata
- JSON-LD Structured Data

Generate

- sitemap.xml
- robots.txt

Use

- Semantic HTML
- One H1 per page
- Proper H2/H3 hierarchy
- Image alt text
- Breadcrumb Schema
- LocalBusiness Schema where applicable

Target

- Lighthouse SEO >= 95

---

# 9. Accessibility

The website should follow basic accessibility standards.

Requirements

- Semantic HTML
- Keyboard Navigation
- Focus States
- Accessible Forms
- Image Alt Text
- Color Contrast Compliance

---

# 10. Contact Form

Fields

- Full Name
- Phone Number
- Email
- Interested Service
- Message

Validation

- Required fields
- Valid email
- Valid phone number

Submission

- Send email via EmailJS
- Show success notification
- Reset form after successful submission

No backend or database.

---

# 11. Performance

Target Lighthouse Score

Performance >=95

SEO >=95

Accessibility >=95

Best Practices >=95

Requirements

- Static Rendering
- Lazy Loading
- Code Splitting
- Font Optimization
- Image Optimization
- Minimize JavaScript

---

# 12. Animation

Animations should be subtle.

Preferred animations

- Fade
- Slide
- Scale

Requirements

- Animate only when elements enter the viewport
- Avoid heavy animation libraries
- Maintain smooth scrolling performance

---

# 13. Coding Principles

Prefer

- Reusable Components
- TypeScript
- Server Components by default
- Composition Pattern
- Clean Architecture

Avoid

- Hardcoded Business Data
- Duplicate Components
- Duplicate Layouts
- Inline Styles
- Inline Business Logic

---

# 14. Future Expansion

The architecture should support future features without major refactoring.

Potential future features

- English Language
- CMS Integration
- Blog System
- Backend API
- Admin Dashboard
- Database Integration

---

# 15. Definition of Done

A page is considered complete only if:

- Fully responsive
- SEO metadata implemented
- Optimized images with alt text
- No ESLint errors
- No TypeScript errors
- Lighthouse score >=95
- Reusable components are used
- No duplicated code
- No hardcoded business data
- Tested on Chrome and Safari
