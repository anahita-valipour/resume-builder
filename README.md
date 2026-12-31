# Resumio · React Resume Builder

Write your resume and see the preview change as you type. Switch between three templates, adjust the typography, and review the result in an expanded preview.

**[Live demo](https://anahita-valipour.github.io/resume-builder/)** · [Screenshots](#screenshots) · **[Download the offline demo](https://raw.githubusercontent.com/anahita-valipour/resume-builder/main/docs/index.html)** · [Templates](#templates) · [Run locally](#run-locally)

## Try the demo

Open `docs/index.html` in a browser. If the download link displays source code, save the page as `index.html` first. The file includes React, styles, and template images, so you can use it offline.

Try changing the job title under **Content**, adding a skill, then selecting **Design → Professional**. Choose a theme color and open **Preview** to review the result.

## Templates

|                    Modern                    |                    Minimal                     |                       Professional                       |
| :------------------------------------------: | :--------------------------------------------: | :------------------------------------------------------: |
| ![Modern template](public/images/modern.png) | ![Minimal template](public/images/minimal.png) | ![Professional template](public/images/professional.png) |

## Features

- **Live editing** — Update your name, role, email, phone, location, and a 300-character summary with a live counter.
- **Completion tracker** — Check eight items, including at least one skill and one job. Missing items appear below the progress bar.
- **Skills** — Add a proficiency level, edit a skill, or remove it from the preview.
- **Experience** — Manage roles, companies, and employment dates. Mark a current role to display “Present” in place of an end date.
- **Design controls** — Choose from six theme colors and four fonts. Adjust font size and line spacing, then toggle the profile photo area, contact details, and summary.
- **Responsive preview** — Edit alongside the resume on wide screens or expand the preview for a closer look.

### What gets saved?

React saves personal details, the summary, skills, and work history in browser localStorage under `resuome-data`. The spelling preserves compatibility with earlier drafts. Design settings reset on reload. Drafts stay in the current browser and do not sync across devices. For reliable storage, use the local server or hosted version.

## Screenshots

### Resume editor

![Content editor and live resume](public/screenShots/editor.png)

### Design settings

![Template and typography settings](public/screenShots/design.png)

### Expanded preview

![Expanded resume preview](public/screenShots/preview.png)

### Mobile view

<img src="public/screenShots/mobile.png" alt="Mobile resume editor" width="320">

[View all screenshots](public/screenShots/)

## Run locally

Use Node.js 24 and npm. From the project root, run

```bash
npm ci
npm run dev
```

Open the URL Vite prints in the terminal. Use `npm run build` to create a production build and `npm run preview` to serve it locally.

## How it works

The app uses React 19, JavaScript, Tailwind CSS 4, and Vite 8.

| File                                                  | Responsibility                                                                      |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [App.jsx](src/App.jsx)                                | Shares state across the editor and preview, handles updates, and persists the draft |
| [FormInfo.jsx](src/components/FormInfo.jsx)           | Collects resume content and calculates completion                                   |
| [TemplateCard.jsx](src/components/TemplateCard.jsx)   | Displays a template thumbnail and handles selection                                 |
| [ResumePreview.jsx](src/components/ResumePreview.jsx) | Renders the resume and exposes edit and delete controls                             |
| [Header.jsx](src/components/Header.jsx)               | Provides the preview and template reset controls                                    |

## GitHub Pages

After pushing the project to `main`, open **Settings → Pages → Deploy from a branch**. Choose **main** and **/docs**, then save. Once deployment finishes, open [Resumio on GitHub Pages](https://anahita-valipour.github.io/resume-builder/).

The bundled demo is a snapshot. To refresh the hosted version after source changes, run `npm run build -- --base=./ --outDir docs` and commit the updated folder. This replaces the single-file snapshot with a multi-file website. Update the offline download link if you switch to this format.
