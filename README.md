# For Nikitha, with love ✨

A responsive, route-based birthday surprise made with React, Vite, React Router, Framer Motion, React Three Fiber, Howler, and canvas-confetti.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`; preview it with `npm run preview`.

## Personalize it

Edit `src/data/content.js` to replace every `[bracketed placeholder]` with your real memories, jokes, captions, and letter. The birthday gate expects day `01` and month `12`.

The supplied photos and songs already live in `public/`:

```text
public/
├── images/                 # six supplied friendship photos
│   ├── 1000038306.jpg.jpeg
│   ├── IMG-20260620-WA0015.jpg.jpeg
│   ├── IMG20260411135936.jpg.jpeg
│   ├── IMG20260411155056.jpg.jpeg
│   ├── IMG20260411155130.jpg.jpeg
│   └── Snapchat-2018931745.jpg.jpeg
└── Music/
    ├── Birthday.mp3
    └── Our Cycle Bgm Ringtone Download - MobCup.Com.Co.mp3
```

The general background track plays on every page; `Birthday.mp3` takes over on the cake and wish page. Both tracks can be controlled with the floating music button. The photo paths and captions are in `src/data/content.js`. No video is used.

## Deploy and share

Push the folder to a GitHub repository, then import it into either Netlify or Vercel. Set the build command to `npm run build` and the publish/output directory to `dist`. Both platforms detect Vite. Add an SPA rewrite so direct visits to routes such as `/gallery` return `index.html`:

- **Netlify:** add `public/_redirects` containing `/* /index.html 200`.
- **Vercel:** add `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`.

After deployment, share the generated HTTPS URL. The unlock is stored only for the current browser tab session.
