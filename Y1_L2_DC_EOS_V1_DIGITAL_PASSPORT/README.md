# Y1_L2_DC_EOS_V1 My Digital Passport

End of Skill assessment, Digital Citizenship, Level 2. Open `index.html` in a browser (no build step, no network needed).

## Concept
The learner is a digital citizen travelling on a passport through five countries, one per ILM. Every answer earns a stamp on that country's passport page. The picture on each page matches the ILM's topic:

| Stop | ILM | Picture | What it shows |
|---|---|---|---|
| 1 Safe Surf Harbour | L2DC01 Let's go Digital | Lighthouse, boat with a shield sail, padlock buoy | Staying safe and responsible online |
| 2 Footprint Beach | L2DC02 Digital Footprint | Footprints that stay in the sand, a cloud that saves | Traces last and can be shared |
| 3 Kindness Village | L2DC03 Online Meanness | Three houses: a kind message, a safety shield, a hurtful one | Kindness, reporting and support |
| 4 Phishing Pond | L2DC04 CyberSmart | A fish that is not fooled by the envelope on the hook | Phishing and safe links |
| 5 Balance Hill | L2DC05 Screen Time Secrets | A seesaw with a tablet on one side, a ball and tree on the other | Balanced screen time |

## Questions
18 End of Skill questions from sheet "DC - YR1" (rows marked EoS, L2DC01 to L2DC05), wording unchanged: 15 single answer, 1 put-in-order (Q4), 1 pick-all-that-apply (Q18) and Q1 to Q3, Q5 to Q17 as above. Options are shuffled; each single-answer question has a fixed place for its right answer (5 first, 6 second, 5 third) so the answer is not always the first option.

## Scoring
Recall/Understand 4, Application 6, HOTS 10 (120 in all). Put-in-order and pick-all questions need the whole answer right. Passport level: 85% and over Gold Citizen Passport, 70% Explorer, 50% Tourist, below that Visitor Pass. Stamps count answers, never right or wrong.

## Structure
Same as the other EOS projects: `index.html`, `css/main.css`, `js/questions.js`, `js/app.js`, `img/ulipsu-logo.png`, `audio/bgm.wav`, plus `fonts/` (Nunito, bundled). Fixed 1920 x 1080 stage scaled to the window, header and footer as in the other projects, a milestone after each stop, a submit page and a result report. Reading time before options open is 5 seconds, or 8 for questions over 85 characters.

## Layout and how it is answered
- Header: the project title only, then three icon buttons (sound, hint, restart) before the Ulipsu logo.
- Footer: Back at the left, a progress bar in the middle (a group of blocks for each country; a finished country shows its stamp), Next at the right. Back returns to the question before and the answer can be changed until you submit.
- Every one of the 18 questions has a different way to answer (no style is used twice): Q1 switches, Q2 drag the odd one into the bin, Q3 padlocks, Q4 drag steps into order, Q5 slide a dial, Q6 action sheet, Q7 drag into the journal, Q8 pin a note, Q9 drop-down menu, Q10 send a chat reply, Q11 flip through plans, Q12 rubber stamp, Q13 paper ballot, Q14 phone notifications, Q15 swipe a deck, Q16 bar chart, Q17 lamps, Q18 thumbs up (pick all). Dragging can always be done with a tap too.
- The widgets live in `js/inputs.js` and `css/inputs.css` (the same files are used by Level 3).

## Voice-over (Level 2 only)
`narration.js` holds the 29 lines to record: `intro`, `q1` to `q18` (each question followed by "Choice one ... Choice two ..." in the order shown on screen), `m1` to `m4` (stop stamped), `submit`, `r1` to `r4` (one per passport level, never says the score) and `end`. `vo/VO_SCRIPT.csv` lists them with timings.

Open this folder in VO Studio and it writes `vo/<clip id>.mp3`. The app plays the clip for each screen automatically when Sound is on; the music dips while the voice talks, and moving on stops it. The start page plays its clip from its Listen button, because browsers need a tap before sound. A clip with no file stays silent, and the Listen button on a question then falls back to the browser voice.

**Status: no clips recorded yet** (`vo/` has the script only). If you change a question's choice order in `app.js`, update its `q` line in `narration.js` and record that clip again.

Level 3 (Profile Studio) has no voice-over.

## Kid-friendly extras
Large touch targets. Keys 1 to 4 pick an answer, Enter moves on.

## Transitions and hint
- After every answer the passport page grows in beside the question (the question shrinks to make room) and updates. When the next question comes it slides out again and the question fills the screen.
- The "Question n of N" label was removed; the footer progress bar shows where the learner is.
- The hint icon shows an animated hand (SVG, not an emoji) that taps, drags or holds on the current question, with a one-line instruction.
- The green button changes with the question: Check, Submit, Send, Confirm or Pin it (see `BTN` in js/app.js); Continue on milestones.
