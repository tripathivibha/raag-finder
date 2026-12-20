# Raag Discovery in Hindustani Vocal Music

A small, free, browser-based way to discover Hindustani classical music by starting from sounds you already know.

I've always loved Hindustani classical music, and I've often wished I could share a little of what I feel when I listen to a raag with friends who aren't familiar with this music. But where do you even begin?

That's how Raag Discovery came about. I thought, why not start with music people already know and love? Love the sound of the Lydian scale? Give Raag Yaman a listen. Familiar with Chinese pentatonic melodies? You might be surprised by how familiar Raag Bhupali sounds. Play them one after the other and hear how much these two musical worlds have in common.

I brought my understanding of the music, real harmonium, tabla and pakhawaj recordings, and a determination to keep everything musically authentic. Claude (Anthropic) helped me turn the idea into something people could actually use, and helped with the research and fact-checking. It's still a work in progress.

## What's inside
- **Landing**: "you already know this" analogy cards you can play (Lydian/Yaman, pentatonic/Bhupali, Phrygian/Bhairavi, and more).
- **Raag Finder**: sing or upload a few notes of sargam and it ranks the raags your phrase could belong to.
- **Raag Parichay**: each raag's aaroh, avroh and pakad on harmonium, a sing-and-check practice loop, plus bandishes and film songs.
- **Taal Lab**: taals, layakari (dugun/tigun/chaugun), and real tabla and pakhawaj (pakhawaj for the dhrupad taals).
- **Raag Mastery**: a five-level, raag-by-raag ear-and-theory examiner.
- **A Short Travelogue**: a light, folklore-style tour of how this music travelled and changed.

## How it's built
Plain HTML, CSS and JavaScript. No build step, no backend. It installs as a PWA and works offline through a network-first service worker. Sound is the Web Audio API: a single-cycle wavetable harmonium, a sampled tanpura, and tabla and pakhawaj one-shots.

## The one rule: nothing made up
Every raag (aaroh, avroh, pakad, vadi and samvadi, thaat), every taal theka, and every song or bandish attribution is sourced and checked against standard references, not generated. Where sources disagree or data is missing, it is left out or flagged rather than invented. The analogies to Western and other scales are doorways in, not claims of equivalence: a raag is defined by its movement, not only its notes.

## Credits and sources
- Raag data: the Bhatkhande/standard Hindustani tradition, cross-checked against tanarang.com, ragajunglism.org and Wikipedia.
- Bandishes: the SargamBench dataset (CC BY 4.0).
- Film-song-by-raag listings: chandrakantha.com.
- Harmonium samples: Freesound sound #330410 (CC0).
- Tanpura samples: Freesound (used under each sound's own license).
- Tabla: single strokes (Dha, Dhin, Dhi, Ge, Tin, Ta, Na, Ti, Ka) recorded by the project owner, Vibha Tripathi, on her own tabla. The remaining fast rolls are voiced by the nearest recorded stroke until their own recordings exist.
- Pakhawaj: individual strokes trimmed from the LANDR "Indian Percussion Series" sample pack, licensed by the project owner (used within the app, not redistributed as a pack).

## Known gaps (it keeps growing)
- A few raags have no song list yet, and bandishes are not yet added for the 19 most recently added raags.
- Some dhrupad-taal clap and khali positions vary by lineage; the most widely cited version is used.
- The travelogue is a light telling; a cited version is in progress in the project notes.

## Licensing note (please read before reusing the audio)
The code is simple and free to learn from. The **audio samples carry their own licenses**: the harmonium is CC0, the tanpura is a Freesound sound used under its own license (so it may require attribution), the tabla strokes were recorded by the project owner on her own tabla, and the pakhawaj strokes are trimmed from a LANDR sample pack licensed by the project owner. The LANDR pack is licensed for use within a work, not for redistribution as a sample pack, so the raw pack is not in this repository and only short trimmed one-shots are embedded. Confirm each sample's license (and keep the attributions above) before reusing the audio or using any of it commercially.

## License
Code: add your choice (MIT is a common, permissive option). Audio: governed by the sample licenses noted above, not by the code license.
