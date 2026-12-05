import type { Messages } from "./es";

// Textos en inglés. El compilador exige las mismas claves que es.ts.
export const en: Messages = {
  "breath": {
    "sub": "Guided breathing from the “Yoga y Mindfulness mini in the Classroom” material.",
    "tabs": {
      "star": "Star",
      "square": "Square",
      "flower": "Flower",
      "balloon": "Balloon",
      "lion": "Lion",
      "rainbow": "Rainbow",
      "fingers": "Fingers",
      "wings": "Wings",
      "count": "Counting",
      "bell": "Bell",
      "mantra": "Mantra"
    },
    "mantras": [
      {
        "full": "Peace Begins With Me",
        "units": [
          "Peace",
          "Begins",
          "With",
          "Me"
        ]
      },
      {
        "full": "I Am Thankful",
        "units": [
          "I",
          "Am",
          "Thank",
          "ful"
        ]
      }
    ],
    "mantraTouch": "This is how each finger is touched: the tip of the thumb meets the tip of the finger (here, the index). A star marks the spot.",
    "mantraRep": "Repetition {n} of 10",
    "mantraDone": "Well done!",
    "mantraEnd": "You said the mantra 10 times. You can invent your own: a phrase of 4 beats, one for each finger.",
    "otherM": "Another mantra",
    "mantraOther": "In Spanish:",
    "docNotes": "Notes to review",
    "voiceHelp": "How does the voice work?",
    "bellWord": "Listen to the sound…",
    "bellAskNow": "When you stop hearing it, raise your hand.",
    "bellDone": "Silence",
    "bellAsk": "How long did you hear it? You can repeat it with eyes closed, one hand on your chest and one on your belly.",
    "countWord": "Count silently from 60 to 0",
    "countDone": "Time!",
    "countAsk": "Did you reach 0? Were you rushing, too slow, or did you get distracted?",
    "showT": "Show time",
    "hideT": "Hide time",
    "ready": "Ready",
    "inhale": "Breathe in",
    "hold": "Pause",
    "exhale": "Breathe out",
    "start": "Start",
    "stop": "Stop",
    "resume": "Resume",
    "reset": "Restart",
    "proj": "Projection mode",
    "exit": "Exit",
    "roar": "Roarrr!",
    "colors": [
      "red",
      "orange",
      "yellow",
      "green",
      "blue",
      "indigo",
      "violet"
    ],
    "fingerNames": [
      "thumb",
      "index",
      "middle",
      "ring",
      "little"
    ],
    "voiceOn": "Voice on",
    "voiceOff": "Voice off",
    "voiceTitle": "Voice",
    "voiceSel": "Voice",
    "voiceApp": "App voice (neural)",
    "voiceDev": "Device",
    "voiceRate": "Speed",
    "voiceCount": "Also say the seconds",
    "voiceNone": "No English voices on this device",
    "voiceNote": "This is the voice of your phone or computer, so it sounds different on each one.\nCan't hear anything? Check the device volume.",
    "voiceNoteApp": "App voice: it sounds the same on every device.\nSpeed changes how fast the voice talks.\nCan't hear anything? Turn the volume up and, on iPhone, turn off silent mode.",
    "secs": "Seconds for each phase",
    "labels": {
      "in": "Breathe in",
      "h1": "Pause",
      "out": "Breathe out",
      "h2": "Pause"
    },
    "desc": {
      "star": "Each breath traces one point of the star: up as you breathe in, down as you breathe out. “You are made of stars, shine on!”",
      "square": "Go up one side as you breathe in, move across the top in a pause, come down the other side as you breathe out, and return in a pause.",
      "flower": "Imagine a flower and its colour. Breathe in its scent through your nose and breathe out through your mouth, as if blowing it. A different flower each time.",
      "balloon": "You are a balloon: breathe in to inflate it and breathe out to let the air go. Put a hand on your belly to feel it move.",
      "lion": "Breathe in deeply, then breathe out through your mouth with your tongue out and roar like a lion. Roarrr!",
      "rainbow": "Each breath is one colour. Breathe in and let that light enter your heart; breathe out and share it with others. Seven breaths, seven colours.",
      "fingers": "With a finger of your other hand, trace your thumb: up as you breathe in, pause at the top, down as you breathe out. Then the next finger, until all five.",
      "wings": "Standing, imagine you are a bird. As you breathe in, raise your arms like wings until your palms meet; as you breathe out, lower them slowly.",
      "count": "Count silently from 60 down to 0, without seeing the clock. When the minute ends, see if you reached 0 and talk about how it went.",
      "bell": "Close your eyes and listen to the bell. When you stop hearing the sound, raise your hand.",
      "mantra": "Touch one finger with your thumb for each part of the mantra, starting with the little finger. Then breathe and repeat, up to 10 times."
    },
    "note": {
      "star": "The document gives no seconds for the star. The values here (4, 4 and a 2-second pause) are proposed.",
      "square": "The document gives 4 seconds to breathe in and out. The two pauses (4 seconds) are proposed.",
      "flower": "The document gives no seconds for the flower. The 4 and 4 are proposed. It asks for at least 3 repetitions.",
      "balloon": "The document gives 4 seconds to breathe in and out. It mentions a pause with no length; it starts at 0 here.",
      "lion": "The document gives no seconds for the lion. The 4 and 4 are proposed.",
      "rainbow": "The document gives 4 seconds to breathe in and out. It mentions a pause with no length; it starts at 0 here. One breath per colour, in rainbow order.",
      "fingers": "The document asks for one round per finger (5) but gives no seconds. The 4 up, 4 down and 2 pause are proposed. It connects with the “Trace your palm” craft.",
      "wings": "The document gives no seconds or number of repetitions. The 4 up, 2 pause with palms together and 4 down are proposed. It works as a transition; Warrior II can be added.",
      "count": "The document asks to count silently from 60 to 0 while the teacher times it, and compare with the stopwatch at the end. Here the clock is 60 seconds and the time is hidden by default (the “Show time” button is for the teacher). No bell sounds at the end.",
      "bell": "The document suggests a bell or singing bowl; here the bell is a sound synthesised in the page (not a real recording) and lasts about 16 seconds, a proposed time. You can replace it later with your own real bell. On iPhone, silent mode mutes the sound.",
      "mantra": "Your document gives two mantras in English: “Peace Begins With Me” and “I Am Thankful”.\nIt asks for one finger per syllable and 8-10 repetitions; here it is 10.\n“Peace Begins With Me” has 4 words and there are 4 fingers, so each finger marks a word.\nThe Spanish mantras (“La paz empieza conmigo”, “Doy gracias hoy”) are not in the document: they are proposed, as is the rhythm (1.2 s per part and 1.6 s rest)."
    },
    "counter": {
      "star": "Point {n} of 5",
      "flower": "Flower {n} (at least 3)",
      "square": "Breath {n}",
      "balloon": "Breath {n}",
      "lion": "Roar {n}",
      "rainbow": "Colour {n} of 7: {c}",
      "fingers": "Finger {n} of 5: {c}",
      "wings": "Flap {n}",
      "count": "",
      "bell": "",
      "mantra": ""
    },
    "idle": "Press “Start” when everyone is seated and ready.",
    "foot": "Voices: Amazon Polly (Lucía and Emma, neural) and the author’s own voice in some phrases. Illustrations: AI-generated in Canva and the author’s own drawings. No accounts, no ads and no data sent anywhere."
  },
  "days": {
    "days": [
      [
        "Mon",
        "Breathe"
      ],
      [
        "Tue",
        "Relax"
      ],
      [
        "Wed",
        "Create"
      ],
      [
        "Thu",
        "Move"
      ],
      [
        "Fri",
        "Play"
      ],
      [
        "Wk",
        "Plan"
      ]
    ],
    "planTitle": "My week",
    "planSub": "Choose what to do each day and tick off what you have done in class.",
    "planWeek": "Week of {a} to {b}",
    "planProg": "{d} of {n} done",
    "planSuggest": "Suggested plan",
    "planClear": "Clear week",
    "planAdd": "Add",
    "planPick": "Choose an activity…",
    "planEmpty": "Nothing planned.",
    "planOpen": "Open",
    "planRemove": "Remove",
    "planBoard": "Your week",
    "planLibTitle": "Choose activities",
    "planLibHint": "Tap an activity to add it to the week; tap it again to remove it.",
    "planTarget": "Add to",
    "planOwnDay": "Its own day",
    "planDone": "Done",
    "planToday": "Today",
    "heroHello": "Hello! Today we do",
    "heroNext": "Coming up",
    "heroStart": "Start",
    "heroAllDone": "You did everything today! Well done.",
    "heroNone": "Nothing planned today. Add an activity below.",
    "heroRest": "No class today. On Monday we do",
    "planEdit": "Change my week",
    "dayCard": "Day",
    "planNote": "The plan is saved only on this device and this page. Each week starts with everything unticked. The suggested plan is my proposal: one activity per day.",
    "tipsTitle": "Ideas for using the week",
    "tips": [
      "One activity a day, 5 to 10 minutes. If needed, or if you feel like it, you can make them longer: for example, with a conversation in circle time.",
      "Monday to Friday is just one way to combine them. You can bring them to the classroom according to what the children need or the curriculum, and you don't have to do them all or in order.",
      "Routine helps most: a few minutes every day, ideally at a similar time.",
      "No training in yoga or mindfulness is needed: let the voice guide you, or read the activity before you start.",
      "On Friday, the last round of «Yogui says» is quiet and optional, to close the week.",
    ],
    "play": "Listen",
    "pause": "Pause",
    "again": "Again",
    "prev": "Previous",
    "next": "Next",
    "voiceOn": "Voice on",
    "voiceOff": "Voice off",
    "tueTitle": "The Cloud",
    "tueSub": "A guided relaxation to lie down and let your worries go.",
    "tueTalk": "To talk about afterwards: what is your favourite place? What things did you let go with the cloud?",
    "tueNote": "Text from the document (Spanish and English versions). The cloud and the scene are a proposed drawing; so are the pauses between sentences (2 to 8 seconds).",
    "wedTitle": "Worry Friend",
    "wedSub": "A small pebble to whisper your worries to.",
    "wedMat": "Materials",
    "wedSteps": "How to make it",
    "mats": [
      "Small pebble",
      "Stickers",
      "Markers",
      "Relaxing music or nature sounds (optional)"
    ],
    "craft": [
      "Children decorate their pebble as they wish, with stickers and markers.",
      "Then they draw eyes on the pebble.",
      "Explain to the children that anytime they feel worried or scared, even angry, they can whisper their worries and problems to their Worry Friend.",
      "They can always carry their new friend in their pockets, or place it under their pillow at night: by whispering to it, it will take their worries away."
    ],
    "wedMusic": "You can play background relaxing music or nature sounds while they make their Worry Friends.",
    "wedDigital": "Your pocket friend",
    "wedPh": "Whisper here what worries you…",
    "wedBtn": "Whisper",
    "wedThanks": "Thank you for telling me. I will take it away.",
    "wedHint": "What you write is not saved: it disappears as soon as you whisper it.",
    "wedNote": "Text from the document. The digital friend is an idea for the app.",
    "thuTitle": "From seed to tree",
    "thuSub": "A sequence of poses that grows slowly, from seed to tree.",
    "thuNote": "Sequence from the document; the explanation of each step is my wording, to review. Each step lasts 22 seconds, a proposed time. The pose drawings are still missing.",
    "thuStep": "Step {n} of {m}",
    "friTitle": "Yogui says",
    "friSub": "An adaptation of “Simon says” with yoga poses.",
    "friNew": "New command!",
    "friTrap": "With a twist: sometimes without “Yogui says”",
    "friMode1": "Yogui commands",
    "friMode2": "Children command",
    "friSays": "Yogui says",
    "friNoSays": "No “Yogui says”: do not move!",
    "friKids": "Tap a pose and Yogui will say it out loud.",
    "friRound": "One last calm round",
    "friRoundNext": "Next",
    "friRoundEnd": "Finish",
    "friRoundExit": "Back to the game",
    "friRoundStep": "Step {n} of {m}",
    "friRoundText": [
      "One last round, no tricks. There is no “Yogui says” here: just listen and feel.",
      "Open your arms like a star.",
      "Now, slowly grow like a tree.",
      "And to finish, put one hand in your pocket, or imagine you have one. Imagine you have a little friend stone there, the one from Wednesday or one you imagine. You can take it with you and remember this pause whenever you like."
    ],
    "friStart": "Press “New command!”",
    "friNote": "From the document: mountain, star and tree, and then the children give the commands. The other poses and the “twist” option are my proposals (the document does not include them here)."
  },
  "trial": {
      "bannerTitle": "Trial version",
      "bannerText": "Includes {free} free activities, one per day. The full pack has {total} activities, with voice in Spanish and English.",
      "buy": "I want the full pack",
      "soon": "The full pack will be available soon.",
      "lockedBody": "“{name}” is part of the full pack.",
      "includes": "The full pack includes:",
      "perks": [
          "{total} activities from Monday to Friday",
          "Voice in Spanish and English",
          "No ads, no sign-up and no data collected",
          "Works offline"
      ],
      "lock": "Locked",
      "free": "Free"
  },
  "extra": {
      "stop": {
          "title": "Yoga freeze",
          "sub": "A statue game: we move around, and when “stop” is called we freeze in the yoga pose that was named.",
          "note": "Your document only has the title (“Yoga Freeze” / “Yoga Stop”). The steps follow your explanation (a pose is named and, when “stop” is said, everyone freezes); the wording is mine, and the children-lead step is copied from Yogui says. Please review.",
          "steps": [
              "Yoga freeze. It is a statue game: we move around, and when we hear “stop”, we freeze in the yoga pose that was named.",
              "Move around the room as you like: walk, dance or jump gently.",
              "The leader names a yoga pose. For example: mountain pose.",
              "And says: “Stop!” Everyone freezes in that pose, still like a statue. Breathe and hold the pose for a few seconds.",
              "Start moving again. Now another pose is named: tree pose.",
              "And again: “Stop!” Frozen in tree pose. Then try star pose and warrior pose.",
              "After a few rounds, let the children be the ones to name the pose and call stop."
          ]
      },
      "obstaculos": {
          "title": "Obstacles game",
          "sub": "Three balance and breathing challenges: the clown, the cannon and the balloon.",
          "note": "Text from the original document (page 121).",
          "steps": [
              "Obstacles game. Three challenges of balance and breathing.",
              "Clown balancing on horse. Put your clown nose on and balance on a block in bird or airplane pose, warrior three.",
              "Cannon pose. Stand tall with feet firmly on the floor. Stand on one leg. Reach behind and grab the opposite leg. Bend forward at the hips. Reach forward with your free hand if you can. Try to stay balanced.",
              "Blowing balloon breath. Sitting in a comfortable position, place your hands around your mouth as if you were about to blow up a balloon. Take a deep breath in through the nose, and as you slowly exhale through your mouth, spread your hands out as if you were blowing up a giant balloon.",
              "Hold your hand position as you inhale again, and then spread your hands further as you exhale. Do that three times.",
              "Now tie your balloon and release it up to the sky."
          ]
      },
      "poderes": {
          "title": "Super powers",
          "sub": "Six circus super powers with pompoms, poses and breathing.",
          "note": "Text from the original document (page 120).",
          "steps": [
              "Super powers. We are going to discover six super powers. If you can, have some yellow or white pompoms at hand.",
              "The popcorn popper. Place a pompom, which is the popcorn, in your cocoon hands. Pop it up and catch it in your butterfly hands. Repeat and repeat: this is a mindful activity.",
              "Tightrope walking. Place a pompom on your head and walk the tightrope without letting it fall. Try walking backwards too.",
              "Balance clown in tree pose. You can place a pompom on your head.",
              "The clapping seal. Get on your tummy and into cobra pose, the seal. Push your hands off the mat and try to clap them together.",
              "The fire breathing man. Take a deep breath and blow out through your mouth into a tube, such as a decorated paper roll or a straw. Make the flames dance!",
              "Elephant breath. Stand with your feet wide apart and your arms dangling in front of you, hands clasped like an elephant’s trunk. As you breathe in deeply through your nose, raise your arms up high above your head. Then slowly swing your arms down again as you breathe out through your mouth."
          ]
      },
      "pelota": {
          "title": "Imaginary ball",
          "sub": "We pass a ball that does not exist, with different body parts and different paces.",
          "note": "Text from the original document (page 117).",
          "steps": [
              "Imaginary ball. We are going to pass a ball that does not exist. Make a circle.",
              "Throw it with one hand and catch it with one hand.",
              "Throw it with two hands and catch it with two hands.",
              "Kick it and catch it, or kick it back.",
              "Throw it with your elbow and catch it, or throw it back with your knee.",
              "Keep trying different body parts.",
              "Try different paces too: fast, and slow motion."
          ]
      },
      "compra": {
          "title": "Shopping yoga list",
          "sub": "A memory game: everyone adds an item to the list and a yoga pose.",
          "note": "Text from the original document (page 115).",
          "steps": [
              "Shopping yoga list. A memory game in a circle. The first child starts: “I go shopping and I buy a banana.”",
              "The next one adds another item and repeats the ones before: “I went shopping and I bought a banana and a puppy.”",
              "Each child adds an item to the shopping list and repeats the items told before: a banana, a puppy, an airplane…",
              "Add a yoga pose for each item. All the kids do the poses every time the shopping list is retold.",
              "Let’s see how long we can keep the game going: this is a sign of resilience.",
              "End the game when you notice most kids can’t remember the items on your very long shopping list."
          ]
      },
      "felices": {
          "title": "Happy moments",
          "sub": "Thinking about and drawing the things that make us happy, and sharing them.",
          "note": "Text from the original document (page 86). Your page is short; the steps of thinking with eyes closed and saying why these things make us happy are mine: please review them.",
          "steps": [
              "Happy moments. We are going to think about the things that make us happy.",
              "Close your eyes and think of something that makes you happy. Breathe slowly and smile.",
              "Now draw at least three things that make you happy.",
              "Share your drawing with your classmates and tell them why those things make you happy."
          ]
      },
      "escucha": {
          "title": "Mindful listening",
          "sub": "With our eyes closed, we listen inside the classroom, outside it, in the street and inside ourselves.",
          "note": "Text from the original document (page 84); the example for inside yourself (breath, heartbeat) is mine.",
          "steps": [
              "Mindful listening. Sit comfortably and close your eyes. We are going to listen very carefully.",
              "Notice something that you can hear inside the classroom.",
              "Now, notice something that you can hear outside the classroom.",
              "Now, notice something that you can hear out in the street.",
              "And finally, notice something that you can hear inside yourself. Maybe your breath, or your heartbeat.",
              "Open your eyes slowly. Talk with your classmates about what you heard each time.",
              "If you like, draw some of the things you listened to."
          ]
      },
      "palma": {
          "title": "Trace your palm",
          "sub": "Draw and decorate your hand, and use it for finger breathing.",
          "note": "Text from the original document (page 81).",
          "steps": [
              "Trace your palm. You need paper, pencils, colour pencils, markers or crayons, and stickers; 3D ones are even better.",
              "Place your open hand on the paper and trace around it with a pencil.",
              "Cut out your paper hand.",
              "Decorate around each finger with colours or stickers.",
              "Now you can use this hand for the finger breathing.",
              "If you like, close your eyes and trace each finger with your other finger. Notice the colours or the texture of the stickers as you breathe."
          ]
      },
      "sentidos": {
          "title": "Mindfulness to the senses",
          "sub": "Seeing, touching, hearing and smelling, to come back to the here and now.",
          "note": "Your document (page 85) only has the four headings: “I can see”, “I can feel/touch”, “I can hear”, “I can smell”. The sentences for each step are mine: please review them.",
          "steps": [
              "Mindfulness to the senses. We are going to use our senses to be here and now. Breathe slowly.",
              "I can see. Look around you and notice three things that you can see.",
              "I can feel and touch. Touch something close to you: your clothes, the table, your hands. Is it soft, rough, cold or warm?",
              "I can hear. Close your eyes and listen to the sounds around you.",
              "I can smell. Breathe in through your nose and notice what smells there are.",
              "Open your eyes and share with your classmates what you noticed with each sense."
          ]
      },
      "saludoluna": {
          "title": "Moon salutation",
          "sub": "Fifteen poses that rise and fall like the Moon, to calm down and ground the mind.",
          "note": "Text from the original document (page 97, “Moon salutation”); the short description of each pose is mine: please review it.",
          "steps": [
              "Moon salutation: to calm down and ground the mind. Do each pose slowly, and breathe gently.",
              "Mountain pose: stand with your feet together and your arms by your sides. Strong and calm.",
              "Standing side bend: stretch your arms up and lean to one side, then to the other.",
              "Goddess pose: legs wide apart and knees bent.",
              "Star pose: feet apart and arms open wide.",
              "Triangle pose: with your legs apart, bring one hand down toward your leg and reach the other up to the sky.",
              "Side angle pose: bend your front knee and stretch one arm over your head.",
              "Runner pose: one foot forward and one back, in a lunge.",
              "Malasana squat: sink down into a squat, with your hands together in front of your chest.",
              "Runner pose, with the other leg in front.",
              "Side angle pose, on the other side.",
              "Triangle pose, on the other side.",
              "Star pose again.",
              "Goddess pose again.",
              "Standing side bend, to one side and then the other.",
              "And back to mountain pose. Repeat the sequence at least three times, paying attention to the rhythm of your breathing: inhale, exhale."
          ]
      },
      "sabor": {
          "title": "A taste of the Moon",
          "sub": "A story where animals help each other reach the Moon, with poses and a final relaxation.",
          "note": "Text from the original document (page 105). Based on the book with the same title.",
          "steps": [
              "This is based on the book “A taste of the Moon”. You may introduce the activity by reading the book first. We start with the Moon salutation.",
              "We start with the turtle, in child pose. As she could not reach the Moon, she asked the elephant for help.",
              "The elephant: make groups of four, two pairs facing each other. In pairs, hold each other by the shoulders and give your hands to the pair in front. Bend forward, with your heads in the middle.",
              "But they were not able to reach the Moon, so they called the giraffe. Stand on tiptoes with your arms stretched up to the sky.",
              "They still could not reach it, so they called the zebra and the fox. Mimic a zebra eating grass and a fox howling at the Moon, in upward dog pose.",
              "They were still not able to catch the Moon, so they called the lion. Roar if you want to.",
              "They could feel they were getting closer, but the Moon seemed to move further away, so they called the monkey and the mouse. Stand in mountain pose, move like a monkey, and sink down to malasana with your hands as if you were eating a piece of the Moon.",
              "Relaxation. Lie down, or sit with your eyes closed or open, and imagine you are eating a little piece of the Moon. What does it taste like to you?",
              "To finish, talk a little about the importance of working together and asking for help when we need it."
          ]
      },
      "lluvia": {
          "title": "Rain",
          "sub": "A pretend storm made with the sounds of our body.",
          "note": "Text from the original document (page 101, “Rain”).",
          "steps": [
              "We are going to make a pretend rain storm by making noises with our body, while not saying anything.",
              "Snap your fingers or cluck your tongue to make raindrops.",
              "Now it is raining faster: tap your hands on your thighs.",
              "The wind blows: rub your hands together.",
              "There is thunder: stamp each foot on the floor one time.",
              "And lightning: clap your hands over your head.",
              "Alternate between wind, rain, thunder and lightning, to create a storm.",
              "Now the storm is ending. Slow it down, and end with a few raindrops.",
              "May love rain down on us, may love surround us, may love grow through us.",
              "May peace rain down on us, may peace surround us, may peace grow through us.",
              "May chocolate rain down on us, may chocolate surround us, may chocolate grow through us. You can change the last line and enjoy the laughs."
          ]
      },
      "ciclo": {
          "title": "Life cycle of a butterfly",
          "sub": "The egg, the caterpillar, the cocoon and the butterfly, told with yoga poses.",
          "note": "Text from the original document (page 69).",
          "steps": [
              "First, explain the life cycle of the butterfly. Now we are going to play the butterfly cycle with yoga poses.",
              "Egg: child's pose.",
              "Caterpillar: knees, chest and chin on the floor, and hips high. Try shuffling forwards like a caterpillar moving.",
              "Cocoon: lying on your side in a banana shape, with your arms reaching over your head.",
              "Butterfly: sit with your legs in butterfly pose, with your arms sweeping up and down, doing butterfly breathing.",
              "Cosmic egg: knees pulled into your chest, feet lifted off the floor, balancing on your sit bones.",
              "Caterpillar: shuffle on the floor, or move up and down in cobra pose.",
              "Cocoon: legs up against the wall, or shoulder stand prep.",
              "Butterfly: cobbler pose with your feet lifted off the floor, soles of the feet together, balancing on your sit bones. Three to four year olds can lie on their back with the soles of their feet together."
          ]
      },
      "nombre": {
          "title": "My name",
          "sub": "A gesture and some yoga poses for each name: can we remember everyone's?",
          "note": "Text from the original document (page 70). It appears among the Tuesday stories and is in no index; it is placed on Friday as a game.",
          "steps": [
              "First, think of a gesture that could represent your name.",
              "Sitting in a circle, show your gesture to the rest of the group.",
              "Now pay attention: do you remember the other children's gestures?",
              "Now do the same with yoga poses: think of one to three yoga poses that could represent your name, and show them to the group.",
              "A little challenge: do you remember the other children's yoga poses for each name?"
          ]
      },
      "drum": {
          "title": "Drum drum",
          "sub": "We drum on our body and create a rhythm together.",
          "note": "Text from the original document (page 113).",
          "steps": [
              "Drum your body parts.",
              "Start, for example, by drumming your thighs twice, then one clap.",
              "Continue with the rest of the body parts, and create a kind of percussion rhythm.",
              "You can also add some students playing small percussion instruments, like egg shakers or rain sticks."
          ]
      },
      "globo": {
          "title": "The Red Balloon",
          "sub": "A balloon trip to your favourite place.",
          "note": "Text from the original document (page 63, “The Red Balloon”), split into steps.",
          "steps": [
              "Find a comfortable position. Make the last movements you need: shake your legs, your arms, roll your shoulders.",
              "Now take a deep breath and breathe out. Close your eyes and breathe.",
              "Imagine you are looking at the sky, and you see a balloon coming to you. It is a red balloon.",
              "It has a string that comes down to you. Take the string. As you take it, you feel your feet coming off the floor.",
              "The balloon takes you up, high in the sky. You are flying now, and you can see a beautiful landscape from up there.",
              "You are now at your most favourite place. Only you know what this place is like.",
              "The balloon takes you down. What can you see? What sounds can you hear? Can you smell anything?",
              "Breathe and enjoy. You are so happy to be at your favourite place. Breathe.",
              "Now you are ready to leave. You take your happiness with you. Here is the red balloon again: hold the string.",
              "The balloon is bringing you back now. Breathe.",
              "You have already arrived, and you say goodbye to the red balloon. You are so happy and thankful for this amazing trip. Take a deep breath in and out.",
              "You can now start moving slowly. Roll to one side, slowly open your eyes and sit down."
          ]
      },
      "estrella": {
          "title": "The Starfish",
          "sub": "Lying on the floor, we breathe and stretch like a starfish.",
          "note": "Text from the original document (page 62, “The Star Fish”), split into steps.",
          "steps": [
              "We start lying on the floor. Make sure there is enough space to spread your arms and legs.",
              "Did you know that starfish breathe through the center of their body? She eats from her center, and she moves from her center.",
              "Let's pretend we are now like starfish.",
              "First, place your hands on your belly. Breathe in: feel your hands going up. Breathe out: feel your hands going down.",
              "Now stretch your arms and legs, as if you were just waking up.",
              "Breathe in and stretch, as if your arms, neck and legs were the starfish arms. Breathe out and relax your arms and legs. Repeat the same for at least five breaths."
          ]
      },
      "casa": {
          "title": "My Tree House",
          "sub": "A relaxation: you imagine a house in the most beautiful tree in the world.",
          "note": "Text from the original document (page 65, “My Tree House”), split into steps.",
          "steps": [
              "Imagine the most beautiful tree in the world, the one that you like the most. It could be a palm tree or an oak, whatever you wish.",
              "Is it a high tree or a short one? With many branches or just a few?",
              "Imagine that you build a house on the highest part of the tree. Use all the tools that you need to build your own place.",
              "Now you got it, it is ready! Go up to your house in the tree. You can bring your favourite toy with you, or even a stone.",
              "Imagine now all that you can see from the top of your house in the tree. What can you see? Maybe a whole city, an immense ocean or a forest. You are so high that you can even touch the sky.",
              "Can you smell anything? It could be the sea, the trees, or maybe the rain that has just fallen.",
              "Imagine that you are lying down in the space that you have built yourself. There are many cozy and comfortable cushions. Lie down.",
              "Can you hear maybe the wind? Or the leaves when the wind is blowing? Or an animal?",
              "Be aware of how safe and comfortable you feel here. How nice it is to feel this way! Breathe. Nothing can harm you in the house in the tree.",
              "Now you can start going down from your house in the tree. You can come back any time you wish: you only need to close your eyes and imagine your favourite place.",
              "Slowly open your eyes and breathe deeply. Pay attention to the sounds around you. Can you hear any? Thank you."
          ]
      },
      "tensa": {
          "title": "Tense and Release",
          "sub": "Squeeze and let go of each part of the body, lying down.",
          "note": "Text from the original document “Yoga y Mindfulness mini in the Classroom”.",
          "steps": [
              "Lie down if you can, close your eyes and do the last wiggles that your body may need. We will squeeze and release some parts of our body.",
              "Start with your feet and toes, squeeze them as much as you can… and now release them. Feel how relaxed your feet are now. Say it to yourself: “My feet are relaxed.”",
              "Squeeze your legs as much as you can… and now release them. Feel how heavy your legs are on the ground. Say it to yourself: “My legs are relaxed.”",
              "Squeeze your belly as much as you can… and now release it. Feel how soft and relaxed your belly is. Say it to yourself: “My belly is relaxed.”",
              "Squeeze your hands as much as you can into fists, squeeze your arms very tight… and now release your hands and arms. Feel how relaxed they are now. Say it to yourself: “My arms and hands are relaxed.”",
              "Squeeze your face, eyes and mouth as much as you can… and now release and relax all the muscles of your face. Feel how relaxed your face is. Say it to yourself: “My face is relaxed.”",
              "Pause and review all the body parts that are relaxed now. “My feet and legs are relaxed, my belly is relaxed, my arms and hands are relaxed, my face is relaxed, I am relaxed.”",
              "Now slowly take a deep breath, knees to chest, roll on your back a little bit from side to side, roll onto one side, gently open your eyes and slowly sit down. Breathe!"
          ]
      },
      "tesoro": {
          "title": "The Treasure",
          "sub": "A short story: a frog looks for a treasure in the forest.",
          "note": "Text from the original document “Yoga y Mindfulness mini in the Classroom”.",
          "steps": [
              "There was a little frog that was looking for a Treasure.",
              "The Treasure was hidden somewhere in the forest.",
              "When she met the giraffe, she asked her where the Treasure was, but the giraffe did not know where it was.",
              "Then she asked the lion, but he did not know either.",
              "Finally she met a frog, and the frog told her that she should go to the river: “There you will find the most beautiful Treasure.”",
              "So she went to the riverside and took a look at the water… and guess what she saw?",
              "Her own reflection in the water. That was the Treasure, the most beautiful one.",
              "Remember you are the most beautiful Treasure that one can find."
          ]
      },
      "botella": {
          "title": "Calm Jar",
          "sub": "A bottle with glitter: thoughts settle while you breathe.",
          "note": "The spoken steps follow your text (page 78); the English voice is synthetic. The materials sheet is from your document.",
          "sheet": {
              "title": "How to make it",
              "materials": [
                  "Plastic bottle or jar",
                  "Glitter",
                  "Water",
                  "Clear liquid soap",
                  "Extras: beads or food colouring"
              ],
              "how": [
                  "Fill the bottle with water almost to the top.",
                  "Add a squirt of clear liquid soap.",
                  "Pour in the glitter and the extras.",
                  "Close the lid very tightly (an adult can seal it with glue).",
                  "Shake it, watch the glitter fall and breathe."
              ]
          },
          "steps": [
              "Mix all the ingredients in the plastic bottle.",
              "Make sure it is well sealed.",
              "Shake the bottle.",
              "And observe. Observe the glitter.",
              "Like your thoughts, sometimes they are agitated.",
              "But as you breathe and pause, your thoughts settle down.",
              "In the same way, the glitter flows down to the bottom of the bottle.",
              "Breathe. And observe."
          ]
      },
      "mariposa": {
          "title": "Butterfly Salutation",
          "sub": "A dynamic sequence of poses, from the butterfly to Namaste.",
          "note": "Order of the poses taken from the document. The explanation of each step and the translation are my own, to review. Each step lasts 12 seconds, a suggested time.",
          "names": [
              "Butterfly up",
              "Butterfly down",
              "Rag doll",
              "Jump back",
              "Plank",
              "Upward dog",
              "Downward dog",
              "Jump forward",
              "Rag doll",
              "Butterfly up",
              "Namaste"
          ],
          "steps": [
              "Breathe in and stretch your arms up, like open wings.",
              "Breathe out and lower your open arms to the sides.",
              "Fold forward and let your body hang, nice and floppy.",
              "Step or jump your feet back.",
              "Body straight like a board, resting on hands and feet.",
              "Chest forward and look up, arms straight.",
              "Push your hips up and make a triangle.",
              "Step or jump forward, towards your hands.",
              "Floppy again, like a rag doll.",
              "Rise slowly with your arms open, like wings.",
              "Bring your hands together in front of your heart and breathe. Thank you."
          ]
      },
      "barco": {
          "title": "The Boat",
          "sub": "Four ways to do the boat, with three to five breaths in each.",
          "note": "From the document: four boats (sailboat, fast, small, catamaran) and holding for 3 to 5 breaths. The description of each pose is my own, to review; always ask an adult for help if something is hard. Each boat lasts 25 seconds, a suggested time.",
          "names": [
              "Four boats",
              "Sailboat",
              "Fast boat",
              "Small boat",
              "Catamaran",
              "Rest"
          ],
          "steps": [
              "Let us try four different boats. In each one, hold for three to five breaths.",
              "Sit, lift your legs and reach your arms forward, like sails.",
              "Lean back a little with your legs very straight, like a speedboat.",
              "Bend your knees and hold them with your hands, nice and small.",
              "Two hulls, one boat: open your legs in a V and stretch your arms to the sides.",
              "Hug your knees and breathe. You sailed very well."
          ]
      },
      "viento": {
          "title": "Wind Blows",
          "sub": "The tree that sways in the wind, alone and in pairs.",
          "note": "From the document: tree pose, wind, tickling with a feather in pairs and a forest with five breaths per side. The script and timings are my own, to review. You need a feather (optional).",
          "steps": [
              "Stand in tree pose, with your hands up like branches.",
              "The wind blows and shakes the leaves and branches to one side… and to the other. What kind of tree are you? Do you have fruit?",
              "In pairs: one tickles gently with a feather. How long can you stay in tree?",
              "Swap turns. Now the other one tickles.",
              "We make a forest in a circle. Standing on one foot, breathe five times.",
              "Change feet and breathe five more times.",
              "Lower your hands slowly. You are a strong, calm tree."
          ]
      },
      "gratitud": {
          "title": "Gratitude Jar",
          "sub": "Each child writes something they are grateful for and puts it in the jar.",
          "note": "From the document: write something grateful each week and open the jar at the end to read and talk. The digital jar is an idea of the app and keeps messages only on this device.",
          "sheet": {
              "title": "How to do it in class",
              "materials": [
                  "Jar, bottle or box",
                  "Paper",
                  "Pencils or markers"
              ],
              "how": [
                  "Each child writes on a paper something they are grateful for.",
                  "They put it in the jar.",
                  "Repeat every week or every three days.",
                  "At the end of the week or month, open the jar, read the messages and talk about them."
              ]
          },
          "ph": "Today I am grateful for…",
          "add": "Put in the jar",
          "count": "{n} in the jar",
          "empty": "The jar is empty.",
          "open": "Open the jar",
          "close": "Close the jar",
          "clear": "Empty the jar",
          "nextMsg": "Another message",
          "msgOf": "Message {n} of {m}",
          "hint": "Messages are kept only on this device and are not sent anywhere.",
          "added": "Inside the jar!",
          "confirm": "Are you sure? All the messages will be deleted.",
          "yes": "Yes, empty it",
      "no": "No, keep them"
      },
      "semaforo": {
          "title": "Red Light Green Light Yoga",
          "sub": "Green: walk. Yellow: run. Red: freeze in a pose.",
          "note": "From the document: one child is the traffic light and the others are cars; on red they freeze in a pose (triangle, tree, eagle, chair, dancer). The phrases and the voice are my own, to review.",
          "btn": "Change light",
          "start": "Press “Change light” to start.",
          "green": "Green light: walk!",
          "yellow": "Yellow light: run!",
          "red": "Red light: freeze!",
          "redPose": "Red light: freeze in {pose}!",
          "poses": [
              "Triangle",
              "Tree",
              "Eagle",
              "Chair",
              "Dancer"
          ],
          "poseWord": [
              "triangle pose",
              "tree pose",
              "eagle pose",
              "chair pose",
              "dancer pose"
          ]
      }
  },
  "lessons": {
    "nube": [
      "If possible, lie down. Move your legs, feet, arms and hands a little.",
      "Now close your eyes, take a deep breath, and imagine that you are lying on soft, cozy, green and fresh grass.",
      "The sky is clear and blue.",
      "Suddenly a cloud comes up. It is coming to you. Look! It is inviting you to come up on the cloud.",
      "Ok, you decide to go up on the cloud and lie down.",
      "The cloud takes you up in the sky. You are now very high. Breathe.",
      "It is taking you to that place that you love so much. It has all the colours and smells that you like the most.",
      "The cloud is now slowly going down. Here you are, you have already arrived. Wow, this place is amazingly beautiful.",
      "The cloud is ready to leave now, and with it, it takes all your worries, things that you don't like. So you say goodbye to all of that. Breathe.",
      "Look around you, at your favourite place. You feel happy inside and outside. You also feel very peaceful and calm. Take a deep breath in and out.",
      "You can start moving a little bit. Slowly roll onto one side, breathe, and slowly sit down.",
      "Open your eyes. Goodbye, cloud."
    ],
    "semilla": [
      [
        "Child pose",
        "We start in child pose, like a seed in the soil. Water the seed."
      ],
      [
        "Rag doll",
        "Slowly, the seed starts to grow. Rag doll pose: let your body hang forward, loose and soft."
      ],
      [
        "First sprouts",
        "The first sprouts come out. Rise up slowly, like a sprout coming out of the ground."
      ],
      [
        "Tree, both sides",
        "Tree pose. First on one side, and then on the other."
      ],
      [
        "Tree with arms up",
        "The tree grows tall. Reach your arms up."
      ],
      [
        "The wind blows",
        "The wind blows and moves the leaves and the branches, to one side and to the other."
      ],
      [
        "Leaves fall",
        "Some leaves fall slowly to the ground."
      ],
      [
        "Rest",
        "Come back to child pose, or lie down on the floor to rest. Breathe."
      ]
    ],
    "yogui": [
      "Mountain pose",
      "Star pose",
      "Tree pose",
      "Child pose",
      "Cat pose",
      "Cow pose",
      "Downward dog",
      "Rag doll pose",
      "Warrior two",
      "Dancer pose",
      "Boat pose",
      "Bridge pose"
    ]
  }
};
