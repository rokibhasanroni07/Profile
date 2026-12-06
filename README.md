# Roni Analytics — Data Analytics & BI Portfolio

A responsive static portfolio for Rokib Hasan Roni, built with HTML5, CSS3, and vanilla JavaScript. Chart.js is used for illustrative dashboard charts. No framework, backend, paid API, or build step is required.

## Run locally
Open `index.html` (Home). Navigation opens separate pages: `about.html`, `skills.html`, `projects.html`, `dashboard.html`, `experience.html`, and `contact.html`. Run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Select **Other** as framework preset.
4. Set build command to blank and output directory to `.`.
5. Deploy. The included `vercel.json` handles project URL rewrites and basic security headers.

## Update before public launch
- Replace `your.email@example.com` in `index.html` and `main.js` with your professional email.
- Replace LinkedIn homepage links with your exact profile URL.
- Add your actual CV at `assets/Rokib-Hasan-Roni-CV.pdf`.
- Verify the CV download link once the file is added.
- Update education and employment dates where marked.
- Verify every listed skill is something you can demonstrate.
- Add project GitHub repositories, dashboards, screenshots, dataset sources, licenses, and verified findings in `assets/js/projects-data.js`.
- Do not present the illustrative dashboard or project chart values as actual findings.
- Add actual project screenshots to `assets/images/` and reference them in the project data/page if desired.
- Replace the example canonical domain if deploying to a different domain.

## Project data
The site is a multi-page portfolio. All six case studies are stored centrally in `assets/js/projects-data.js`. The detail page is generated from the `id` query parameter. Edit project titles, descriptions, tools, problem statements, workflows, insights, metrics, dataset details, repository URLs, and dashboard URLs there.

## Notes
- The dashboard uses clearly labeled demonstration values.
- The contact form prepares an email in the visitor's default mail application; it does not send/store messages itself. Replace the placeholder email.
- Chart.js and Lucide icons are loaded from public CDNs, so those visual enhancements require an internet connection.
- Static HTML pages and assets can be hosted directly on Vercel.
