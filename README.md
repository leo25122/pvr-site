# PVR — website

The product site for **PVR**, a signal recorder and analyser for Siemens
S7-300/400/1200/1500 PLCs, and for **PVR SCADA Server**, its always-on server (PVR 3.3.0: one product, one setup for both). Published with GitHub Pages at
<https://www.processvaluerecorder.com/>.

Support: <support@processvaluerecorder.com> · information and licences: <info@processvaluerecorder.com> · licence portal:
<https://license.processvaluerecorder.com/>

## Structure

```
_src/               the SOURCES of the pages: one file per page, both languages in it. Not served by GitHub Pages
                    (a folder whose name starts with _), and marked noindex in case it ever were
                    _header.html and _footer.html: the menu and the foot of every page, written once
index.html          the home page: a recording to touch, what PVR does, in short, the two setups, and the way to every other page
recording.html      how to record, the Live window, speed, what the file guarantees
analysis.html       markers and statistics, advanced analysis, computed channels with the 175 functions
fastcapture.html    PVR FastCapture
drives.html         electric drives: which ones, the question before connecting, how they are read
network.html        the recording from a browser and from another PC with PVR
connection.html     connections and CPUs, signal names, what PVR does not do
functions.html      the map of every function (3D). NOT made here: see "The map of the functions"
editions.html       Free and PRO, feature by feature
licence.html        how to request a licence, for PVR and for the server
download.html       the setups and the installation: version, file name, size and links of a release are here
support.html        tickets and addresses
datasheet.html      the technical datasheet of PVR, DS-PVR-32 — prints as a proper document
scada.html          the product story of PVR SCADA Server (hero, how it works, pages, history, alarms, licence, FAQ)
datasheet-scada.html  the technical datasheet of the server, DS-PVRS-32
faq.html            licensing, requirements and procedures, with the server's own group
quickstart.html     from installing to the first recorded file, in ten steps
whats-new.html      what is new in the current version (its source is written by the product's release tools)
it/                 the same pages in Italian
404.html            served by GitHub Pages for unknown paths; the only page that keeps both languages
_src/setups.json    the two setups of the release, for pvr-version.json
sitemap.xml         every page of both languages, each with its other language
pvr-version.json    the latest version, its news, size and SHA-256 of the two setups: PVR reads it, the address never changes
llms.txt            what the site is and where its pages are, for the programs that read it for an AI assistant
robots.txt, BingSiteAuth.xml, <32 hex>.txt, CNAME   for the search engines and for the domain: never remove them
favicon.ico, site.webmanifest, assets/favicon-*.png, assets/apple-touch-icon.png   the icons
assets/img/card-*.jpg   the picture shown when a page is shared (1200 x 630, one per product and language)
EULA.txt, EULA_SCADA.txt, THIRD-PARTY-NOTICES*.txt   the legal texts of the installations, readable before buying
assets/css/site.css one stylesheet: design tokens, components, animations
assets/js/site.js   one script: language links, small-screen menu, lightbox, call-outs, function wall
assets/js/functions.js   generated — the 175 expression functions the application accepts
assets/js/trace.js       the recording on the home page: drawing, markers, zoom. No library
assets/js/recording.js   generated — the samples of that recording, all of them, as PVR wrote them
assets/recording/        that recording as a .drug file: the visitor opens it with the Free edition
assets/functions/        generated — the map of the functions
assets/fonts/            Barlow and Barlow Semi Condensed (SIL Open Font License): served by the site, nothing is asked to other addresses
assets/img/         generated — every screenshot and campaign image the site uses (scada-*: the server's pages)
tools/build_site.py      writes the pages from _src (below)
tools/build-assets.py    regenerates assets/img from the original screenshots
tools/make_recording.py  writes the recording of the home page from the rows PVR recorded
```

No framework and no dependency: the pages are plain HTML5, written by one Python script that needs no package. No page
asks anything to another address: fonts, scripts and pictures are here (only the map of the functions carries a library, Three.js,
inside its own file). There are no cookies and no statistics; the language chosen is kept in the browser.

## One source, one page per language

**Edit the files in `_src`, never the pages:** every page at the root and in `it/` is written again at each build.

```bash
python tools/build_site.py            # writes the pages
python tools/build_site.py --check    # writes nothing; fails when a page is not the one its source gives
```

In a source, Italian and English sit side by side, marked `data-it` and `data-en`; anything unmarked is for both.
A text inside an attribute is English, with its Italian one beside it: `alt="..." data-alt-it="..."` (the same for
`aria-label`, `placeholder`, `title`). The title and the description of the page, per language, are on `<body>`
(`data-title-en`, `data-title-it`, `data-desc-en`, `data-desc-it`). Adding copy means adding both variants: the build
stops when the two languages of a source do not have the same number of marked elements, or when a picture has a
description and no Italian one.

From each source the build writes two pages with one language each — English at the address of always, Italian under
`it/` — because a search engine reads one language per address. It also writes what belongs to the head of a page and
must agree between the two: title, description, the page's own address (`canonical`), the links between the two
languages (`hreflang`), the preview shown when the page is shared, the icons, the name of the site and the path of the
page for the search engines; then `sitemap.xml`, `llms.txt` and `404.html`. A source that carries one of those in its
head stops the build.

The `IT / EN` links at the top lead to the same page in the other language and keep the place in the page; the choice
is remembered. An English page leads an Italian browser to its Italian page only while no choice was made.

A new page: add its source to `_src`, with an empty `<header class="top"></header>` and `<footer></footer>`, one line to
`PAGES` in `tools/build_site.py`, and its link to `_src/_header.html` and `_src/_footer.html`. The build puts the shared
menu and foot in every page, also where a source still has its own (`whats-new.html`, written by the release tools). The
version beside the logo is in `_src/_header.html`.

**The links to the two setups stay in the home page, in both languages, written in the HTML with their full address.** PVR
reads `/` without running its scripts and looks for `.../PVR_Setup_vX.Y.Z.exe` and
`.../PVR_Setup_vX.Y.Z_Windows7.exe` to know whether there is a new version. The names of the files never change form.

A release changes `softwareVersion`, the version and the two links in `_src/index.html`, the version in `_src/_header.html`,
and version, file names, sizes and links in `_src/download.html`; `_src/setups.json`, written by the release tools from the setup
files themselves, holds their size and SHA-256, and the build makes `pvr-version.json` of it. The build stops when a version, a link to a setup or the
size of a setup was left behind in one of the sources, or when a link to a setup is missing in the home page.

The release tools change **every** version number they find in the sources, except in `whats-new.html`: a sentence that is
true "from 3.3.0 on" is written without the number.

E-mail links are written `mailto:support@...` or `mailto:info@...`, with `#problem` or `#quote` for a particular message: the build adds the
subject and the message begun, in the language of the page (`MAIL` in `tools/build_site.py`).

The home page used to hold everything. `MOVED` in `tools/build_site.py` says where each of its places went: old links such
as `/#download` or `/#fastcapture`, from the program, the portal or a search engine, still arrive. Do not remove entries.

## The recording on the home page

It is a real one: PVR recorded a simulated line at 1 ms (harness scenario `STOP` of the product), and the page draws every sample of
the file. `python tools/make_recording.py STOP_data.json recording.drug` writes the samples, copies the `.drug` and measures the
numbers the page tells (delays, instants, pressures); **the build stops when a text of the home page says a number that is not the one
measured**. The picture for browsers without scripts (`assets/img/rec-stop-*`) is a photograph of the same chart.

## The map of the functions

`functions.html`, `it/functions.html` and `assets/functions/` are made by the product's own tools, from the description of every
function: `python _tools/funzioni/fai_pagina.py --sito --versione X.Y.Z` in the folder of the product, then `_tools/funzioni/sito`
is copied over this one. `X.Y.Z` is the version customers can download: what is newer is left out. The build checks that the version is
the one of the site and that the home page says the same numbers.

## Images

`tools/build-assets.py` crops and converts the original screenshots (they live outside this
repository) into `assets/img`. The server's screenshots (`scada-*`) are taken of the shipped build
serving the test bench's simulated CPU, with Edge headless, and the same two rules apply. Two rules are part of the script and must stay:

1. **The LOG panel of the Live window is never published.** It is cropped out of every shot.
2. **Nothing is retouched.** Values, names and timings in the screenshots are the ones the
   application really showed; the only operations are a rectangular crop and a resize.

```bash
python tools/build-assets.py      # needs Pillow
```

The `art-*` files are a different thing: art-directed campaign illustrations, used only for the
full-bleed bands and the social preview. They are not product proof — the real screenshots are —
and nothing in them should be read as an application output.

`assets/js/functions.js` is generated from the application's own function registry, so the list
the site shows is the list the expression editor accepts.

## Claims

Every figure on the site is either measured or explicitly framed as an illustration. The
sampling numbers in the speed section come from the application's test bench (100 channels at
1 ms against simulated controllers, with the interface deliberately under load) and are labelled
as such; the site never promises a rate for a real plant, because that depends on the CPU.

© 2026 Leonardo Dogariu. Siemens, SIMATIC, S7 and TIA Portal are trademarks of Siemens AG;
this product is not affiliated with Siemens AG.
