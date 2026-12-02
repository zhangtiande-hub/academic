# Teddy Zhang

Teddy Zhang’s academic homepage features a research biography, education history, and a Google Scholar profile. It uses the [Anleeno Academic](https://github.com/Anleeno/anleeno-academic) template.

## Quick Start

Node.js 22 or later is recommended.

```bash
git clone https://github.com/zhangtiande-hub/academic.git
cd academic
npm install
npm run dev
```

Other commands:

| Command                     | Purpose                                   |
| --------------------------- | ----------------------------------------- |
| `npm run build`           | Build the website for publishing          |
| `npm run preview`         | Preview the production build locally      |
| `npm run lint`            | Check source code style and common errors |
| `npm run validate:config` | Check configuration files                 |
| `npm test`                | Run automated tests                       |

## Customize

Most site content can be updated through beginner-friendly JSON files. See
[`config/README.md`](config/README.md) for a short editing guide.

| Content                                            | File                                  |
| -------------------------------------------------- | ------------------------------------- |
| Site title, description, language, and footer name | `config/site.json`                  |
| Profile and social links                           | `config/hero.json`                  |
| Biography                                          | `config/about.json`                 |
| News                                               | `config/news.json`                  |
| Publications                                       | `config/publications.json`          |
| Custom paper previews (optional)                   | `config/publication-previews.json`  |
| Related Papers and Daily Papers (optional)         | `config/paper-recommendations.json` |
| Experience                                         | `config/experience.json`            |
| Education (optional)                               | `config/education.json`             |
| Selected Awards (optional)                         | `config/awards.json`                |
| Projects                                           | `config/projects.json`              |
| Theme colors                                       | `config/theme.jsonc`                |
| Images, résumé, logos, and video                 | `src/assets/personal/`                       |

Education and Selected Awards are configurable and hidden by default. Replace the
sample entries in their JSON files, then set `"enabled": true` to show either
section before Selected Projects. Set `"enabled": false` to hide it without
deleting its content; the corresponding navigation item is hidden as well.
An empty `items` list also hides the section. See the
[configuration examples](config/README.md#education-and-selected-awards).

To show citation counts, set the Google Scholar social link (`"icon": "scholar"`) in `config/hero.json`. Remove that entry to disable citation counts.

Rebuild and redeploy after changing configuration on a published site.

Paper previews provide five fixed templates selected with `template` in
`config/publication-previews.json`: `basic`, `narrative`, `comparison`, `budget`,
and `challenge`. Configure content, section labels, initial abstract expansion,
and figure background blending without editing components. See the
[template guide and examples](config/README.md#paper-preview-modals).

## Project structure

- `config/`: editable website content and theme settings; `config/schemas/` defines their validation rules.
- `src/siteConfig.js`: shared configuration entry point and asset resolution.
- `src/components/`: reusable interface components and paper previews.
- `src/css/`: component styles and shared typography.
- `src/hooks/`: shared interaction logic, including modal behavior and scroll locking.
- `src/utils/`: shared utilities.
- `src/assets/personal/`: images, PDFs, logos, and video.
- `scripts/`: configuration checks and regression tests.

Content and theme settings are separated from presentation components. Update
the configuration files for content changes, and the corresponding component
and stylesheet for layout changes. Keep component-specific styles out of global
stylesheets.

## Deployment

The included GitHub Actions workflow deploys the `main` branch to GitHub Pages.
Lint, tests, and configuration/build checks must pass before deployment.

1. Open **Settings → Pages** in your repository.
2. Select **GitHub Actions** as the source.
3. Push to `main`.

This site uses the GitHub Pages project path `/academic/`. For a custom domain, configure the domain in Pages settings and set `base: '/'` in `vite.config.js`.

## License

The website code is available under the [MIT License](LICENSE). See [the upstream content and media notice](CONTENT-LICENSE.md).

Third-party code and materials retain their respective licenses and copyright
notices; this project's license does not override those terms.

## Acknowledgements

Anleeno Academic is derived from [LucyLing24/longling](https://github.com/LucyLing24/longling).
