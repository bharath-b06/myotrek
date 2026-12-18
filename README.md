# Myotrek

Interactive 3D explorer of joints and the muscles that move them, for patients and physiotherapy learners.

Pages:

- `index.html`: landing page
- `body.html`: the whole skeleton; tap a joint to open it
- `elbow.html`, `knee.html`, `shoulder.html`, `hip.html`, `ankle.html`, `wrist.html`, `neck.html`: in depth (exercises, or free movement for the neck, every muscle working, Simple and Clinical levels)
- `joint.html?j=…`: first draft of the lower back (the old wrist and neck drafts now open `wrist.html` and `neck.html`)
- `exercises.html`: the exercise library (arms: biceps, triceps and compound exercises)
- `exercise.html?e=…`: one exercise in 3D, with how-to steps, sets and reps, and its progression ladder
- `builder.html`: programme builder for physios; the programme travels inside the link it makes
- `program.html#p=…`: the patient's programme, with session tracking on their device and a progress report to send back
- `exercise-data.js`: exercises, progression ladders and ready-made programmes, shared by these pages

Add `?side=left` to a joint page for the left side.

## Run it

Each page is a single HTML file with no build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Three.js 0.160 loads from the jsDelivr CDN, so you need an internet connection.

## Content

Clinical content is a draft and is being reviewed by a physiotherapist.

## Roadmap

- More of the exercise library: shoulders, legs (squats, leg raises, Nordics) and trunk
- In-depth lower back
- Neck exercises
- Quiz mode
