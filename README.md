# Kian Wain Physiotherapy

A responsive static website for Kian Wain Physiotherapy in Dehradun. It uses only HTML, CSS, JavaScript, and the supplied photos and treatment videos, so it can be hosted directly with GitHub Pages.

The expanded conditions section uses credited public rehabilitation images from Wikimedia Commons. The patient feedback cards are clearly marked sample copy and should be replaced with real, approved feedback before the site is used publicly.

## Publish with GitHub Pages

This repository includes a GitHub Actions workflow that publishes the static site whenever a commit reaches `main`.

1. Open **Settings → Pages** in the GitHub repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push the latest commit to `main` (or run **Deploy site to GitHub Pages** from the **Actions** tab).
4. Wait for the workflow to finish. The site URL is `https://physioakush.github.io/physio/`.

All asset links are relative, so they work at the repository’s Pages subpath. The workflow uploads the static files directly; no package install or build command is needed.
