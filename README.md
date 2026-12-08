# K Naveen Kumar — Developer Portfolio

A responsive React + Vite portfolio for showcasing Power Platform development, enterprise automation, Copilot Studio agent workflows, Code apps, and software engineering experience.

## 1. Requirements

- Node.js 18 or later (LTS recommended)
- npm
- Git
- A GitHub account

Check your versions:

```bash
node -v
npm -v
git --version
```

## 2. Run locally

Extract the ZIP, open the `naveen-portfolio` folder in VS Code, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## 3. Add your resume

Copy your latest PDF resume into the `public` folder and name it exactly:

```text
resume.pdf
```

The hero section's Download Resume button links to `/resume.pdf`.

## 4. Personalize the content

Update `src/data.js` to change:
- Contact details and summary
- Skills
- Project descriptions and technology stacks
- Certifications
- Education and achievements

The profile card is intentionally a designed monogram, not an AI-generated face. To use a real headshot, add your chosen image under `public/images/` and update `Hero.jsx`.

## 5. Build and test

```bash
npm run build
npm run preview
```

Vite creates the production website in `dist/`.

## 6. Publish using GitHub Pages

### Recommended: deploy with GitHub Actions

1. Create a GitHub repository, for example `naveen-portfolio`.
2. Push this project to the repository.
3. In `vite.config.js`, set `base` to `"/naveen-portfolio/"` (replace with your exact repository name).
4. Add the workflow below at `.github/workflows/deploy.yml`.
5. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
6. Push the changes. Open the Pages URL shown in the repository settings.

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy portfolio to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

Before the first `npm ci`, commit the generated `package-lock.json` by running `npm install` locally and pushing it.

## 7. Push to GitHub

From the project folder:

```bash
git init
git add .
git commit -m "Create developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/naveen-portfolio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If GitHub says the remote already exists, update it with:

```bash
git remote set-url origin https://github.com/YOUR-USERNAME/naveen-portfolio.git
```

## Notes

- Resume content is based on the supplied two-page resume.
- Confirm all project descriptions, metrics, certifications, and contact details before publishing.
- Do not commit API keys, passwords, client data, confidential screenshots, or proprietary source code.
- Add LinkedIn and GitHub profile links only after confirming the correct URLs.
