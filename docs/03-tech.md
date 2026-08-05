# Technical Guidelines

## Project Structure

Follow the recommended project structure.

Organize source code by feature and responsibility.

Avoid deeply nested folders.

---

## Naming Convention

Use English for all source code.

Folders

- kebab-case

Files

- kebab-case

Variables

- camelCase

Functions

- camelCase

Components

- PascalCase

Constants

- UPPER_SNAKE_CASE

Only user-facing content should be written in Vietnamese.

---

## Image Strategy

Store all images under

public/images

Each business entity owns its own folder.

Example

projects/
vinhome-grand-park/
cover.webp
gallery-01.webp
gallery-02.webp

Use

- lowercase
- kebab-case
- webp

Never hardcode image paths inside UI components.

---

## Data Management

Store business data under

src/data

Components should render data only.

Adding new projects or services should only require updating the corresponding data file.

---

## Component Rules

Components should be reusable.

Keep components focused on a single responsibility.

Avoid duplicate UI.

Shared UI belongs in shared components.

---

## Styling Rules

Use TailwindCSS.

Avoid inline styles.

Prefer reusable utility classes.

Use CSS variables for design tokens.

---

## Animation Rules

Use Framer Motion.

Animate only when entering viewport.

Prefer

- Fade
- Slide
- Scale

Avoid excessive animations.

Homepage may include richer animations than internal pages.

---

## Performance

Prefer

- Server Components
- Static Rendering
- Lazy Loading
- Next.js Image
- Dynamic imports when appropriate

Avoid unnecessary client components.
