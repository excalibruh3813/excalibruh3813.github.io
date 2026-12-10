# moon999

My blog. Plain text files, no JavaScript, no build step.

Live at: `https://<your-github-username>.github.io/moon999/`

## How it works

- `index.md` is the home page.
- `posts/` holds the posts. One file per post.
- `_config.yml` holds the site title and the theme.
- GitHub turns these files into a website for free (GitHub Pages).

## Publish a post

1. Copy `posts/2026-12-10-hello-world.md` to a new file in `posts/`.
2. Name it `YYYY-MM-DD-short-title.md`.
3. Write the post below the `---` block.
4. Keep the top block (the part between the `---` lines). Change the title and the date.
5. Run these commands:

```sh
git add .
git commit -m "post: short title"
git push
```

The site updates in about one minute.

## First push (only once)

Create an empty repository on GitHub. Then:

```sh
git init
git add .
git commit -m "start blog"
git branch -M main
git remote add origin https://github.com/<you>/moon999.git
git push -u origin main
```

Then open: repository -> Settings -> Pages -> Source: "Deploy from a branch" ->
Branch: `main`, folder: `/ (root)` -> Save.

The repository must be public. That is free.
