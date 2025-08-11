# SGD7 Backend (json-server)

## Estructura
- `BACK/` → backend (server.js, package.json, db.json)
- `render.yaml` → configuración de Render (usa `rootDir: BACK`)

## Local
```bash
cd BACK
npm install
npm start
```
- Healthcheck: http://localhost:3000/health
- API base: http://localhost:3000/

## Render
- New → Web Service → From repo
- Elige el repo y rama
- Render detectará `render.yaml`
  - rootDir: BACK
  - Build: npm install
  - Start: npm start
- Alternativa manual (sin render.yaml):
  - Language: Node
  - Root Directory: BACK
  - Build Command: npm install
  - Start Command: npm start
