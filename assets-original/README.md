# Original assets (private)

Put the owner's original photographs in `assets-original/photography/`, using the original filenames listed in `content/photography-manifest.json` (for example `IMG_0281.HEIC`). Then run:

```bash
npm run photos
```

Everything in `assets-original/photography/` is **git-ignored** and is never served. Only the processed, metadata-free derivatives in `public/images/` are published, and only once each photo's checks in the manifest are cleared.
