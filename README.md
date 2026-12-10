# JSON-Driven Personal Portfolio Website

**Author:** Jhon Loyd Latosa  
**Course:** BS Information Technology  
**Project:** IT 110 – Final Project

## Description
A responsive personal portfolio built with semantic HTML5, CSS3, vanilla JavaScript, and a static JSON data file. JavaScript retrieves `data/portfolio.json` with `fetch()`, parses the response, and dynamically generates the portfolio content.

## Technologies
- HTML5
- CSS3 (Flexbox, CSS Grid, media queries)
- Vanilla JavaScript (Fetch API, DOM manipulation)
- JSON
- Git and GitHub Pages

## Features
- JSON-driven profile, skills, projects, education, social links, and footer
- Loading feedback and visible fetch/JSON error handling
- Responsive navigation menu
- Dark/light theme toggle (preference stored in localStorage)
- Project category filter and text search
- Back-to-top control
- Active section navigation state
- Keyboard focus styles and reduced-motion support

## Folder structure
```text
Latosa_JhonLoyd_Section/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.jpg
    ├── project1.svg
    ├── project2.svg
    ├── project3.svg
    ├── digital-profile.png
    └── favicon.svg
```

## Run locally
This project does not use Nuxt, Vue, Tailwind, Bootstrap, or any build step. A local HTTP server is required because browsers restrict `fetch()` from `file://` pages.

### Option A — VS Code (recommended)
1. Install **Visual Studio Code** if it is not already installed.
2. Open this project folder in VS Code.
3. Install the **Live Server** extension by Ritwick Dey.
4. Right-click `index.html` and select **Open with Live Server**.

### Option B — Python local server
If Python is installed, open the VS Code terminal or Command Prompt in the project root and run:
```bash
py -m http.server 5500
```
Then visit `http://localhost:5500`.

### Option C — Node.js local server
If Node.js is installed, run:
```bash
npx serve .
```
Open the local URL printed in the terminal.

## Before submission — REQUIRED PERSONALIZATION
The following details were not available in the supplied Nuxt project, so update them with your real information before publishing:
1. In `data/portfolio.json`, replace `personalInfo.email` with your actual email address.
2. Replace the GitHub and LinkedIn `REPLACE_WITH_...` values in `socialLinks` with your real profile URLs and handles. Do not submit these setup values.
3. Confirm the age/location/education dates and every project description are accurate. Remove or revise anything that does not represent work you actually completed.
4. Update the folder name from `Latosa_JhonLoyd_Section` to the required `Lastname_Firstname_Section` using your actual section name.
5. Add real project URLs to each `projects[].link` if publicly available. Blank links are intentionally not rendered as broken links.

## GitHub Pages deployment
1. Create a **public** GitHub repository (for example `jhon-loyd-portfolio`).
2. Upload the contents of this folder so `index.html` is at the repository root.
3. Commit with meaningful messages.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/(root)`, then save.
7. Wait for GitHub Pages to publish. Your URL normally looks like `https://YOUR_USERNAME.github.io/REPOSITORY_NAME/`.
8. Test the live URL on desktop and mobile. Confirm JSON loads, images appear, links work, and the browser console has no errors.

## Mandatory JSON modification demonstration
1. Open `data/portfolio.json`.
2. Add a new object to the `projects` array with `title`, `category`, `description`, `image`, `technologies` (array), and `link`.
3. Save the JSON file and refresh the browser.
4. The new project should appear without editing `index.html` or `js/script.js`.

## Testing checklist
- [ ] JSON is valid and contains authentic personal information.
- [ ] All required sections are populated from JSON.
- [ ] Skills, projects, education, and social links are generated dynamically.
- [ ] Adding a project in JSON requires no template or rendering-code changes.
- [ ] At least 4 additional interactive features work.
- [ ] Loading and error states are understandable.
- [ ] Desktop, tablet, and mobile layouts work without horizontal overflow.
- [ ] No broken image paths or placeholder profile/social/contact values remain.
- [ ] GitHub repository is public and GitHub Pages is live.
- [ ] Desktop and mobile screenshots are captured from the deployed site.

## Architecture
`data/portfolio.json` → `fetch()` → `response.json()` → JavaScript render functions → DOM elements.

## Repository and live site
- Repository: Add your public GitHub repository URL here.
- Live site: Add your published GitHub Pages URL here.
