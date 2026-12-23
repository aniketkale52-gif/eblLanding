# EduBridge Learning: landing page

Design prototype. Plain HTML, CSS and JavaScript, no build step: open `index.html`, which goes to the latest version.

- `v1/`: the violet design
- `v2/`: the light design (`v2.css` holds its own styles)
- `shared/`: used by both versions: images, fonts, base styles, the course list (`courses.js`) and the course pages
- `shared/flow.css` and `shared/flow.js`: the sections added for the flow review. Photos and logos in `shared/assets/real` come from edubridgeindia.com and bridgebeyond.in
- `about.html` in each version is the About us page
- In each version, `courses.html` is the course list and `courses.html#java` opens one course

To start a V3: copy `v2/` to `v3/`, add `'v3'` to `shared/version.js`, and change `v2` to `v3` in the root `index.html`.
A change in `shared/` affects every version.

Before launch, delete `shared/version.js` (the V1 | V2 switch) and its script tags, and the `noindex` line in each page.

The more polished design from before the flow review is in commit `644c8ca`.

`register/` is the sign-up for every version: a link to `../register/index.html` opens the popup, and phones get the full page. It is a preview: nothing is sent or saved.

The dashboard is a separate repo and Vercel project (EBLearning). `vercel.json` shows it under `/app`, so both share one address.

Scores, job matches and other figures are examples or still to be approved.

Credits: IconaMoon icons, GSAP, Source Serif 4 and Source Sans 3 (OFL), interview video from Pexels.
