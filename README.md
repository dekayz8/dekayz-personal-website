# dekayz* / diaoS CLub

A three-page portfolio for rapper and visual artist dekayz* and the underground label diaoS CLub. Visitors can browse seven releases and seven additional singles, explore the artwork and follow links to listen on SoundCloud or NetEase Music.

## Getting Started

Open `index.html` in a modern browser. Keep all three HTML files, `site.js`, `style.css` and `assets/` together. No installation or build step is required. Music links require internet access.

For inline video playback, serve the Website folder over HTTP or HTTPS. With Python 3, run `python3 -m http.server 8000 --bind 127.0.0.1` inside Website and open http://127.0.0.1:8000/. On Mac, double-click Preview.command instead to start a local server and open the browser. Keep Terminal open during playback. Opening index.html directly may cause YouTube Error 153.

The pages load jQuery 3.7.1 from code.jquery.com for events and slide and fade effects. Native controls work offline. Reduced motion skips the animated effects.

### Full feature list

- Click a multi-track title to slide its tracklist open or closed. One-track releases stay visible.
- Produced by me opens the lists and highlights 31 production credits. Turning it off restores the previous layout.
- Filter artwork using ALL, COVERS, DIGITAL ART, PHOTOGRAPHY, PACKAGING or FILM. The viewer cycles through the selected images.
- Click the home roster logo to jump to one of two diaoS CLub projects or seven label singles at random.
- Header names scramble in sequence automatically unless reduced motion is enabled.
- The graffiti tag tilts on hover or keyboard focus.

- Artwork displays 17 square thumbnails in four columns on desktop and two on smaller screens. Jonas opens on YouTube.

- Home introduces the artist, MC MARBEE alias and label roster, with a link to NUMB and his alias MC ENGINE.
- Home features F1LL MY R00M Remix beside a short bio covering rap, beat production, photography, film and design. The responsive 16:9 YouTube iframe supports inline playback and fullscreen. The caption links directly to YouTube.
- Music pairs compact, right-aligned covers and larger type with 14 releases in a shared layout. All 51 timed entries include album and single appearances. Production credits appear on 31 entries, with 11–12px regular text beneath the artist names on singles. On 后摩登, dekayz* produced all eight tracks and performs on tracks 04–08.
- SoundCloud links open individual projects. 空悲切 links directly to its NetEase song page. 疼痛冬天, 天使与天使, one eighty one and 后摩登 link directly to their NetEase albums. Other NetEase links currently open artist profiles.
- The artwork gallery supports direct cover links, keyboard navigation and Escape to close.
- Merch has a dedicated home-page anchor and a coming-soon message.
- Responsive CSS Grid and Flexbox layouts support smaller screens at 850px and below.

## Project structure

| File | Purpose |
| --- | --- |
| index.html | Artist profile, roster, featured video and merch |
| music.html | Release listings and listening links |
| art.html | Gallery and native dialog |
| style.css | Shared typography, colors, layout and responsive rules |
| site.js | Header, discography, gallery and keyboard controls |
| assets/ | Local copies of the logo and covers |
| PROMPT_LOG.md | Project requests and outcomes |
| FEATURES.md | Completed components |

## Content and maintenance

The artist supplied the smiley logo, five original covers and NetEase screenshots. The label’s [SoundCloud](https://soundcloud.com/diaosclub) supplied three covers and tracklists. The original one eighty one cover is stored in assets/181.jpg. The homepage roster uses assets/diaos-club.png at up to 210px wide. The favicons use assets/logo.png.

Add releases as articles in music.html. Add artwork as linked images inside the gallery in art.html. The viewer reads the links directly.

## Publishing

Extract dekayz-site.zip and upload its contents to the public directory of a static host. Keep index.html at the top level. Check all pages, gallery controls and streaming links on a phone and desktop before submitting the live URL. Keep the process documents and original source files separate from the public directory.

## Workspace folders

Open Website/index.html from the final folder. Originals contains the source logo and covers. The site uses its own assets folder.

The shared header right-aligns assets/tag.png, a transparent blue adaptation of the artist’s handwritten tag.

The Digipak thumbnail opens an uncropped spread. Select the enlarged image to see the original resolution.

Select the diaoS CLub heading on Home or Music to visit the label’s SoundCloud profile.

The roster links dekayz* to the NetEase artist profile and lists MC MARBEE as an alias. All covers except one eighty one were designed by dekayz*. 天使与天使 and LONES share one gallery entry.

Four tracks feature NUMB. Home and Music credit F1LL MY R00M Remix to NUMB feat. dekayz*.

The single *jack ma* credits DJ MIXIA, MC MARBEE and mj, with production by dekayz*.

Music shows the SoundCloud release dates and total runtimes for 只穿黑袜tape and 小悲咒 Mixtape.

Home and each release use a compact STREAM ON row for the available platforms.

LONES and Sheme Wanyier both credit MC MARBEE as sole artist.

All three headers display dekayz*, MC MARBEE and daiz between the navigation and signature, moving below them on smaller screens.

只穿黑袜tape credits MC MARBEE × MC ENGINE. 小悲咒 Mixtape credits MC MARBEE × MC ENGINE × DJ MIXIA.
