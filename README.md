<div align="center">
  <img src="public/assets/favicons/android-chrome-512x512.png" alt="Favicon" width="100" height="100"> <br>
  Built with Next.js and Mantine. <br>
  Static export, deployed to GitHub Pages.
</div>
<div align="center">
  <h2>
  <a href="https://leonardobriquezi.me">leonardobriquezi.me</a>
</h2>
</div>



## Tech stack

<table>
<tr>
<td><strong>Framework</strong></td>
<td>Next.js 16, Mantine 8</td>
</tr>
<tr>
<td><strong>Libraries</strong></td>
<td>Pixi.js, Howler, react-pdf, pdf.js, Tabler Icons</td>
</tr>
<tr>
<td><strong>Language</strong></td>
<td>TypeScript 5.9, React 19</td>
</tr>
</table>


## Features

- **Multilanguage** — Portuguese (default) and English; URL-based routes; language switcher.
- **Projects** — Repos from GitHub; project page with languages, libs, tools, expandable README.
- **Resume** — CV with skills, certifications, education; PDF from repo (<code>assets/cv/Leonardo_Briquezi_CV.pdf</code>).
- **Contact** — GitHub, LinkedIn, email and an interactive canvas minigame.
- **Layout** — Responsive shell with anchor navigation, language switcher, contact link and a keyboard-accessible terminal palette.
- **Home** — Selected project covers, skills grid, experience summary and off-clock section.
- **SEO** — Sitemap, robots, per-page meta and OG/Twitter, canonical and hreflang, JSON-LD Person.




## Project structure


| Path | Purpose |
|------|---------|
| <code>assets/</code> | Repo-only: <code>assets/cv/</code> for the resume PDF |
| <code>app/</code> | Next.js App Router: <code>(pt)</code> and <code>en</code> layouts and pages; <code>sitemap.ts</code>, <code>robots.ts</code> for static SEO files |
| <code>components/</code> | Shell (SiteShell, Terminal), Home, Projects, Resume, Contact; Design; JsonLd (Person schema), AnalyticsTracker |
| <code>config/</code> | Site and repo constants, repo list; <code>seo.ts</code> for canonical/hreflang helpers |
| <code>data/</code> | i18n (pt/en), about (home + resume content), contact, skills, resume data |
| <code>lib/</code> | i18n helper, GitHub API, useProjects hook |
| <code>public/</code> | Favicons, icons, images, project covers, sounds and documents (PDF and worker) |



## Author

**Leonardo Briquezi**

- GitHub: [leobrqz](https://github.com/leobrqz)
- LinkedIn: [leonardobri](https://linkedin.com/in/leonardobri)

<hr>

### Credits

Icons:

- [Favicon](https://favicon.io/favicon-generator/) - [Font Tiny5](https://fonts.google.com/specimen/Tiny5)
- [SQL Icon](https://icons8.com/icon/J6KcaRLsTgpZ/sql) by [Icons8](https://icons8.com/)
- [Tabler Icons](https://tabler.io/icons)
- [Simple Icons](https://simpleicons.org/) 
- [Font Awesome](https://fontawesome.com/)
- [Wikimedia Commons](https://commons.wikimedia.org/)
- [SVG Repo](https://www.svgrepo.com/) 
- [Python Software Foundation](https://www.python.org/community/logos/)

Assets:
- [Space Ships](https://disruptorart.itch.io/tiny-ships-free-spaceships)
- [Sound Effects](https://mixkit.co/)