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
  },
  {
    "name": "freeCodeCamp",
    "title": "First gig with<br>freeCodeCamp",
    "repo": "freeCodeCamp/freeCodeCamp",
    "length": 56.189,
    "hue": 58,
    "lit": "#fc46b442",
    "cover": "art/5.jpg",
    "file": "audio/5.mp3",
    "source": "https://www.freecodecamp.org/learn/",
    "label": "Band homepage · HTML",
    "code": "<!doctype html>\n<html lang=\"en\">\n  <title>The Blank Files</title>\n  <h1>The Blank Files</h1>\n  <img src=\"gig.jpg\"\n       alt=\"Our trio on stage\">\n  <h2>On tour</h2>\n  <p>May 8 · Berlin</p>\n  <a href=\"/tickets\">Tickets</a>\n</html>",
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
        2
      ],
      [
        4,
        3
      ],
      [
        5,
        5
      ],
      [
        6,
        7
      ],
      [
        7,
        6
      ],
      [
        8,
        8
      ]
    ],
    "cues": [
      [
        0,
        "Jessica",
        "Jack, I have a confession. I finished a six-hour coding tutorial, opened a blank file, and immediately went back to the tutorial."
      ],
      [
        9.21,
        "Jack",
        "Oh, I know that feeling. You can follow every step, right up until nobody tells you the next one."
      ],
      [
        15.16,
        "Jessica",
        "Exactly! So where would you send somebody who wants to build their first website?"
      ],
      [
        19.99,
        "Jack",
        "freeCodeCamp. It’s a free, open-source place to learn programming. You write code in the browser, run the tests, and get feedback as you go."
      ],
      [
        28.26,
        "Jessica",
        "Okay, so say I’m making a page for my band. I’ve got a photo, a tour date, and a link for tickets."
      ],
      [
        34.84,
        "Jack",
        "Perfect. Now give the photo a description. Run the tests. See what you missed. Then close the lesson and make a second page from memory."
      ],
      [
        43.47,
        "Jessica",
        "For the second show?"
      ],
      [
        44.63,
        "Jack",
        "Look at you, booking a tour already."
      ],
      [
        47.17,
        "Jessica",
        "One thing at a time. Try the first HTML lessons at freeCodeCamp, then build something you’d actually send to a friend."
      ]
    ]
  },
  {
    "name": "VS Code",
    "title": "One edit, eight<br>VS Code cursors",
    "repo": "microsoft/vscode",
    "length": 52.689,
    "hue": 318,
    "lit": "#248dff44",
    "cover": "art/6.jpg",
    "file": "audio/6.mp3",
    "source": "https://code.visualstudio.com/docs/editing/codebasics#_multiple-selections-multicursor",
    "label": "Multiple cursors · HTML",
    "code": "<!-- Try this in VS Code -->\n<button>Buy</button>\n<button>Buy</button>\n<button>Buy</button>\n<p>Buy the album on vinyl.</p>\n\n<!-- Select the first Buy. -->\n<!-- Cmd+D or Ctrl+D twice -->\n<!-- Type Listen. -->",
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
        2
      ],
      [
        3,
        3
      ],
      [
        4,
        1
      ],
      [
        5,
        7
      ],
      [
        6,
        4
      ],
      [
        7,
        3
      ],
      [
        8,
        8
      ]
    ],
    "cues": [
      [
        0,
        "Jessica",
        "Why did you just send me a video of yourself typing the word banana?"
      ],
      [
        3.99,
        "Jack",
        "Look closer. I typed it once, and it appeared in eight different places."
      ],
      [
        8.46,
        "Jessica",
        "You have my attention."
      ],
      [
        10.29,
        "Jack",
        "It’s a trick in VS Code, Microsoft’s code editor. You can put a cursor in more than one place and edit all those spots at the same time."
      ],
      [
        18.14,
        "Jessica",
        "Wait. I spent yesterday changing the word “Buy” to “Listen” on twenty little buttons. You’re telling me I could’ve done that in one go?"
      ],
      [
        26.25,
        "Jack",
        "Yep. Select “Buy.” Hold Command on a Mac, or Control on Windows, and tap D to grab the next match. Keep going, then type “Listen.”"
      ],
      [
        35.89,
        "Jessica",
        "What if there’s a “Buy” in the middle of a sentence that I actually want to keep?"
      ],
      [
        39.65,
        "Jack",
        "That’s why I pick the matches one by one. You get to see exactly what you’re about to change."
      ],
      [
        44.45,
        "Jessica",
        "Okay. Open a scratch file in VS Code, try it on three lines, and please, Jack, fix the banana buttons before we ship."
      ]
    ]
  },
  {
    "name": "Three.js",
    "title": "Take Three.js<br>for a spin",
    "repo": "mrdoob/three.js",
    "length": 49.789,
    "hue": 154,
    "lit": "#fcbc2944",
    "cover": "art/7.jpg",
    "file": "audio/7.mp3",
    "source": "https://threejs.org/manual/en/creating-a-scene.html",
    "label": "Spinning cube · JavaScript",
    "code": "const scene = new THREE.Scene();\nconst camera = new THREE.PerspectiveCamera();\ncamera.position.z = 3;\nconst view = new THREE.WebGLRenderer();\nview.setSize(300, 300);\ndocument.body.append(view.domElement);\nconst cube = new THREE.Mesh(\n  new THREE.BoxGeometry(),\n  new THREE.MeshNormalMaterial()\n);\nscene.add(cube);\nview.setAnimationLoop(() => {\n  cube.rotation.y += 0.01;\n  view.render(scene, camera);\n});",
    "lines": [
      [
        0,
        12
      ],
      [
        1,
        6
      ],
      [
        2,
        5
      ],
      [
        3,
        3
      ],
      [
        4,
        1
      ],
      [
        5,
        0
      ],
      [
        6,
        12
      ],
      [
        7,
        10
      ],
      [
        8,
        13
      ]
    ],
    "cues": [
      [
        0,
        "Jessica",
        "I’ve been on this furniture website for ten minutes, just spinning a chair around."
      ],
      [
        4.98,
        "Jack",
        "Are you thinking about buying it?"
      ],
      [
        6.47,
        "Jessica",
        "No, I want to know how they got a whole chair into my browser."
      ],
      [
        10.39,
        "Jack",
        "Oh, you’d love Three.js. It’s a JavaScript library for putting interactive 3D graphics on the web. Think of it like a tiny film studio."
      ],
      [
        19.29,
        "Jessica",
        "Okay. I’m the director. What do I need?"
      ],
      [
        22.0,
        "Jack",
        "A scene for the furniture, a camera to frame the shot, and a renderer to draw what the camera sees. Start with a cube. Give it a little turn every frame."
      ],
      [
        31.09,
        "Jessica",
        "And if I want to spin it myself, I could use how far I drag the mouse to decide how much it turns?"
      ],
      [
        36.59,
        "Jack",
        "Exactly. Now swap the cube for a chair, and there goes your afternoon."
      ],
      [
        41.31,
        "Jessica",
        "Check out the examples on the Three.js site. Fair warning, I went in for one chair and came out wanting to build a solar system."
      ]
    ]
  },
  {
    "name": "Cinetic",
    "title": "A trailer<br>with Cinetic",
    "repo": "Leonxlnx/cinetic",
    "length": 52.349,
    "hue": 19,
    "lit": "#9b4eff44",
    "cover": "art/8.jpg",
    "file": "audio/8.mp3",
    "source": "https://github.com/Leonxlnx/cinetic#readme",
    "label": "Trailer brief · Markdown",
    "code": "# RepoRadio · 15 seconds\nOpen on 100 browser tabs.\nClose them in time with the beat.\nLeave a single play button.\n\n## Assets\nUse cover.jpg and beat.wav.\n\n## Review\nPreview one frame, then play it.\nScale the button up by 20%.\nKeep the animation editable.",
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
        2
      ],
      [
        3,
        11
      ],
      [
        4,
        6
      ],
      [
        5,
        9
      ],
      [
        6,
        10
      ],
      [
        7,
        10
      ],
      [
        8,
        11
      ]
    ],
    "cues": [
      [
        0,
        "Jessica",
        "Jack, imagine we’ve got fifteen seconds to make a trailer for RepoRadio. What’s the first thing on screen?"
      ],
      [
        6.76,
        "Jack",
        "A hundred browser tabs. They start closing on the beat, until there’s just one little play button."
      ],
      [
        12.05,
        "Jessica",
        "Oh, I can see it! Now how do we make that without spending all weekend learning video editing?"
      ],
      [
        18.03,
        "Jack",
        "There’s a project called Cinetic. It gives an AI coding agent a set of motion design skills, so it can turn a brief into a video you can edit with code."
      ],
      [
        26.41,
        "Jessica",
        "So I’d give it our cover art, the idea with the tabs, and a piece of music?"
      ],
      [
        31.45,
        "Jack",
        "Yeah. Start with one shot. Have it render a frame, check the colors, then see how the movement feels with sound."
      ],
      [
        38.19,
        "Jessica",
        "And if somebody wants the button bigger five minutes before launch?"
      ],
      [
        41.88,
        "Jack",
        "Somebody. You mean you."
      ],
      [
        44.21,
        "Jessica",
        "Absolutely. Check out the Cinetic demo on GitHub. Watch it with sound, then open the code and change one thing."
      ]
    ]
  },
  {
    "name": "Anarlog",
    "title": "Meeting notes<br>with Anarlog",
    "repo": "fastrepl/anarlog",
    "length": 51.069,
    "hue": 279,
    "lit": "#27e5da44",
    "cover": "art/9.jpg",
    "file": "audio/9.mp3",
    "source": "https://github.com/fastrepl/anarlog#readme",
    "label": "Find a decision · JavaScript",
    "code": "// An example meeting transcript\nconst notes = [\n  \"Great idea. Ask Jack.\",\n  \"Jess has the details.\",\n  \"Launch date is Monday.\"\n];\n\nfunction findNote(phrase) {\n  return notes.find(line =>\n    line.toLowerCase().includes(phrase)\n  );\n}\n\nfindNote(\"launch date\");\n// \"Launch date is Monday.\"",
    "lines": [
      [
        0,
        2
      ],
      [
        1,
        3
      ],
      [
        2,
        0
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
        5,
        13
      ],
      [
        6,
        0
      ],
      [
        7,
        14
      ],
      [
        8,
        2
      ]
    ],
    "cues": [
      [
        0,
        "Jessica",
        "I found a note from our last meeting. It says, “Great idea. Ask Jack.”"
      ],
      [
        5.34,
        "Jack",
        "That’s a shame, because my note says, “Jess has the details.”"
      ],
      [
        9.58,
        "Jessica",
        "We need a better system. Have you tried Anarlog? It’s an open-source AI notepad for meetings that can turn the audio on your computer into a transcript."
      ],
      [
        19.54,
        "Jack",
        "Is that one of those things where a little robot shows up as an extra guest on the call?"
      ],
      [
        24.06,
        "Jessica",
        "No extra guest. And if you set it up with a local model, you can transcribe on your own machine. Your notes live in a local database, too."
      ],
      [
        32.2,
        "Jack",
        "So I could actually find the bit where we agreed on a launch date?"
      ],
      [
        35.6,
        "Jessica",
        "Yep. Just make sure everyone’s okay with recording first. I’d try it on a short practice call with a friend."
      ],
      [
        41.89,
        "Jack",
        "Good plan. Oh, hang on, I found the date. It’s yesterday."
      ],
      [
        46.04,
        "Jessica",
        "Fantastic. Check out Anarlog on GitHub. We’re gonna need another meeting."
      ]
    ]
  }
];
