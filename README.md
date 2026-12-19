# Harikrishnan & Theertha

Use Node 24 and npm. Run `npm ci` then `npm run dev`. Run `npm run build` for the static dist folder and `npm run preview` to test it.

## Before sharing

Edit **src/data/invitation.js**. The first event drives the countdown and hero. Keep dateISO (including the IST offset), weekday, dateDisplay and time consistent. The calendar downloads use the start time only because the end times are unknown. Replace the Google Maps searches with confirmed venue links. The wedding uses 7 AM per the written brief.

- Fill contact.whatsapp and contact.phone with international numbers including country code. Empty values disable the respective links. These numbers will be public.
- Update text.en and text.ml for the invitation and labels. Event location and time strings are shared. Add objects such as `{time:'6 AM',label:'Arrival',icon:'♡'}` to timeline to show it.
- Replace the generated watercolor placeholders in src/assets/images with WebP files. Keep filenames or edit images in the data file, including matching alts. Use a tall portrait with a light, quiet upper half for the hero. Flowers, lamps and temple are part of that artwork. Square images work well elsewhere. The photo break reuses the third image by default.
- To enable the optional audio control, put a licensed track at public/music.mp3 and restart or rebuild. Music starts off.
- Set VITE_SITE_URL to your public HTTPS origin in the host's environment settings and rebuild for an absolute social preview image URL. The build copies the hero to preview.webp.

## Deploy

Import the repository on Vercel with the Vite preset or Netlify with build command `npm run build` and publish directory `dist`. Use the site root. No server or routing rules are required. After obtaining the domain, set VITE_SITE_URL and redeploy. Check the shared preview, phone and WhatsApp links on a real device before inviting guests.
