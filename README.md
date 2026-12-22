# RepoRadio

Five short audio walkthroughs of software projects. Listen while the transcript tracks the voices and the code panel follows the explanation.

Open **index.html** directly in a modern browser. All audio, artwork and fonts are included. No account, API key, install or backend is needed. To make a single self-contained HTML file, run `python3 tools/bundle.py ../RepoRadio.html` from the repository root. When serving the separate files over HTTP, use a host that supports byte ranges for MP3 seeking.

## Listening

- Hovering highlights covers silently by default. Click Play to listen.
- Turn on **Play on hover** to listen while your pointer stays on a card. After a short delay, the episode plays until it ends or you move away. Your previous track then resumes. Click the cover’s play button to keep listening from the same spot.
- Open a cover or click the transcript icon to see the walkthrough. Click a line to jump to the corresponding audio. The code examples are illustrative, with links to sources.
- Search with `/`, switch layouts and bookmark episodes. Bookmarks and preferences stay in your browser when storage is available.

## Episodes

1. **Inside the ElevenLabs SDK** — connecting a spoken request to a browser function via [client tools](https://elevenlabs.io/docs/eleven-agents/customization/tools/client-tools).
2. **Why developers love Supabase** — a private playlist and [row level security](https://supabase.com/docs/guides/database/postgres/row-level-security).
3. **How React actually works** — an applause counter and [queued state updates](https://react.dev/learn/queueing-a-series-of-state-updates).
4. **Inside the n8n workflow** — how [items move between nodes](https://docs.n8n.io/data/data-structure/).
5. **Building RepoRadio** — how the script, MP3 and playback clock fit together.

## Production

Original scripts voiced by Bella and George with [elevenlabs.io](https://elevenlabs.io) through the ElevenLabs MCP connector. The first four episodes pair their recordings. The fifth uses excerpts from the first and new local narration by Heart via [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M). The player only plays finished files. There is no live generation or tracking.

Each entry in `episodes.js` contains a file path, cover, transcript cues in seconds, a code example and a mapping from cue indexes to highlighted lines. All indexes start at zero. The front end is vanilla JavaScript and CSS.

Independent private prototype. The free-plan ElevenLabs recordings are for noncommercial use. Keep the elevenlabs.io title attribution and review [publishing terms](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform) before distribution. The project marks identify their respective projects. The hero image was generated with OpenAI. Inter and Lucide licenses are in `art/`.
