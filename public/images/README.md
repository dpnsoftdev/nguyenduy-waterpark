# Images Directory Structure

This directory contains all images organized by business entity as per the technical guidelines.

## Directory Structure

```
images/
├── company/          # Company logos, team photos, office images
├── projects/         # Project images organized by project ID
│   ├── project-1/
│   │   ├── cover.webp
│   │   ├── gallery-01.webp
│   │   └── gallery-02.webp
│   └── ...
├── services/         # Service category images
├── news/            # News and article images
└── gallery/         # General gallery images
```

## Image Guidelines

- Use WebP format for better compression
- Use lowercase kebab-case for file names
- Include descriptive alt text in components
- Optimize images for web (compress before uploading)
- Use Next.js Image component for automatic optimization

## Naming Convention

- Use descriptive names: `vinhomes-grand-park-landscape-view.webp`
- Avoid spaces and special characters
- Use consistent naming across projects
- Include project ID in folder name for easy reference

## Image Sizes

- Cover images: 1200x600px minimum
- Gallery images: 800x600px minimum
- Service icons: 64x64px (SVG preferred)
- Company logos: Multiple sizes (favicon, header, footer)

Note: Actual images will be provided by the client and placed in appropriate directories.