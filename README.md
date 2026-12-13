# Drory Shohat - Personal Website

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen)](https://dshohat.github.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

A personal portfolio and project showcase website for **Drory Shohat**, an AI & Hardware Engineer at Intel. Alongside the professional portfolio, the site contains browser games, family recipes and podcasts, travel itineraries, and Capoeira workshops and projects.

The site uses static HTML, CSS, JavaScript, and content files, with no application build step or backend.

**Privacy:** The [Private projects section](Private/index.html) is public. "Private" is a naming convention, not access control. Published pages, transcripts, and recordings are accessible to website visitors.

## 🌐 Live Site

**Main Site:** [https://dshohat.github.io](https://dshohat.github.io)

**Projects Hub:** [https://dshohat.github.io/Private/index.html](https://dshohat.github.io/Private/index.html)

---

## 📁 Project Structure

```text
dshohat.github.io/
├── index.html              # Main portfolio page
├── styles.css              # Main site styles
├── script.js               # Main site JavaScript
├── search-index.json       # Global search index
├── start-server.bat        # Local development server launcher
├── favicon.svg             # Site favicon
├── Me*.jpg/png/webp        # Profile images
│
├── css/
│   └── search.css          # Search component styles
│
├── js/
│   └── search.js           # Global search functionality
│
├── misc/                   # Standalone utilities and documents
│   ├── barcode_generator.html
│   ├── mechina/            # Mechina pages
│   └── yaniv.html          # Compatibility redirect to Capoeira/Yaniv
│
└── Private/                # Publicly accessible personal projects
    ├── index.html          # Private projects hub
    ├── favicon.svg         # Private section favicon
    │
    ├── Capoeira/           # Workshops and soundboards
    │   ├── index.html      # Capoeira hub
    │   ├── style.css       # Shared Capoeira styles
    │   ├── workshop.js     # Interactive transcript and audio reader
    │   ├── icons.svg       # Locally bundled Lucide icons
    │   ├── lucide-LICENSE  # Icon license
    │   ├── berimbau.jpg    # Credited workshop illustration
    │   ├── Workshops/
    │   │   └── raphael-2026-12-08/
    │   │       ├── index.html
    │   │       ├── transcript.html  # Original supplied transcript
    │   │       └── recording.mp3    # Hosted audio, approximately 34 MiB
    │   └── Yaniv/
    │       ├── yaniv.html  # Random-sound button
    │       ├── yaniv.png   # Button and listing image
    │       ├── sounds/    # 18 OGG sound clips
    │       └── update-sounds.ps1
    │
    ├── Games/              # Interactive games
    │   ├── games.html      # Games gallery page
    │   ├── games-data.json # Games metadata
    │   │
    │   ├── Chess/          # Chess game
    │   │   ├── chess.html
    │   │   ├── script.js
    │   │   └── style.css
    │   │
    │   ├── KnightChase/    # Knight Chase game
    │   │   ├── knight-chase.html
    │   │   ├── script.js
    │   │   └── style.css
    │   │
    │   ├── FourInARow/     # Four in a Row (Connect 4)
    │   │   ├── four-in-a-row.html
    │   │   ├── script.js
    │   │   └── style.css
    │   │
    │   ├── Backgammon/     # Backgammon game
    │   │   ├── backgammon.html
    │   │   ├── script.js
    │   │   └── style.css
    │   │
    │   └── IndependenceTrivia/  # Hebrew trivia about Israel
    │       ├── independence-trivia.html
    │       ├── questions.json
    │       ├── script.js
    │       ├── style.css
    │       ├── batches/    # Question batches by category
    │       └── sources/   # Source material and question tooling
    │
    ├── Podcasts/           # Family podcast series
    │   ├── podcasts.html
    │   ├── podcasts-data.json
    │   └── Shlomo/         # Audio files
    │
    ├── Recepies/           # Family recipes (existing spelling retained)
    │   ├── recipes.html
    │   ├── recipe.html
    │   ├── recipes-data.json
    │   └── *.txt           # Hebrew recipe files
    │
    ├── Tools/              # Local audio-preparation utilities
    │   └── combine_audio.py
    │
    └── Trips/              # Travel itineraries
        ├── trips.html
        ├── Croatia 2026/
        │   └── index.html
        └── Crete 2026/
            └── index.html
```

---

## 🎯 Features

### Main Portfolio
[index.html](index.html) presents:
- **Hero Section**: Professional introduction as AI & Hardware Engineer
- **About Me**: Background, experience highlights, and social links
- **Experience**: Professional history at Intel and previous roles
- **Skills**: Technical expertise visualization
- **Contact**: Communication channels

### Private Projects
The [projects hub](Private/index.html) links to the following collections.

#### Capoeira
[Private/Capoeira/index.html](Private/Capoeira/index.html) brings together workshops, musicality, and soundboards.

**Mestre Raphael de Lima master class, 8 December 2026:**
- A [Hebrew workshop reader](Private/Capoeira/Workshops/raphael-2026-12-08/index.html) covering a 74:22 recording in 23 chapters.
- All 164 transcript lines preserved, with Hebrew, original-language, and bilingual views.
- Search, speaker filters, conversation/music filters, and chapter bookmarks stored in the visitor's browser.
- A chapter timeline and shareable chapter links such as `#s2`.
- Hosted MP3 playback, timestamp seeking, and chapter play/pause/resume. Chapter playback stops at its boundary; full-recording playback is also available.
- Optional chapter following and approximate active-line highlighting during playback.
- The [original transcript](Private/Capoeira/Workshops/raphael-2026-12-08/transcript.html) remains available separately. Its timestamps are approximate, not word-level alignment.

The recording is a 64 kbps mono MP3 of approximately 34 MiB. Visitors do not need a local audio file or Google Drive access.

**Yaniv soundboard:**
- [Private/Capoeira/Yaniv/yaniv.html](Private/Capoeira/Yaniv/yaniv.html) plays a random clip from an 18-clip OGG collection.
- The page, portrait, sound clips, and update script live together under Capoeira.
- [misc/yaniv.html](misc/yaniv.html) redirects to the new location so existing page links continue to work.

#### 🎮 My Games
The [games gallery](Private/Games/games.html) contains browser-based games:

| Game | Description | Features |
|------|-------------|----------|
| **Chess with a Friend** | Full chess implementation for two players | Move validation, castling, en passant, import/export, undo |
| **Knight Chase** | Strategic knight-vs-knight on shrinking board | Blocking mechanics, multiple win conditions, statistics |
| **Four in a Row** | Classic Connect Four game | 7×6 grid, win detection, score tracking, persistence |
| **Backgammon** | Classic dice-based race game | Full rules, gammon scoring (2 pts), best of 5 matches, full undo across turns, mobile-responsive |
| **Independence Day Trivia** | Hebrew trivia about Israel | Up to 4 players, 8 categories, difficulty levels, interactive map, and local high scores |

#### 🎙️ My Podcasts
The [podcast collection](Private/Podcasts/podcasts.html) includes Hebrew family stories featuring:
- **"שלמה שוחט: דברים פרטיים לגמרי"** (Shlomo Shohat: Completely Private Things)
- Conversations with Shlomo Shohat about family memories and personal history
- Audio player with episode navigation

#### 🍳 My Recipes
The [recipe collection](Private/Recepies/recipes.html) contains family recipes in Hebrew:
- Perfect Rice (אורז מושלם)
- Yom Kippur Chicken (עוף של יום כיפור)
- Festive Nile Perch (דג נסיכה חגיגי)
- Perfect Baked Potatoes (תפוחי אדמה אפויים)
- Aba's Tbeet (טביט של אבא)

#### My Trips
The [trips gallery](Private/Trips/trips.html) links to travel plans and destination pages:
- [Croatia 2026](Private/Trips/Croatia%202026/index.html)
- [Crete 2026](Private/Trips/Crete%202026/index.html)

### Standalone Utilities
- [Barcode generator](misc/barcode_generator.html)
- [Mechina documents](misc/mechina/index.html)

### 🔍 Search System
- Global site-wide search functionality
- Supports Hebrew and English content
- Manually maintained [search-index.json](search-index.json), including Capoeira workshops and Yaniv

---

## 🛠️ Technologies

| Category | Technologies |
|----------|-------------|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) |
| **Fonts** | Google Fonts (Inter, Heebo) |
| **Design** | Responsive, Mobile-first, CSS Grid/Flexbox |
| **Hosting** | GitHub Pages |
| **Icons** | SVG, Unicode Emoji, locally bundled Lucide icons in Capoeira |
| **Content** | JSON metadata, HTML transcripts, text recipes, and audio files |
| **Browser Storage** | Local bookmarks, scores, and game state where supported |

---

## 🚀 Local Development

### Quick Start
```bash
# Clone the repository
git clone https://github.com/dshohat/dshohat.github.io.git
cd dshohat.github.io

# Start a local server with byte-range support (requires Node.js/npm)
npx --yes http-server . -a 127.0.0.1 -p 8000 -c-1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). If the port is occupied, choose another with `-p` and use that port in the URLs below.

This preview server supports HTTP byte-range requests, which are needed for reliable seeking to later audio chapters. It is a development tool only; the site has no npm build step or runtime framework dependency.

For basic page testing, the existing Windows launcher [start-server.bat](start-server.bat) or Python can also serve the site:

```powershell
.\start-server.bat
```

```bash
python -m http.server 8000
```

The launcher uses Python's basic HTTP server. It does not provide the range support required for reliable chapter-seeking tests; use the Node.js command above for audio work. On Windows, `py -3 -m http.server 8000` is another way to select Python.

Serve the site over HTTP rather than opening pages directly with `file://`: galleries, search, and the workshop reader fetch their content files.

### Access Points
| Page | URL |
|------|-----|
| Main Site | http://127.0.0.1:8000/index.html |
| Private Projects | http://127.0.0.1:8000/Private/index.html |
| Capoeira | http://127.0.0.1:8000/Private/Capoeira/index.html |
| Raphael Workshop | http://127.0.0.1:8000/Private/Capoeira/Workshops/raphael-2026-12-08/index.html |
| Yaniv Soundboard | http://127.0.0.1:8000/Private/Capoeira/Yaniv/yaniv.html |
| Games | http://127.0.0.1:8000/Private/Games/games.html |
| Recipes | http://127.0.0.1:8000/Private/Recepies/recipes.html |
| Podcasts | http://127.0.0.1:8000/Private/Podcasts/podcasts.html |
| Trips | http://127.0.0.1:8000/Private/Trips/trips.html |

---

## 🎨 Design System

### Color Palette
| Purpose | Color |
|---------|-------|
| Primary Blue | `#2563eb` |
| Gradient Start | `#667eea` |
| Gradient End | `#764ba2` |
| Text Primary | `#333` |
| Background | `#fff` / `#f8fafc` |
| Capoeira Accent | `#176b5a` |
| Workshop Conversation Chapters | `#d6e6f8` |
| Workshop Music Chapters | `#f3dc9a` |

These are shared reference colors, not a single enforced theme. Games and individual projects may retain their own visual styles.

### Typography
- **Primary Font**: Inter (English content)
- **Hebrew Font**: Heebo (Hebrew content)

### Responsive Breakpoints
- Mobile: `< 480px`
- Tablet: `< 768px`
- Desktop: `> 768px`

---

## 📝 Adding New Content

### Adding a New Game
1. Create folder in `Private/Games/YourGame/`
2. Add `your-game.html`, `script.js`, `style.css`
3. Update [Private/Games/games-data.json](Private/Games/games-data.json) with game metadata
4. Add an entry to [search-index.json](search-index.json) if searchable

### Adding a New Recipe
1. Create `.txt` file in `Private/Recepies/`
2. Add an entry to [Private/Recepies/recipes-data.json](Private/Recepies/recipes-data.json)
3. Update [search-index.json](search-index.json)

### Adding a Podcast Episode
1. Add `.mp3` file to appropriate folder in `Private/Podcasts/`
2. Update [Private/Podcasts/podcasts-data.json](Private/Podcasts/podcasts-data.json) with episode metadata
3. Update [search-index.json](search-index.json) for searchable episodes

### Adding a Trip
1. Create a destination folder and its page under `Private/Trips/`.
2. Add a card to [Private/Trips/trips.html](Private/Trips/trips.html).
3. Add searchable content to [search-index.json](search-index.json).

### Adding a Capoeira Project or Workshop
1. Keep each project's page and assets together under `Private/Capoeira/`; workshops live under `Private/Capoeira/Workshops/`.
2. Add a labeled entry to [Private/Capoeira/index.html](Private/Capoeira/index.html) and an entry to [search-index.json](search-index.json).
3. Include a back link to the Capoeira hub, appropriate language/direction attributes, and asset credits where needed.
4. For audio, use a browser-compatible format and verify timestamp seeking through a range-capable server. Keep file sizes reasonable: binary revisions also increase Git history size.

The current [workshop.js](Private/Capoeira/workshop.js) reader is configured for Raphael's session, not a generic workshop catalog. It reads the original transcript's `.sec` and `.line` elements, expects 23 chapters, uses a 4,462-second endpoint, and has a session-specific bookmark key. Adapt those settings and the page's recording path before reusing it for another workshop.

### Updating Yaniv's Sounds
Add OGG, MP3, or WAV clips directly to the [sounds folder](Private/Capoeira/Yaniv/sounds), then run the [updater](Private/Capoeira/Yaniv/update-sounds.ps1) from the repository root:

```powershell
.\Private\Capoeira\Yaniv\update-sounds.ps1
```

The script resolves its files relative to its own location, regenerates the sound list in the [Yaniv page](Private/Capoeira/Yaniv/yaniv.html), and waits for Enter when finished. Keep clips directly in the sounds folder: generated URLs use each file's name, not nested subdirectory paths. Update the displayed clip count in the Capoeira listing and search entry when the collection changes.

Preserve existing URL casing and the spelling of `Recepies`. Keep compatibility redirects when moving published pages.

---

## Verification

There is no project-wide build or automated test runner. Validate the affected pages in a browser and check:
- Local navigation, search results, relative asset URLs, and redirects.
- Mobile and desktop layouts, including Hebrew RTL text and mixed-language content.
- Audio playback and seeking, chapter pause/resume, end-of-chapter stopping, and full-recording playback.
- Loading/error states and browser-local persistence where applicable.
- JSON validity, changed JavaScript syntax, and `git diff --check` before committing.

For workshop playback changes, test the first click before metadata loads, timestamps beyond one hour, pausing during buffering, and retry after a failed load. Browser codec support varies, so check actual playback in a supported browser rather than relying only on successful HTTP responses.

---

## 🔗 Links

- **Website**: [dshohat.github.io](https://dshohat.github.io)
- **GitHub**: [github.com/dshohat](https://github.com/dshohat)
- **LinkedIn**: [linkedin.com/in/drorys](https://linkedin.com/in/drorys)
- **YouTube**: [youtube.com/@drory72](https://youtube.com/@drory72)

---

## 📄 License and Credits

The site's existing license declaration is [MIT](https://opensource.org/licenses/MIT). A standalone license file is not currently included in the repository.

Third-party assets retain their own licenses:
- Capoeira's Lucide icons are bundled locally with their [license text](Private/Capoeira/lucide-LICENSE).
- The berimbau photograph is by [Horst Nogajski](https://commons.wikimedia.org/wiki/File:Hn_3berimbau.jpg), licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). It is illustrative, not a photograph of the workshop.

---

## 👤 Author

**Drory Shohat**  
AI & Hardware Engineer at Intel Israel  
*Building the future of AI in hardware with innovative solutions*

---

*Last updated: 13 December 2026*
