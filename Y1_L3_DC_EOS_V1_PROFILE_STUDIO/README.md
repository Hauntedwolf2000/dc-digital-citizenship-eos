# Y1_L3_DC_EOS_V1 Profile Studio

End of Skill assessment, Digital Citizenship, Level 3. Open `index.html` in a browser (no build step, no network needed).

## Concept
The learner builds their own online profile. Each ILM is a section of it, and each question arrives in a window that looks like the thing the question is about. Sections are on the left, the question window is in the middle and the growing profile is on the right.

| Section | ILM | Question window | Unlocks on the profile |
|---|---|---|---|
| Inbox | L3DC01 E-tidiness | An email being written (To, Subject, Send) | Blue shirt and a mail badge |
| Persona | L3DC02 Socially you! | A post box ("What do you want to share?") | A real face and hair |
| Trail | L3DC03 The Digital Trail | A timeline: today, last year, 5 years ago, "Still here" | A footprint trail |
| Shield | L3DC04 phishing and identity theft | A browser with a security alert and an address bar | A shield |
| Balance | L3DC05 Screen Harmony | This week's screen time chart | A verified halo and tick |

## Layout and how it is answered
- Header: the project title only, then three icon buttons (sound, hint, restart) before the Ulipsu logo. The sections list on the left is gone; the window now has that space.
- Footer: Back at the left, a progress bar in the middle (one group of blocks for each section, with its icon), Next at the right. Back returns to the question before and the answer can be changed until you submit.
- Every one of the 22 questions has a different way to answer (no style is used twice): Q1 drag a greeting into the email, Q2 traffic-light lamps, Q3 slide a dial, Q4 flip through drafts, Q5 pin a note, Q6 action sheet, Q7 drop-down menu, Q8 send a chat reply, Q9 climb a step, Q10 padlocks, Q11 phone notifications, Q12 rubber stamp, Q13 swipe a deck, Q14 thumbs up (pick all), Q15 drag the odd one into the bin, Q16 press and hold, Q17 security switches (pick all), Q18 plug a string into an answer, Q19 bar chart, Q20 balloons, Q21 paper ballot, Q22 browser tabs. Dragging can always be done with a tap too.
- The widgets live in `js/inputs.js` and `css/inputs.css` (the same files are used by Level 2).
- The points for each section moved from the old sections list to the result report.

## Questions
22 End of Skill questions from sheet "DC - YR1" (rows marked EoS, L3DC01 to L3DC05), wording unchanged: 20 single answer and 2 pick-all-that-apply (Q14, Q17). Options are shuffled; each single-answer question has a fixed place for its right answer (6 first, 7 second, 7 third).

**To confirm:** the sheet gives no ILM name for L3DC04 (questions 15 to 19). "Phishing and Identity Theft" is a working title taken from its questions. Please replace it in `js/questions.js` and `js/app.js` (the SECTION list) with the approved name.

## Scoring
Recall/Understand 4, Application 6, HOTS 10 (152 in all). Pick-all questions need every right answer and nothing else. Profile level: 85% and over Trusted Digital Citizen, 70% Verified Member, 50% Member, below that Newcomer. Profile strength counts answers, never right or wrong.

## Structure
Same as the other EOS projects: `index.html`, `css/main.css`, `js/questions.js`, `js/app.js`, `img/ulipsu-logo.png`, `audio/bgm.wav`, plus `fonts/` (Nunito, bundled). Fixed 1920 x 1080 stage scaled to the window, a milestone after each section, a submit page and a result report. Reading time before options open is 5 seconds, or 8 for questions over 85 characters. No voice-over (Level 2 only has it); the Listen button reads the question aloud with the browser voice. Keys A to C (or 1 to 4) pick an answer, Enter moves on.

## Transitions and hint
- After every answer the profile card grows in beside the question (the question shrinks to make room) and updates. When the next question comes it slides out again and the question fills the screen.
- The "Question n of N" label was removed; the footer progress bar shows where the learner is.
- The hint icon shows an animated hand (SVG, not an emoji) that taps, drags or holds on the current question, with a one-line instruction.
- The green button changes with the question: Check, Submit, Send, Confirm or Pin it (see `BTN` in js/app.js); Continue on milestones.
