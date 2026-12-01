# ReactForge — React Project Scaffolding CLI

A reusable Bash scaffolder that creates a complete React + Vite starter project with a modular architecture. It checks the target directory before creating anything and never overwrites an existing project.

## Requirements
- Bash 4+ (Linux, macOS, WSL, or Git Bash on Windows)
- Node.js and npm

## Quick start
```bash
chmod +x scaffold.sh
./scaffold.sh my-react-app
cd my-react-app
npm install
npm run dev
```

## Generated architecture
```text
my-react-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── assets/
    ├── components/FeatureCard.jsx
    ├── hooks/useDocumentTitle.js
    ├── pages/Home.jsx
    ├── pages/NotFound.jsx
    ├── routes/AppRoutes.jsx
    ├── services/api.js
    ├── store/store.js
    ├── store/slices/appSlice.js
    ├── utils/formatDate.js
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Safety test
Run `./scaffold.sh my-react-app` once. Run it again with the same name. The second execution exits with an error because the destination exists, without changing any files. The `create_file` helper also skips existing individual files.

## Portfolio summary
ReactForge is a Bash-based React scaffolding CLI that automates consistent project setup. It generates a ready-to-install Vite application with routing, Redux Toolkit, reusable components, pages, custom hooks, services and utilities, with safeguards against overwriting existing projects.
