# RepoRadio

Jessica and Jack explore ten software projects in ten conversations, each under a minute. Listen while the transcript tracks the voices and the code panel follows the explanation.

**[Listen to RepoRadio](https://fmxy.github.io/RepoRadio/)**

[![RepoRadio home feed in light mode with the featured ElevenLabs SDK episode, ten episode covers and the audio player](docs/home-feed.jpg)](https://fmxy.github.io/RepoRadio/)

## Run locally

Open **index.html** directly in a modern browser. All audio, artwork and fonts are included. No account, API key, install or backend is needed. To make a single self-contained HTML file, run `python3 tools/bundle.py ../RepoRadio.html` from the repository root. When serving the separate files over HTTP, use a host that supports byte ranges for MP3 seeking.

## Listening

- Hovering highlights covers silently by default. Click Play to listen.
- Turn on **Play on hover** to listen while your pointer stays on a card. After a short delay, the episode plays until it ends or you move away. Your previous track then resumes. Click the cover’s play button to keep listening from the same spot.
- Open a cover or click the transcript icon to see the walkthrough. Click a line to jump to the corresponding audio. The code examples are illustrative, with links to sources.
- Search with `/`, switch layouts and bookmark episodes. Bookmarks and preferences stay in your browser when storage is available.

## Episodes

1. **Inside the ElevenLabs SDK** — a hands-free recipe timer with [client tools](https://elevenlabs.io/docs/eleven-agents/customization/tools/client-tools).
2. **Why developers love Supabase** — a shared restaurant map and [row level security](https://supabase.com/docs/guides/database/postgres/row-level-security).
3. **One button with React** — building a [reusable play button](https://react.dev/learn) for multiple tracks.
4. **Friday updates with n8n** — turning [GitHub issues into a weekly draft](https://docs.n8n.io/data/data-structure/).
5. **Building RepoRadio** — how the script, MP3 and playback clock fit together.
6. **First gig with freeCodeCamp** — [learning HTML](https://www.freecodecamp.org/learn/) by building a band’s homepage.
7. **One edit, eight VS Code cursors** — updating button labels with [multiple selections](https://code.visualstudio.com/docs/editing/codebasics#_multiple-selections-multicursor).
8. **Take Three.js for a spin** — [rendering a rotating cube](https://threejs.org/manual/en/creating-a-scene.html) in the browser.
9. **A trailer with Cinetic** — briefing a [coding agent](https://github.com/Leonxlnx/cinetic) on a 15-second launch video.
10. **Meeting notes with Anarlog** — finding a forgotten launch date in a [meeting transcript](https://github.com/fastrepl/anarlog).

## Production

Original scripts performed by the Jessica and Jack John voices using Eleven v4 Dialogue on [elevenlabs.io](https://elevenlabs.io). Each conversation has nine alternating turns. Transcript cues were aligned to the downloaded audio locally. The MP3s are bundled with the site, so playback consumes no generation credits. There is no live generation or tracking.

Each entry in `episodes.js` contains a file path, cover, transcript cues in seconds, a code example and a mapping from cue indexes to highlighted lines. All indexes start at zero. The front end is vanilla JavaScript and CSS.

Independent prototype. The free-plan ElevenLabs recordings are for noncommercial use. Keep the elevenlabs.io title attribution and review [publishing terms](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform) before distribution. The project marks identify their respective projects. The hero image was generated with OpenAI. Inter and Lucide licenses are in `art/`.
