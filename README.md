# Manish Niure’s portfolio

An academic and engineering portfolio built with React, React Router and Create React App. [Live portfolio](https://manishniure.netlify.app/).

Run `npm ci` to install the locked dependencies, `npm start` for local development, and `npm run build` for a production build in `build/`. Netlify serves the build directory. Keep `public/_redirects` so direct links and refreshes work on all page and post URLs.

## Where things live

- `src/content/` holds the active portfolio records. `profile.js` contains the biography and motto. `contact.js` contains social links, location, and the CV URL.
- `src/pages/` composes the portfolio pages. `src/shared/` contains the site frame, page headings, entry components and animated timeline.
- `src/features/blog/` contains the archive, search, post lists, Markdown renderer and post detail view.
- `src/routes.js` registers pages and header links. `src/utils/` contains shared ordering logic.
- `src/styles/tokens.css` defines the palette, fonts, reading width, spacing, borders and animation durations. Base styles and responsive components use those tokens.
- `src/assets/` contains the active portrait and certificates. Historical components and assets are retained under `archive/` for reference.

## Adding content

**Project.** Append an object to `src/content/projects.js` with `name`, `description` (a string or array of paragraphs), and `source` (the direct URL). Set `featured: true` to show it in the main list. Other entries appear under More projects. Featured projects follow file order. Optional fields include `stack` (an array) and `linkLabel` for a paper, demo or other destination.

**Blog post.** Add a record to `src/content/posts.json` with a unique URL-safe `slug`, `title`, ISO `date` (YYYY-MM-DD), `author`, `category`, `excerpt`, `tags` (an array), and `status` (draft or published). Keep unpublished manuscripts outside `public/`, since Netlify serves public files directly. When publishing, save the UTF-8 body in `public/posts/<slug>.md` and set the status to `published`. Keep the slug stable for existing links.

The Markdown reader supports paragraphs, single-line breaks, simple bulleted lists and headings starting with `# `. Use blank lines between stanzas. Published posts appear at `/blog/<slug>`, newest first in the expandable yearly archive, and in the About page’s latest writing. Search covers titles, authors, excerpts, categories and tags. New categories appear automatically when they have a published post.

**Publication.** Add an object with `title`, `venue`, and `url` to `src/content/publications.js`. The Publications page lists these papers. Research roles in `research.js` appear on the Experiences timeline.

**Experience, teaching or education.** Add an industry role to the professional array or a teaching role to the teaching array in `src/content/experience.js`. Research roles belong in `research.js`. Degree records live separately in `education.js`. Use `role`, `company` (employer or institution), optional `details` (array of strings), `date` for display and `sortDate` (YYYY-MM) for ordering. Use `current: true` for ongoing entries to pin them above past work. Omit unknown dates. Dated entries sort newest first and undated entries follow them.

**News.** Add `{ date, sortDate, text }` to `src/content/news.js`. Use a readable month/year, a YYYY-MM ordering key and a short verified update.

**Extracurricular activity.** Add `title` and `description` to the extracurriculars array in `src/content/activities.js`. Include optional `date`, `role`, and `link` when available. For a certificate, import its PDF from `src/assets/certificates/` and add its title and imported file to the certificates array.

**Page.** Create a default-exported component under `src/pages/`. Wrap its content in `<Page title="…">` from `src/shared/Page.js`. Import the component in `src/routes.js` and add a record such as `{ path: '/talks', label: 'Talks', Page: Talks }`. The label creates the navigation link. Omit the label for a detail route. The shared header, footer and responsive layout apply automatically.
