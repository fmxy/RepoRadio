const episodes = [
  {
    "name": "ElevenLabs SDK",
    "title": "Inside the<br>ElevenLabs SDK",
    "repo": "elevenlabs/packages",
    "length": 55.066,
    "hue": 0,
    "lit": "#8950ff44",
    "source": "https://elevenlabs.io/docs/eleven-agents/customization/tools/client-tools",
    "label": "Hands-free cooking · JavaScript",
    "code": "const clientTools = {\n  showStep({ number }) {\n    const step = findStep(number);\n    step.scrollIntoView();\n    highlight(step);\n  },\n  startTimer({ minutes }) {\n    countdown(minutes * 60);\n  }\n};",
    "lines": [
      [
        0,
        0
      ],
      [
        1,
        1
      ],
      [
        2,
        0
      ],
      [
        3,
        2
      ],
      [
        4,
        3
      ],
      [
        5,
        6
      ],
      [
        6,
        7
      ],
      [
        7,
        0
      ],
      [
        8,
        1
      ]
    ],
    "cues": [
      [
        0,
        "Jessica",
        "Okay, be honest. Have you ever yelled at a recipe on your phone because your hands were covered in dough?"
      ],
      [
        6.36,
        "Jack",
        "Yesterday. All I wanted to know was, is that two teaspoons or two tablespoons?"
      ],
      [
        12.85,
        "Jessica",
        "That’s my pitch for the ElevenLabs JavaScript SDK. It lets you put a voice agent right inside an app, so you can ask it out loud."
      ],
      [
        20.5,
        "Jack",
        "Sure, but if it just reads the whole recipe back to me, I’m throwing the phone in the sink."
      ],
      [
        25.6,
        "Jessica",
        "Wait, here’s the fun part. You can give the agent little tools. Say, “Show me step four,” and your app can actually scroll there and highlight it."
      ],
      [
        34.62,
        "Jack",
        "Oh! So I could say, “Start a twelve-minute timer,” and see the countdown on screen?"
      ],
      [
        39.5,
        "Jessica",
        "Exactly. You write the timer once, and the agent can call it. What would you build first?"
      ],
      [
        44.91,
        "Jack",
        "A button that orders pizza. Just in case."
      ],
      [
        47.59,
        "Jessica",
        "Fair. Check out the ElevenLabs SDK on GitHub. Start with one thing you wish you could do hands-free."
      ]
    ],
    "file": "audio/0.mp3",
    "cover": "art/0.jpg"
  },
  {
    "name": "Supabase",
    "title": "Why developers<br>love Supabase",
    "repo": "supabase/supabase",
    "length": 50.756,
    "hue": 242,
    "lit": "#05cc923b",
    "source": "https://supabase.com/docs/guides/database/postgres/row-level-security",
    "label": "Who can edit a pin? · SQL",
    "code": "alter table public.spots\n  enable row level security;\n\ncreate policy \"Edit your own pins\"\n  on public.spots\n  for update to authenticated\n  using (auth.uid() = owner_id)\n  with check (auth.uid() = owner_id);",
    "lines": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        1
      ],
      [
        4,
        4
      ],
      [
        5,
        6
      ],
      [
        6,
        3
      ],
      [
        7,
        5
      ],
      [
        8,
        7
      ]
    ],
    "cues": [
      [
        0,
        "Jessica",
        "I’ve got a Friday project for you. A map of the best cheap eats in town. You and your friends can drop pins and upload photos."
      ],
      [
        7.56,
        "Jack",
        "Nice. How long do I have to build the whole backend?"
      ],
      [
        10.68,
        "Jessica",
        "Well, I was hoping we could use it for dinner."
      ],
      [
        14.03,
        "Jack",
        "Okay, Supabase it is. It gives you a Postgres database, sign-in, and file storage, all in one place."
      ],
      [
        21.77,
        "Jessica",
        "So I make a table for the restaurants, put the photos in storage, and my friends can log in to add their picks?"
      ],
      [
        27.84,
        "Jack",
        "Yep. And here’s my favorite bit. You can write a rule right in the database that says only the person who added a spot can edit it."
      ],
      [
        35.57,
        "Jessica",
        "You’re still upset I changed your favorite taco place to a dentist’s office."
      ],
      [
        39.91,
        "Jack",
        "I walked three blocks with a group of people, Jess."
      ],
      [
        42.85,
        "Jessica",
        "I’m sorry! Check out the Supabase quickstart. Make a table, add your first pin, and maybe pick better friends."
      ]
    ],
    "file": "audio/1.mp3",
    "cover": "art/1.jpg"
  },
  {
    "name": "React",
    "title": "One button<br>with React",
    "repo": "facebook/react",
    "length": 52.689,
    "hue": 328,
    "lit": "#087bff4a",
    "source": "https://react.dev/learn",
    "label": "Reusable play button · JSX",
    "code": "function PlayButton({ track }) {\n  const active = useIsPlaying(track);\n  return (\n    <button onClick={() => toggle(track)}>\n      {active ? \"Pause\" : \"Play\"}\n    </button>\n  );\n}\n\n<PlayButton track=\"React\" />\n<PlayButton track=\"Supabase\" />",
    "lines": [
      [
        0,
        0
      ],
      [
        1,
        4
      ],
      [
        2,
        0
      ],
      [
        3,
        9
      ],
      [
        4,
        10
      ],
      [
        5,
        4
      ],
      [
        6,
        1
      ],
      [
        7,
        4
      ],
      [
        8,
        9
      ]
    ],
    "cues": [
      [
        0,
        "Jessica",
        "Jack, why are there six different play buttons in your design file?"
      ],
      [
        3.98,
        "Jack",
        "Well, there’s the big one, the little one, the one on the episode card, the one that turns into a pause button…"
      ],
      [
        10.83,
        "Jessica",
        "I’m gonna stop you there. This is exactly why people love React. It’s a JavaScript library for building interfaces out of reusable components."
      ],
      [
        20.34,
        "Jack",
        "So I make one play button, and then what, copy and paste it?"
      ],
      [
        24.68,
        "Jessica",
        "You just give it different instructions. This one plays the React episode. That one plays Supabase. Same button, different track."
      ],
      [
        32.5,
        "Jack",
        "And if I want to change the icon on every single one?"
      ],
      [
        35.48,
        "Jessica",
        "Change it once. And when you hit play, React can update all the places that show which episode’s playing."
      ],
      [
        41.45,
        "Jack",
        "Oh, that little bouncing waveform on the cover! I love that thing."
      ],
      [
        45.47,
        "Jessica",
        "Try the quick start on the React site. Build a button, give it a job, then use it twice. That’s when it clicks."
      ]
    ],
    "file": "audio/2.mp3",
    "cover": "art/2.jpg"
  },
  {
    "name": "n8n",
    "title": "Friday updates<br>with n8n",
    "repo": "n8n-io/n8n",
    "length": 50.129,
    "hue": 88,
    "lit": "#f82d6244",
    "source": "https://docs.n8n.io/data/data-structure/",
    "label": "Weekly briefing · Pseudocode",
    "code": "Schedule.friday(\"09:00\")\nissues = GitHub.closedThisWeek()\nlinks = issues.map(issue =>\n  issue.title + \" \" + issue.url\n)\ndraft = links.join(\"\\n\")\nReview(draft)\nSendAfterApproval(draft)",
    "lines": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        1
      ],
      [
        3,
        6
      ],
      [
        4,
        5
      ],
      [
        5,
        6
      ],
      [
        6,
        2
      ],
      [
        7,
        1
      ],
      [
        8,
        0
      ]
    ],
    "cues": [
      [
        0,
        "Jessica",
        "You know that Friday update I send out? The one with all the stuff we shipped that week?"
      ],
      [
        4.36,
        "Jack",
        "Yeah. It always lands at nine on the dot. Even when you’re on vacation."
      ],
      [
        8.76,
        "Jessica",
        "Exactly. That’s n8n. It’s a tool that lets you connect apps and automate a whole routine by linking steps together on a canvas."
      ],
      [
        17.65,
        "Jack",
        "Hang on, so who wrote that lovely little thank-you to me last Friday?"
      ],
      [
        21.79,
        "Jessica",
        "I did! I still write the fun bits. But every Friday it pulls the week’s closed issues from GitHub, grabs the links, and puts them in one draft."
      ],
      [
        30.6,
        "Jack",
        "And you can actually see what it pulled in before you send anything?"
      ],
      [
        33.74,
        "Jessica",
        "Yeah, click a step and look at the data. That’s how I spotted the same bug showing up twelve times."
      ],
      [
        39.83,
        "Jack",
        "Oh, that was twelve different bugs."
      ],
      [
        42.64,
        "Jessica",
        "Please don’t tell me that. Check out n8n. Start with one chore you’re tired of doing every week."
      ]
    ],
    "file": "audio/3.mp3",
    "cover": "art/3.jpg"
  },
  {
    "name": "RepoRadio",
    "title": "Building<br>RepoRadio",
    "repo": "fmxy/RepoRadio",
    "length": 51.722,
    "hue": 134,
    "lit": "#ff8b1944",
    "source": "https://github.com/fmxy/RepoRadio",
    "label": "One playback clock · JavaScript",
    "code": "const audio = new Audio(episode.file);\nconst cues = episode.cues;\n\nfunction jumpTo(index) {\n  audio.currentTime = cues[index][0];\n  audio.play();\n}\n\naudio.ontimeupdate = () =>\n  highlightAt(audio.currentTime);",
    "lines": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        1
      ],
      [
        3,
        4
      ],
      [
        4,
        9
      ],
      [
        5,
        5
      ],
      [
        6,
        8
      ],
      [
        7,
        0
      ],
      [
        8,
        5
      ]
    ],
    "cues": [
      [
        0,
        "Jessica",
        "Honest question. How many GitHub tabs do you have open right now?"
      ],
      [
        3.9,
        "Jack",
        "Do you mean in this window, or…"
      ],
      [
        6.38,
        "Jessica",
        "Right. Welcome to RepoRadio. We take one software project and give you the gist in about a minute, with two voices and a little code you can follow."
      ],
      [
        16.5,
        "Jack",
        "And you can actually jump into the conversation. Open the transcript, tap a line, and the audio goes straight there."
      ],
      [
        22.56,
        "Jessica",
        "Plus, the code lights up as we talk. Here’s the bit I love. Guess what happens at the exact moment you hit play?"
      ],
      [
        29.76,
        "Jack",
        "Two tiny hosts wake up inside your laptop?"
      ],
      [
        32.44,
        "Jessica",
        "Close. We recorded these conversations in ElevenLabs ahead of time. Your browser just plays the file. Even the transcript runs off that same clock."
      ],
      [
        41.32,
        "Jack",
        "So the hundredth listen costs exactly as many voice credits as the first?"
      ],
      [
        45.71,
        "Jessica",
        "Zero. Pick a cover, hit play, and if something grabs you, there’s a link straight to the repo."
      ]
    ],
    "file": "audio/4.mp3",
    "cover": "art/4.jpg"
  }
];
