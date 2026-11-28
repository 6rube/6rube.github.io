# 6rube

Jekyll site published at [6rube.github.io](https://6rube.github.io).

## Local preview

Install Ruby 3.4 (see `.ruby-version`), Bundler, and your platform's C/C++ build
tools for native gems. If Bundler is missing, run `gem install bundler`.
Then, from this repository:

```bash
./install.sh
```

This installs the locked dependencies into `vendor/bundle` and starts a preview
at <http://127.0.0.1:4000> with live reload. Stop it with Ctrl+C. Subsequent starts
can use the same script, or `bundle exec jekyll serve --livereload`.
Restart the server after editing `_config.yml`.

For a container or remote workspace, expose the server with
`./install.sh --host 0.0.0.0` and forward port 4000 (and 35729 for live reload).
Use `./install.sh --port 4001` if port 4000 is already taken.

To test the production build locally:

```bash
JEKYLL_ENV=production bundle exec jekyll build --trace
```

The generated static site is written to `_site/`. Dependencies, caches, and
generated output are ignored by Git; commit `Gemfile.lock` when updating gems.

## GitHub Pages

1. In the GitHub repository, open **Settings → Pages** and set **Build and
   deployment → Source** to **GitHub Actions**.
2. Push these changes to `main`. The **Build and deploy Jekyll** workflow builds
   the site and deploys it to GitHub Pages. It can also be run manually from
   the Actions tab. Pull requests run the build without deploying.

Local previews and GitHub Actions use the same Gemfile and lockfile. The custom
workflow builds Jekyll 4 directly; GitHub Pages hosts the generated static files.
See [GitHub's custom workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

`_config.yml` sets `url: "https://6rube.github.io"` and `baseurl: ""` for this
user site. If you move it to a project repository, set `baseurl: "/repository-name"`
and adjust `url` to the hosting account's domain.
