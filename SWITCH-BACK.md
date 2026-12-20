# Switching andersenlab.org between the new and old sites

The domain **andersenlab.org** can point at only one GitHub Pages site at a
time. Which site gets it is set in each repository's
**Settings > Pages > Custom domain** (for this repository, the `CNAME` file in
`main` sets it too). The DNS records at the domain registrar point at GitHub
and never need to change for a switch in either direction.

| | New site | Old site |
|---|---|---|
| Repository | [AndersenLab/andersenlab-website](https://github.com/AndersenLab/andersenlab-website) | [AndersenLab/andersenlab.github.io](https://github.com/AndersenLab/andersenlab.github.io) |
| Published from | `gh-pages` branch, built by the workflows | `master` branch, built by GitHub Pages |
| Address while it has the domain | https://andersenlab.org | https://andersenlab.org |
| Address while the other site has the domain | https://andersenlab.org/andersenlab-website/ | https://andersenlab.github.io |

## Where the old site is saved

The old site is the repository
[AndersenLab/andersenlab.github.io](https://github.com/AndersenLab/andersenlab.github.io).
Nothing in it was deleted or edited for the launch. Its last content commit
before the launch is `c5faa790fe6b1eaeaee144538e5556f161793b9b` ("Update pubs_data.yaml", Dec 17, 2026) on `master`. When the
custom domain is removed from it, GitHub may add one commit that deletes its
`CNAME` file; putting the domain back re-creates that file.

After the switch, the old site stays online at https://andersenlab.github.io,
so it can be checked at any time. Please do not delete that repository or
change its Pages settings other than the custom domain.

Other GitHub Pages sites in the AndersenLab organization (for example
`dry-guide`) also move from andersenlab.org/<name> to
andersenlab.github.io/<name> while the old site does not hold the domain.
The new site's 404 page sends visitors who follow an old address there.

## Switch back to the old site

1. In **AndersenLab/andersenlab-website**, delete the `CNAME` file from
   `main` (open the file on github.com, choose the trash icon, and commit).
   Do this first, so the next build does not claim the domain again.
2. In **AndersenLab/andersenlab-website**, open **Settings > Pages**. If
   **Custom domain** still shows andersenlab.org, choose **Remove**.
3. In **AndersenLab/andersenlab.github.io**, open **Settings > Pages**, type
   `andersenlab.org` under **Custom domain**, and choose **Save**.
4. When GitHub offers it (usually within an hour), tick **Enforce HTTPS** on
   the same page.

andersenlab.org shows the old site again within a few minutes. The new site
stays online at https://andersenlab.org/andersenlab-website/ (as it was before
the launch) and keeps updating, so it is ready if you switch forward again.

## Switch (forward) to the new site

This is what was done at launch, and how to redo it after a switch back.

1. In **AndersenLab/andersenlab.github.io**, open **Settings > Pages** and
   choose **Remove** next to the custom domain andersenlab.org.
2. In **AndersenLab/andersenlab-website**, add a file named `CNAME` to `main`
   whose only line is `andersenlab.org`, and commit it. The next build
   publishes the site there. (Typing andersenlab.org under **Settings > Pages >
   Custom domain** also works, but keep the `CNAME` file so later builds keep
   the domain.)
3. When GitHub offers it, tick **Enforce HTTPS** under **Settings > Pages** in
   AndersenLab/andersenlab-website.

The site's address in the build (links, images, and the README's first line)
follows the custom domain automatically; nothing else needs to change.

## Launch record

- Dec 20, 2026: Erik approved the switch. The NIL and fosmid browsers were moved
  to this repository first, at the same addresses (`/NILs/`, `/fosmid/`).
