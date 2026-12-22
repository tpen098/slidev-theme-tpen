# Publishing

How to release a new version of `slidev-theme-tpen` to npm. Run these from a clone of the repo on your own computer, on an up-to-date `main`.

## Before the First Release

1. Make an account at npmjs.com if you don't have one, and turn on two-factor sign-in.
2. Check that the name is still free. `npm view slidev-theme-tpen` should answer with a 404.

## Release Steps

1. Update `main` and install:

   ```bash
   git checkout main
   git pull
   npm install
   ```

2. Build the gallery and look through it, with dark mode on too (press D):

   ```bash
   npm run build:gallery
   npm run gallery
   ```

3. Set the version. The first release ships as `0.1.0`, which `package.json` already says, so skip this step for it. After that, pick the part to raise:

   ```bash
   npm version patch   # fixes only
   npm version minor   # new layouts, components or options
   npm version major   # a change that breaks existing decks
   ```

   `npm version` updates `package.json`, commits and tags the release.

4. Add the release to `CHANGELOG.md` and commit it.

5. Check what the package will hold. Expect `components`, `layouts`, `setup`, `styles`, `utils`, `docs`, `skills`, `AGENTS.md`, `CHANGELOG.md`, `README.md` and `LICENSE`, and nothing from `gallery`:

   ```bash
   npm pack --dry-run
   ```

6. Sign in and publish. npm asks for your two-factor code:

   ```bash
   npm login
   npm publish
   ```

7. Tag the first release by hand (`npm version` tags later ones), then push the commits and tags:

   ```bash
   git tag v0.1.0
   git push origin main --tags
   ```

8. Check the package page at npmjs.com/package/slidev-theme-tpen, then install it in a deck with `theme: tpen` and run it once.

## If Something Goes Wrong

- npm lets you unpublish a version within 72 hours, but the version number can't be used again. Publish a fixed version with the next number instead.
- To steer people off a bad version without removing it, run `npm deprecate slidev-theme-tpen@<version> "<reason>"`.
