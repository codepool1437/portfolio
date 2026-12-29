# Jaydip Chavan | Software developer

Static HTML, CSS and JavaScript. No backend, API keys, npm install or build step.

## Deploy
1. Extract the full ZIP. Place index.html, projects.js, portfolio.js, style.css and assets together at the repository root. Keep the existing .git directory. If replacing the old copy, remove the obsolete assets/demos/DoomBuddy-Linkdin (1).mp4 after checking the new assets/demos/doombuddy.mp4.
2. Open index.html or run python -m http.server 8000 and visit http://localhost:8000. Check the public résumé and confirm you want the supplied recordings public, including any résumé details visible inside them.
3. Push the extracted files to GitHub. In Vercel import the repository, select Other and use the repository root. Leave the build command empty and serve the root directory.
4. Test the production URL in a private window. For the most reliable social previews replace /assets/portfolio-cover.jpg in the og:image tag with its absolute HTTPS URL once the domain is known. Test all external services before sharing.

## Referral links
Open a case study or a video and press Copy link on the deployed site. You can also append the following fragments to the public site address.

| Project | Case study | Video |
| --- | --- | --- |
| DoomBuddy | #case/doombuddy | #demo/doombuddy |
| PathFinder AI | #case/pathfinder | #demo/pathfinder |
| YieldShare | #case/yieldshare | #demo/yieldshare |
| FrameLab | #case/framelab | #demo/framelab |
| Suspicious Detection (experimental) | #case/suspicious-detection | #demo/suspicious-detection |

## Maintenance
- Edit projects.js for project summaries, links, durations and media paths. Keep capitalization exact.
- The five MP4s use fast start. The player requests media only when opened, starts muted and respects reduced motion and data saver. Native controls and a screenshot walkthrough remain available.
- Update the public PDF at assets/Jaydip-Chavan-Resume.pdf. Personal details, availability and contact links are in index.html.
- The lightweight update ZIP requires the original port(1).zip assets. When using that option, rename assets/demos/DoomBuddy-Linkdin (1).mp4 to assets/demos/doombuddy.mp4 and merge the update files. Existing recordings retain their original streaming layout. The full ZIP is self-contained.
