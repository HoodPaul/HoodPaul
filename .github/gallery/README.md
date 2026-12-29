# Maintaining the Amiga profile

[Open the profile](https://github.com/HoodPaul) · [Refresh Amiga gallery](https://github.com/HoodPaul/HoodPaul/actions/workflows/amiga-gallery.yml)

## Adding a project

Make the repository public under HoodPaul. Use an `amiga-` name or add the `amiga` topic. The gallery also recognises `amiga-*` topics, `commodore-amiga` and names such as `my-amiga-project`. Forks are included.

- Give the repository a clear About description and start its README with a short heading.
- To choose the picture, put `profile.png`, `profile.jpg` or `profile.webp` in the project root or its `docs` folder. Keep it under 8 MB.
- Otherwise the gallery looks for a local picture in the README, then a conventional preview file. It uses GitHub’s repository preview if there is no suitable image.

New entries appear under **More Amiga projects**. The next successful refresh removes projects that are no longer public. As with any public Git repository, previous commits can still contain earlier versions.

## Editing the gallery

Edit the introduction and closing notes in the [profile README](../../README.md) outside the gallery markers. Changes between the markers are regenerated.

[projects.json](projects.json) holds the hand-written entries in display order. Each entry uses GitHub’s numeric repository ID so a rename keeps its title, section and links. To customise an automatic entry, follow an existing entry and use public details only. The revision pins its image to a specific commit. Guide links follow the current default branch.

## My Amiga builds

The collection uses a single public repository entry with a `machines` list. Entries with a `note` appear in the build diary table. The other machines appear below it as links. The website and Markdown files are in [amiga-builds](https://github.com/HoodPaul/amiga-builds). Photo and component updates belong there.

## Running a check

The [workflow](../workflows/amiga-gallery.yml) checks at 00:23, 06:23, 12:23 and 18:23 UTC, and after relevant pushes to `main`. For an immediate refresh, open **Actions**, select **Refresh Amiga gallery** and choose **Run workflow** on `main`. No personal access token is required.

GitHub can [pause scheduled runs after 60 days without repository activity](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule). If the workflow is disabled, select **Enable workflow** before running it.

For a local check with Node.js 22 or newer, run these commands from the repository root. The second command updates the working copy only.

```sh
node --test .github/gallery/gallery.test.cjs
node .github/gallery/gallery.cjs
git diff -- README.md
```
