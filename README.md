# LearnLingo

A web app for a company offering online language lessons: browse teachers, filter them, save favorites and fill in a trial lesson form.

Design: [Figma mockup](https://www.figma.com/design/uzNxxq2EFXJ9Hg14ZAWvRV/Learn-Lingo--Copy-?node-id=0-1), using the sage palette from its UI kit.

## Stack

React, TypeScript, Vite, React Router, Firebase Authentication, Firebase Realtime Database, react-hook-form, yup.

## Requirements (TZ)

1. Registration, login, current user and logout with Firebase.
2. Auth form with react-hook-form and yup, all fields required; closes by X, backdrop and Esc.
3. `teachers` collection with `name`, `surname`, `languages`, `levels`, `rating`, `reviews`, `price_per_hour`, `lessons_done`, `avatar_url`, `lesson_info`, `conditions`, `experience`.
4. Teacher card based on the mockup.
5. 4 cards first, more on Load more with a new database request.
6. Heart: guests see a notice; signed-in users save to favorites.
7. Favorites survive a page reload.
8. A second click removes the favorite.
9. Read more shows experience and reviews.
10. Book trial lesson form with react-hook-form and yup, all fields required.
11. Booking modal closes by X, backdrop and Esc.
12. Private Favorites page styled like Teachers.

Extra: React Router, filters by language, level and price.

The booking form is a demo: it validates input and sends nothing.

## Run locally

Node 22 is recommended.

```bash
npm install
cp .env.example .env
npm run dev
```

## Firebase setup

1. Create a project at console.firebase.google.com and add a Web app.
2. Authentication → Sign-in method → enable Email/Password.
3. Realtime Database → Create database.
4. Copy the web config into `.env`.
5. Data tab: add or select the `teachers` node, then Import JSON with `teachers.json`. Importing at `teachers` leaves `users` untouched; importing at the root would replace it.
6. Rules tab: paste `database.rules.json` and publish.

`VITE_DATA_SOURCE=sdk` uses the Firebase SDK for database calls, `rest` uses the REST API with the user's ID token. Auth always uses the SDK.

### Data layout

```
teachers/t001 ... t030
users/<uid>/profile/{name,email}
users/<uid>/favorites/<teacherId>: true
```

### Rules

- `teachers` is public read, closed to client writes.
- Each user can read and write only their own `users/<uid>` data.
- A favorite must be `true` and point to an existing teacher.

The Realtime Database cannot query several fields at once, so filtered pages are read in key order in batches of 12 and matched in the browser.

## Images

`npm run assets` downloads the hero sticker from Figma (the link expires about 7 days after 2026-12-24). Then set `VITE_HERO_IMAGE=hero.png`. After it expires, export the image from Figma to `public/hero.png`.

## Deployment

Set the `VITE_*` variables in the hosting service and add the site's domain under Authentication → Settings → Authorized domains.

- **GitHub Pages:** add the Firebase values as repository secrets (and `VITE_HERO_IMAGE` as a variable), set Pages source to GitHub Actions, push to `main`. The workflow sets the base path and creates `404.html`.
- **Netlify:** build `npm run build`, publish `dist`. `public/_redirects` handles routes.
- **Vercel:** choose the Vite preset. `vercel.json` handles routes.

## Verification checklist

On your real Firebase project, at 1440, 768 and 390 px wide:

- [ ] Register, reload, log out, log in
- [ ] Both auth modals close by X, backdrop and Esc
- [ ] 4 teachers first, Load more adds the next 4
- [ ] Each filter, and all three together
- [ ] Guest heart shows the notice
- [ ] Heart on, reload, still on; click again, removed
- [ ] Read more shows experience and reviews
- [ ] Booking form rejects empty fields; modal closes three ways
- [ ] `/favorites` redirects guests home
- [ ] No console errors, no horizontal scroll
