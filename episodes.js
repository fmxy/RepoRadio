const episodes = [
  {
    "name": "ElevenLabs SDK",
    "title": "Inside the<br>ElevenLabs SDK",
    "repo": "elevenlabs/packages",
    "length": 52.76,
    "hue": 0,
    "lit": "#8950ff44",
    "source": "https://elevenlabs.io/docs/eleven-agents/customization/tools/client-tools",
    "label": "Client tools · JavaScript",
    "code": "const clientTools = {\n  showLyrics() {\n    const song = currentTrack();\n    if (!song.lyrics)\n      return \"Instrumental\";\n    showPanel(song.lyrics);\n    return \"Lyrics open\";\n  }\n};",
    "lines": [
      [
        0,
        5
      ],
      [
        3,
        0
      ],
      [
        4,
        1
      ],
      [
        7,
        0
      ],
      [
        8,
        1
      ],
      [
        9,
        2
      ],
      [
        10,
        4
      ],
      [
        11,
        6
      ]
    ],
    "cues": [
      [
        0,
        "Bella",
        "You're halfway through a song, and you say, show me the lyrics."
      ],
      [
        3.76,
        "Bella",
        "A moment later, the words slide onto your screen."
      ],
      [
        7.36,
        "Bella",
        "How did a voice on a server open a panel in your browser?"
      ],
      [
        11.2,
        "Bella",
        "Here's the trick in the ElevenLabs JavaScript SDK."
      ],
      [
        15.04,
        "Bella",
        "The developer gives the agent a tool called show lyrics, and describes when to use it."
      ],
      [
        20.72,
        "Bella",
        "But where does the actual code live?"
      ],
      [
        23.4,
        "George",
        "Right there in the music player."
      ],
      [
        25.72,
        "George",
        "When the app starts a conversation, it registers a JavaScript function with the same name as the tool."
      ],
      [
        32.04,
        "George",
        "When the agent calls it, the SDK routes the request to that function."
      ],
      [
        36.76,
        "George",
        "The function can read the current track, open the panel, and even tell the agent that this song is instrumental."
      ],
      [
        43.72,
        "George",
        "Now the agent has a reason to say, sorry, no lyrics for this one."
      ],
      [
        48.2,
        "George",
        "That tiny return value makes the conversation aware of what's on your screen."
      ]
    ],
    "file": "audio/0.mp3",
    "cover": "art/0.jpg"
  },
  {
    "name": "Supabase",
    "title": "Why developers<br>love Supabase",
    "repo": "supabase/supabase",
    "length": 52.12,
    "hue": 242,
    "lit": "#05cc923b",
    "source": "https://supabase.com/docs/guides/database/postgres/row-level-security",
    "label": "Row level security · SQL",
    "code": "alter table public.playlists\n  enable row level security;\n\ncreate policy \"Read my playlists\"\n  on public.playlists\n  for select to authenticated\n  using (auth.uid() = owner_id);",
    "lines": [
      [
        0,
        4
      ],
      [
        5,
        0
      ],
      [
        6,
        1
      ],
      [
        7,
        3
      ],
      [
        8,
        6
      ],
      [
        9,
        5
      ],
      [
        10,
        6
      ]
    ],
    "cues": [
      [
        0,
        "Bella",
        "Imagine building a private playlist app."
      ],
      [
        2.72,
        "Bella",
        "You sign in, fetch the playlists, and get back exactly the ones you own."
      ],
      [
        7.84,
        "Bella",
        "Here's the part I love about Supabase."
      ],
      [
        10.48,
        "Bella",
        "You can leave the user filter out of that query and still get the right results."
      ],
      [
        15.32,
        "Bella",
        "So where did we put the rule that keeps my embarrassing road trip playlist out of your library?"
      ],
      [
        20.6,
        "George",
        "Inside Postgres."
      ],
      [
        22.6,
        "George",
        "First we enable row level security on the playlists table."
      ],
      [
        26.84,
        "George",
        "Then we give signed in listeners a read policy."
      ],
      [
        30.2,
        "George",
        "For each row, compare the owner's ID with the identity from the listener's session."
      ],
      [
        35.64,
        "George",
        "With just that policy, a regular authenticated request sees the rows that match."
      ],
      [
        41.24,
        "George",
        "Even a brand new screen that forgets the filter has to follow the same rule."
      ],
      [
        46.04,
        "George",
        "Try it with two test accounts."
      ],
      [
        48.12,
        "George",
        "Run the exact same query in each, and watch the results change."
      ]
    ],
    "file": "audio/1.mp3",
    "cover": "art/1.jpg"
  },
  {
    "name": "React",
    "title": "How React<br>actually works",
    "repo": "facebook/react",
    "length": 53.16,
    "hue": 328,
    "lit": "#087bff4a",
    "source": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "label": "Updating state · JSX",
    "code": "// Same snapshot three times\nsetCount(count + 1);\nsetCount(count + 1);\nsetCount(count + 1);\n\n// Queue three updates\nsetCount(n => n + 1);\nsetCount(n => n + 1);\nsetCount(n => n + 1);",
    "lines": [
      [
        0,
        0
      ],
      [
        2,
        1
      ],
      [
        3,
        3
      ],
      [
        7,
        0
      ],
      [
        9,
        1
      ],
      [
        11,
        5
      ],
      [
        12,
        6
      ],
      [
        15,
        7
      ],
      [
        16,
        8
      ]
    ],
    "cues": [
      [
        0,
        "Bella",
        "I built a little applause button in React."
      ],
      [
        2.88,
        "Bella",
        "Every click should add three claps."
      ],
      [
        5.24,
        "Bella",
        "So I took the current count, added one, and called the setter."
      ],
      [
        9.12,
        "Bella",
        "Then I did that twice more."
      ],
      [
        11.04,
        "Bella",
        "I clicked once."
      ],
      [
        12.24,
        "Bella",
        "The counter went from zero to... one."
      ],
      [
        15.52,
        "Bella",
        "Did React just lose two of my updates?"
      ],
      [
        18.28,
        "George",
        "All three calls asked for the same thing."
      ],
      [
        21.48,
        "George",
        "Think of a render as a snapshot."
      ],
      [
        23.88,
        "George",
        "The handler from that render sees a count of zero every time it reads that variable."
      ],
      [
        29.32,
        "George",
        "So each call says, set the count to one."
      ],
      [
        32.68,
        "George",
        "Here's the fix."
      ],
      [
        33.96,
        "George",
        "Pass a function that takes the previous value and adds one."
      ],
      [
        37.88,
        "George",
        "React puts those functions in a queue."
      ],
      [
        40.6,
        "George",
        "The first gets zero and returns one."
      ],
      [
        43.48,
        "George",
        "The second gets one and returns two."
      ],
      [
        46.44,
        "George",
        "The last gets two and returns three."
      ],
      [
        49.56,
        "George",
        "Same three calls, but now each one builds on the last."
      ]
    ],
    "file": "audio/2.mp3",
    "cover": "art/2.jpg"
  },
  {
    "name": "n8n",
    "title": "Inside the<br>n8n workflow",
    "repo": "n8n-io/n8n",
    "length": 52.52,
    "hue": 88,
    "lit": "#f82d6244",
    "source": "https://docs.n8n.io/data/data-structure/",
    "label": "Data flow · Pseudocode",
    "code": "issues = GitHub.getIssues()\nmatches = Filter(issues,\n  item => item.json.title\n    .toLowerCase()\n    .includes(\"crash\")\n)\nlinks = Format(matches)\nSend(Aggregate(links))",
    "lines": [
      [
        0,
        0
      ],
      [
        3,
        1
      ],
      [
        6,
        0
      ],
      [
        8,
        2
      ],
      [
        9,
        1
      ],
      [
        10,
        4
      ],
      [
        12,
        6
      ],
      [
        13,
        7
      ]
    ],
    "cues": [
      [
        0,
        "Bella",
        "A release goes out on Friday."
      ],
      [
        2,
        "Bella",
        "On Monday, you open GitHub to find twenty new issues."
      ],
      [
        5.92,
        "Bella",
        "Three mention a crash, and you want those in the team's morning briefing."
      ],
      [
        10.08,
        "Bella",
        "I could write a loop to check every title."
      ],
      [
        12.64,
        "Bella",
        "But on the canvas in n8n, I just see a couple of boxes connected by a line."
      ],
      [
        18.08,
        "Bella",
        "Where's the loop?"
      ],
      [
        19.32,
        "George",
        "Look at what travels along that line."
      ],
      [
        21.8,
        "George",
        "It's a list of items."
      ],
      [
        23.72,
        "George",
        "In this example, each item holds one issue, with a title, a link, and a number."
      ],
      [
        29.88,
        "George",
        "The filter node checks a condition against each item."
      ],
      [
        33.56,
        "George",
        "Does the title contain the word crash?"
      ],
      [
        36.2,
        "George",
        "Twenty items go in, three come out."
      ],
      [
        39.24,
        "George",
        "The next node can format a link for each match."
      ],
      [
        42.6,
        "George",
        "If you want one morning briefing, put an aggregate node before the message step."
      ],
      [
        47.72,
        "George",
        "That's the key to reading a workflow."
      ],
      [
        50.36,
        "George",
        "Count the items between the boxes."
      ]
    ],
    "file": "audio/3.mp3",
    "cover": "art/3.jpg"
  },
  {
    "name": "RepoRadio",
    "title": "Building<br>RepoRadio",
    "repo": "fmxy/RepoRadio",
    "length": 57.83,
    "hue": 134,
    "lit": "#ff8b1944",
    "source": "https://github.com/fmxy/RepoRadio",
    "label": "Player logic · JavaScript",
    "code": "const audio = new Audio(file);\nconst cues = episode.cues;\n\nfunction seekTo(index) {\n  const [time] = cues[index];\n  audio.currentTime = time;\n  audio.play();\n}",
    "lines": [
      [
        0,
        0
      ],
      [
        3,
        1
      ],
      [
        5,
        3
      ],
      [
        6,
        5
      ],
      [
        7,
        6
      ]
    ],
    "cues": [
      [
        0,
        "Bella",
        "But where does the actual code live?"
      ],
      [
        2.84,
        "George",
        "Right there in the music player."
      ],
      [
        5.15,
        "Heart",
        "Recognize those voices? That's Bella and George from our first episode. We made that exchange with the ElevenLabs MCP connector."
      ],
      [
        14.2,
        "Heart",
        "Now let's take this player apart. Each recording starts out as a pair of separate tracks. We join them, and shift the second speaker's timestamps by the length of the first track, plus a short pause."
      ],
      [
        26.41,
        "Heart",
        "That gives us a list of cues. Each one tells the player when a sentence starts, who's speaking, and what they say."
      ],
      [
        33.14,
        "Heart",
        "Open the transcript and click a sentence. The player jumps to that second in the recording. The highlighted example follows the same clock."
      ],
      [
        41.67,
        "Heart",
        "Even the hover preview comes from the same file. Leave the cover, and your previous episode can pick up where it left off."
      ],
      [
        48.77,
        "Heart",
        "So, how many new voice requests did it take to play this whole episode? Zero. You could switch off your Wi-Fi and play it again from the local folder."
      ]
    ],
    "file": "audio/4.mp3",
    "cover": "art/4.jpg"
  }
];
