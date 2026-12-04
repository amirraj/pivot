# PIVOT project website

Static project website for **PIVOT: Learning Cooperative Humanoid Loco-Manipulation in Confined Spaces** by Amir Hossain Raj, Dibyendu Das, Harsh Rangwala, and Xuesu Xiao, George Mason University.

Paper: https://arxiv.org/abs/2611.36906

## Preview locally

No build tools or package installation are required. Open `index.html` directly, or run from this directory:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open http://127.0.0.1:8000. The HTTP preview supports clipboard access in browsers that provide it. Direct file previews fall back to selecting the citation text.

## GitHub Pages

This repository contains the PIVOT project website. Its GitHub Pages address is https://amirraj.com/pivot/. The included workflow publishes updates when changes are pushed to `main`.

To update the site, commit the website changes and push to `main`. Track the deployment in **Actions → Publish PIVOT to GitHub Pages**. The workflow publishes only the website and its assets.

For a fork, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**, then update the canonical and social preview URLs in `index.html` for the new repository.

Alternatively, select **Deploy from a branch**, `main`, `/(root)`; no build step is necessary. For this option, remove `.github/workflows/pages.yml` so only one publishing mechanism is active.

The canonical URL, Open Graph URL, and absolute social preview image URLs in `index.html` are configured for `https://amirraj.com/pivot/`. Relative asset paths support this project subdirectory. No separate GitHub account or custom domain is required.

GitHub references: [Create a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [custom Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Content and media

The page is a standalone, method-focused demonstration: real hardware, shared-load perception and action, human demonstrations, simulation, and citation.

- Six physical-robot videos: a 24-second highlight reel and five task edits from original drone and ground-camera recordings. Task edits use synchronized camera insets without camera-name labels, and clearly mark accelerated playback. Four task edits also include colorful, synchronized LiDAR insets combining both robots’ measured scans through offline registration. Insets cover unused lab background; the offset-corridor edit retains its two-camera view because its sensor recording is unavailable.
- Eight training videos: four paired VR demonstrations and four simulation examples, each 18–20 seconds at real-time speed.
- Two sensor videos rendered from recorded data: real sensor-frame LiDAR with timestamp-matched onboard RGB, and simulated world-aligned LiDAR alongside both robot cameras.
- All 16 videos are original-source edits, use H.264 with fast-start MP4, and are silent. `assets/media-provenance.json` records their source files, timing, and processing.
- Select clips through thumbnail galleries. Only the active clip plays; media load on demand. The hero honors reduced-motion and data-saving preferences.
- Original paper diagrams explain the shared-load formulation and training pipeline, both visible directly on the page. A collapsed Key results section presents six original paper plots: simulation, hardware, shared-load formulation, perception, paired demonstrations, and student training stages. Related ablations are paired on desktop and stacked on mobile; every plot supports enlargement and original PDF access.
- Asterisks mark the equal-contributing authors; the definition appears below the citation details.
- The paper is identified as an arXiv preprint; no conference acceptance is claimed.
- **Code — Coming soon** is intentionally disabled until the research code is released.

## Design references

The simplified presentation takes structural cues from [Stanford HumanPlus](https://humanoid-ai.github.io/), [CMU OmniH2O](https://omni.human2humanoid.com/), and [MIT SoftMimic](https://gmargo11.github.io/softmimic/): a clear title, robot demonstrations, concise method explanations, and original diagrams. Plum accents, colored wordmark dots, and “The one where the robots pivot” add a subtle Friends reference. Key results and BibTeX expand on request. All research content and assets remain original to this project; no reference-site code or assets were copied.

## Editing

The tab icon is an original SVG illustration of a beige couch turning on a staircase, inspired by the Friends “Pivot!” scene, with an ICO fallback for browsers that need it.

- `index.html`: page content, links, figures, results, citation.
- `styles.css`: responsive design, colors, typography, and motion preferences.
- `script.js`: thumbnail galleries, playback controls, figure viewer, citation copying.
- `assets/`: all local fonts, figures, posters, videos, and downloads.

No analytics, external font services, JavaScript dependencies, or backend are required. Lato is self-hosted under the included Open Font License. Scientific media remain the authors' work; no new license is assigned to them by this website.
