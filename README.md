<<<<<<< HEAD
# Enock Koech — Professional IT Portfolio

A responsive personal portfolio built with semantic HTML, CSS and vanilla JavaScript. The midnight-tech design includes project examples, public GitHub repository loading, a theme switch, accessible navigation, and a validated contact form that prepares an email draft.

## Run locally in Windows VS Code

1. Open the `enock-portfolio` folder in Visual Studio Code.
2. Install the **Live Server** extension, if it is not already installed.
3. Right-click `index.html` and choose **Open with Live Server**.
4. The site should open at a local address such as `http://127.0.0.1:5500`.

The site can also be opened directly from `index.html`. Using Live Server is recommended because browser security restrictions can limit local storage, API requests, and email links when a page is opened as a `file://` URL.

## Personalize before publishing

### Contact information and social profiles

Edit the `SETTINGS` object near the top of `script.js`:

- `githubUsername` — your GitHub username. The profile links and public repository list use this value.
- `contactEmail` — the email address shown on the page and used by the contact form.
- `linkedinUrl` — your complete public LinkedIn URL, for example `https://www.linkedin.com/in/your-real-profile/`.
- `whatsappNumber` — your phone number with country code. Use digits only; do not include a plus sign or spaces.

LinkedIn and WhatsApp links are only shown when valid values are configured. The contact form validates its fields and opens a prefilled draft in the visitor's email application. It does **not** send a message or report that one was sent.

### Profile photo

The hero currently shows an initials placeholder. To use your own photo, add an optimized image under `assets/images/` and replace the `.portrait-placeholder` element in `index.html` with an `<img>` element that has an accurate `alt` description.

### Projects

Edit the `PROJECTS` array in `script.js` to add or change project entries. Each entry has:

- `id`, `name`, and `category`
- `description` and `objective`
- `technologies` and `symbol`
- `status`, `repositoryUrl`, and `demoUrl`

Allowed categories currently used by the filter are `Web Development`, `Software Development`, `IT Systems`, and `Cybersecurity`. The included projects are clearly labeled **Illustrative example** and have no invented repository or demo URLs. Replace their text with accurate descriptions and add verified HTTPS links before presenting them as completed work. The project details modal and category filters are generated from this array.

### Education, work history, certifications, and services

Update the timeline and service cards in `index.html` with verified details. Replace the bracketed institution/date text with your actual education information. The certifications section intentionally states that none are listed rather than inventing credentials.

### Resume

Add your real, current CV as `assets/documents/resume.pdf`. The download and PDF preview controls use that local file. Do not publish a sample or placeholder CV.

### GitHub repositories

The page requests public repositories from GitHub's unauthenticated public API using `SETTINGS.githubUsername`; no personal access token is required or stored. If the request fails or reaches a rate limit, the page displays a fallback message and the direct profile link remains available. Repository cards show public repository descriptions, languages, stars and last update dates.

## Test locally

With the page open in Live Server, check:

1. Resize to desktop, tablet and phone widths; open and close the mobile menu.
2. Switch themes and reload; the preference should persist in the browser.
3. Filter projects, open a project detail dialog, then close it with the close button or Escape.
4. Submit the contact form with missing or invalid values, then enter valid details. Confirm that it prepares an email draft and does not claim that a message was sent.
5. Check the GitHub repository area. If the public API is unavailable, confirm that the fallback is shown.
6. Test the CV controls after adding `resume.pdf`.
7. Test keyboard navigation, including the skip link and visible focus outlines.

## Publish with GitHub Pages

1. Create a public GitHub repository for the portfolio.
2. Add the project files and any assets, including your own `assets/documents/resume.pdf` if you want to publish it.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site; its URL will appear in the Pages settings.
7. Open the published site and test the contact, profile, resume, and mobile navigation links.

## Project files

- `index.html` — page structure, content, metadata and accessibility landmarks.
- `style.css` — midnight-tech design, light theme, responsive layout and reduced-motion support.
- `script.js` — editable settings and project data, navigation, theme, filters, dialog, contact validation and GitHub API integration.
- `assets/icons/favicon.svg` — portfolio favicon.
- `assets/images/` — add an optimized profile photo or project images here.
- `assets/documents/resume.pdf` — add your own current CV here before enabling its download or preview in production.
=======
# my-portfolio
>>>>>>> c2212309cb2eb5c2a7121b75355cc7dc92b18ae8
