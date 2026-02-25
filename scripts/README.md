# Game build scripts

## Unzip a Unity WebGL build (`unzip-game.js`)

One game per run: **only the folder for that game is created or overwritten.** No batch creation of folders for every game.

**Two modes**

- **Single slot (recommended when games live on server):** use `--single`. Extracts to `public/games/current/` and overwrites it each time. Only one game is on disk; run again to switch games. The app loads the current game from `manifest.json`.
- **Per-game folders:** omit `--single`. Extracts to `public/games/<gameId>/`. Use when you want multiple games on disk at once.

**Usage**

```bash
# Single slot: only the playing game on disk (overwrites public/games/current)
npm run game:unzip -- "https://drive.google.com/uc?export=download&id=FILE_ID" web-test --single

# Per-game: extract to public/games/web-test/
npm run game:unzip -- path/to/TestBuild.zip web-test
npm run game:unzip -- "https://drive.google.com/uc?export=download&id=FILE_ID" web-test
```

**Example (your build)**

- Share link: `https://drive.google.com/file/d/1QUzef6yThidMHigd9Fb_ezaBYyzIXMEG/view?usp=sharing`
- Direct download: `https://drive.google.com/uc?export=download&id=1QUzef6yThidMHigd9Fb_ezaBYyzIXMEG`

```bash
npm run game:unzip -- "https://drive.google.com/uc?export=download&id=1QUzef6yThidMHigd9Fb_ezaBYyzIXMEG" web-test
```

**Output**

- Extracts to `public/games/<gameId>/`. If the zip has a single top-level folder (e.g. `TestBuild/`), that is kept, so paths become `public/games/<gameId>/TestBuild/Build/` and `TemplateData/`.
- Prints a snippet to add to `src/features/game-arcade/data/games.ts` with the correct `buildUrl`, `loaderUrl`, etc.

**Server workflow**

When games live on a server:

1. Store zip URLs (e.g. in a CMS or config).  
2. Run this script (e.g. in CI or a one-off job) to download and extract each game into `public/games/<gameId>/`.  
3. Deploy the web app so `public/games/` is served at `/games/`.  
4. Keep `games.ts` (or a backend API) in sync with the extracted game ids and paths.

For dynamic “unzip on demand” in the browser, you’d need a different approach (e.g. backend endpoint that unzips and serves, or client-side unzip with blob URLs and CORS).
