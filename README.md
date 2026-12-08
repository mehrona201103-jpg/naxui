# NAX-UI v2.0

Secure Hacker Terminal — ready for Railway.

## Local run

```bash
npm install
npm start
```

Or just open `index.html` in Chrome/Edge.

## Deploy on Railway

1. Upload this folder to GitHub (or drag & drop the ZIP in Railway)
2. Create new service → Deploy from GitHub / upload
3. Railway will detect the **Dockerfile** automatically
4. No environment variables required for the current version
5. After deploy open the generated URL (e.g. `https://nax-ui.up.railway.app`)

### If you still get Dockerfile error

In Railway service settings:
- **Settings → Build** → Builder = `Dockerfile`
- Dockerfile path = `Dockerfile`

Or delete the service and create a new one from the updated repo/ZIP.

## Features

- 4s boot animation (Matrix + flickering title)
- Google login screen (demo button)
- Multi-terminal (`+` button)
- Language selector per terminal
- 3D rotating globe + GPS marker
- Live CPU/MEM graphs
- Serious dark hacker UI

---

NAX-UI // Secure Terminal
