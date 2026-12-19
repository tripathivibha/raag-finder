# Raag Discovery in Hindustani Vocal Music

A small, free, browser-based way to discover Hindustani classical music by starting from sounds you already know.

I've always loved Hindustani classical music, and I've often wished I could share a little of what I feel when I listen to a raag with friends who aren't familiar with this music. But where do you even begin?

That's how Raag Discovery came about. I thought, why not start with music people already know and love? Love the sound of the Lydian scale? Give Raag Yaman a listen. Familiar with Chinese pentatonic melodies? You might be surprised by how familiar Raag Bhupali sounds. Play them one after the other and hear how much these two musical worlds have in common.

I brought my understanding of the music, real harmonium and pakhawaj recordings, and a determination to keep everything musically authentic. Claude (Anthropic) helped me turn the idea into something people could actually use, and helped with the research and fact-checking. It's still a work in progress.

## What's inside
- **Landing**: "you already know this" analogy cards you can play (Lydian/Yaman, pentatonic/Bhupali, Phrygian/Bhairavi, and more).
- **Raag Finder**: sing or upload a few notes of sargam and it ranks the raags your phrase could belong to.
- **Raag Parichay**: each raag's aaroh, avroh and pakad on harmonium, a sing-and-check practice loop, plus bandishes and film songs.
- **Taal Lab**: taals, layakari (dugun/tigun/chaugun), and real tabla (pakhawaj for the dhrupad taals).
- **Raag Mastery**: a five-level, raag-by-raag ear-and-theory examiner.
- **A Short Travelogue**: a light, folklore-style tour of how this music travelled and changed.

## How it's built
Plain HTML, CSS and JavaScript. No build step, no backend. It installs as a PWA and works offline through a network-first service worker. All sound is the Web Audio API playing real sampled instruments: a single-cycle wavetable harmonium, a sampled tanpura, and tabla / pakhawaj one-shots.

## The one rule: nothing made up
Every raag (aaroh, avroh, pakad, vadi and samvadi, thaat), every taal theka, and every song or bandish attribution is sourced and checked against standard references, not generated. Where sources disagree or data is missing, it is left out or flagged rather than invented. The analogies to Western and other scales are doorways in, not claims of equivalence: a raag is defined by its movement, not only its notes.

## Credits and sources
- Raag data: the Bhatkhande/standard Hindustani tradition, cross-checked against tanarang.com, ragajunglism.org and Wikipedia.
- Bandishes: the SargamBench dataset (CC BY 4.0).
- Film-song-by-raag listings: chandrakantha.com.
- Harmonium samples: Freesound sound #330410 (CC0).
- Tanpura and tabla samples: Freesound (used under each sound's own license).
- Pakhawaj: strokes (ge, ta, na, kat) extracted from a Hindustani pakhawaj performance by Pandit Balakrishnan Das, from the Centre for Cultural Resources and Training (CCRT), New Delhi, via the Internet Archive. See the licensing note below.

## Known gaps (it keeps growing)
- A few raags have no song list yet, and bandishes are not yet added for the 19 most recently added raags.
- Some dhrupad-taal clap and khali positions vary by lineage; the most widely cited version is used.
- The travelogue is a light telling; a cited version is in progress in the project notes.

## Licensing note (please read before reusing the audio)
The code is simple and free to learn from. The **audio samples carry their own licenses**: the harmonium is CC0, but some Freesound samples require attribution, and the pakhawaj clips were derived from a CCRT educational recording (a performance by Pandit Balakrishnan Das) whose redistribution terms are unconfirmed. Confirm each sample's license (and keep the attributions above) before redistributing the audio or using any of it commercially.

## License
Code: add your choice (MIT is a common, permissive option). Audio: governed by the sample licenses noted above, not by the code license.
