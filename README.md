# ODIRA LABS website

Multi-page website built with Next.js. Works the same on Windows and Mac.

## 1. Run it on your computer

You need Node.js 20 or newer (download from https://nodejs.org).

Open a terminal (Command Prompt or PowerShell on Windows) inside this folder and type:

```
npm install
npm run dev
```

Then open http://localhost:3000 in the browser.

## 2. Add the GIFs (moving backgrounds)

Put your GIF files in the folder `public/videos` with these names:

| File name        | Where it shows                           |
| ---------------- | ---------------------------------------- |
| `home.gif`       | Top of the website                       |
| `drone.gif`      | Drone & Aerial Intelligence              |
| `erp.gif`        | AI-Powered Mining ERP                    |
| `iot.gif`        | Industrial IoT & Predictive Maintenance  |
| `safety.gif`     | AI Vision & Intelligent Safety           |
| `industries.gif` | Industries                               |
| `about.gif`      | About ODIRA LABS                         |
| `contact.gif`    | Contact / Book a Demo                    |

- Keep each GIF light: about 3 to 5 MB, and not wider than 1280 pixels. Heavy GIFs make the page slow on mobile.
- If a file is missing, that section shows a dark blue backdrop. Nothing breaks.
- While running `npm run dev`, a small label on each section tells you which file is missing.

To use different file names, change them in `lib/site.ts` (the `videos` list).

Want a video on one page? Write a name ending in `.mp4` in that list, for example `home: "/videos/home.mp4"`. That page plays the video and the other pages keep their GIFs.

## 3. Change text or contact details

Everything is in one file: `lib/site.ts`.

- Phone, email, WhatsApp number, address
- The four solutions and their points
- Industries, "How we work" steps, navbar links

**The home page has its own text.** It is the block named `home` at the bottom of `lib/site.ts`. Change words there and only the home page changes. The Solutions, Industries, Workflow and About pages keep their own text.

## 4. Put it online

```
npm run build
npm start
```

Or connect the folder to Vercel or Netlify. Both detect Next.js on their own.

## Where things are

```
app/page.tsx          home page
app/*/page.tsx        one folder per page (solutions, workflow, about ...)
app/globals.css       all colours, fonts and layout
lib/site.ts           all text, contact details and video names
components/           navbar, video head, contact form
components/demos/     the four small interactive demos
public/videos/        your video files go here
```

## Good to know

- The contact form does not need a server. It opens the visitor's email app
  or WhatsApp with the enquiry already filled in.
- The four demos use simulated data and say so on the page.
