// Level 3 Digital Citizenship, End of Skill. 22 questions in 5 ILMs (4, 5, 5, 5, 3), in order.
// Content: sheet "DC - YR1", rows marked EoS for L3DC01 to L3DC05. Wording is unchanged; only the A/B/C labels
// and stray spaces are removed. "correct" is the position of the right option (MCQ) or the list of right options
// (Multi-select). Options are shuffled on screen.
// The sheet gives no ILM name for L3DC04 (questions 15 to 19, phishing and identity theft), so the name below is a
// working title taken from its questions. Please replace it with the approved name.
const ILM_NAMES=[
  "E-tidiness - Manners for digital age",
  "Socially you! - Crafting your authentic online presence",
  "The Digital Trail: The Power of Digital Footprints",
  "Phishing and Identity Theft",
  "Screen Harmony: Navigating Media Balance for Well-being"
];
const R="Recall/Understand",A="Application",H="HOTS";
const QUESTIONS=[
  // ILM 1: E-tidiness
  {ilm:0,thinking:R,type:"MCQ",question:"You’re sending an email to your principal. How should you begin?",
   options:["Hi! Just wanted to ask something quickly.","Dear Sir/Madam, I hope you're well.","Hello there! Got a quick question for you."],correct:1},
  {ilm:0,thinking:R,type:"MCQ",question:"What is a key rule for video conferencing etiquette in professional settings?",
   options:["Keeping the camera off to avoid distractions","Muting yourself when not speaking to minimise background noise","Multitasking on other tabs while in a meeting"],correct:1},
  {ilm:0,thinking:A,type:"MCQ",question:"You are in a virtual meeting, and a classmate is explaining a project. What is the best way to show active participation?",
   options:["Interrupt to add your thoughts while they speak.","Nod, maintain eye contact, and respond appropriately.","Keep your microphone off and wait until the session ends."],correct:1},
  {ilm:0,thinking:H,type:"MCQ",question:"Which email snippet best requests an extension by showing responsibility and clarity?",
   options:["'Hey, I need more time for my work. Let me know.'","'Dear Professor, due to personal reasons, may I request an extension?'","'Prof, can I get an extension? I'm really busy. Thx!'"],correct:1},
  // ILM 2: Socially you!
  {ilm:1,thinking:R,type:"MCQ",question:"What is one key benefit of curating your social media content wisely?",
   options:["It helps maintain a consistent and trustworthy online presence.","It allows you to stay anonymous and avoid responsibility.","It ensures that you always follow the latest trends."],correct:0},
  {ilm:1,thinking:A,type:"MCQ",question:"A classmate posts a photo of someone without permission. What’s the best response?",
   options:["Remind them about consent and privacy","Like the post if it seems harmless","Repost it to warn others"],correct:0},
  {ilm:1,thinking:A,type:"MCQ",question:"A student wants to build a professional online brand. What should they focus on?",
   options:["Creating content that showcases skills and expertise","Posting only viral trends to increase engagement","Keeping their profile private and limiting interactions"],correct:0},
  {ilm:1,thinking:H,type:"MCQ",question:"You disagree with someone’s opinion in a respectful post. What’s the best way to respond?",
   options:["Share your viewpoint politely","Ignore it to avoid conflict","Comment rudely to prove your point"],correct:0},
  {ilm:1,thinking:H,type:"MCQ",question:"A student wants to be seen as a trustworthy source in their field of interest. What should they prioritise?",
   options:["Consistently sharing original and credible content","Following influencers and copying their content style","Frequently changing their persona to attract different audiences"],correct:0},
  // ILM 3: The Digital Trail
  {ilm:2,thinking:R,type:"MCQ",question:"How can a person reduce the negative impact of their digital footprint?",
   options:["Regularly review and adjust privacy settings.","Post more content to cover up past mistakes.","Avoid using social media completely."],correct:0},
  {ilm:2,thinking:A,type:"MCQ",question:"Your friend asks you to post a negative review about a place you never visited. What should you do?",
   options:["Refuse and explain why it's dishonest","Post it to support your friend","Change your name and post anonymously"],correct:0},
  {ilm:2,thinking:A,type:"MCQ",question:"A celebrity apologises for an old post that resurfaced. What should they do next?",
   options:["Delete their account to clear the controversy.","Ignore it, as old posts are not relevant today.","Explain the context and share how they have changed."],correct:2},
  {ilm:2,thinking:H,type:"MCQ",question:"You’re building an online portfolio. What should guide your content choices?",
   options:["How well they reflect your values and goals","What’s most likely to go viral","What your friends suggest to post"],correct:0},
  {ilm:2,thinking:H,type:"Multi-select",question:"Evaluate how a celebrity's digital footprint shapes their brand.",
   options:["Their online posts influence their public perception.","A well-managed digital presence builds trust with followers.","Celebrities' digital footprints have no impact on their careers."],correct:[0,1]},
  // ILM 4: Phishing and identity theft
  {ilm:3,thinking:R,type:"MCQ",question:"Which of the following is NOT a recommended way to prevent identity theft?",
   options:["Using different passwords for each online account","Clicking unknown links to check if they are real","Enabling two-factor authentication for sensitive accounts"],correct:1},
  {ilm:3,thinking:A,type:"MCQ",question:"You clicked a suspicious link assuming it was an email from your bank. What should you do immediately?",
   options:["Change your password and inform your bank","Wait to see if anything happens","Close your email and do nothing"],correct:0},
  {ilm:3,thinking:A,type:"Multi-select",question:"Which of the following actions help in preventing phishing attacks?",
   options:["Ignoring emails from unknown senders with suspicious links","Using password managers to store all passwords securely","Entering personal details only on verified and secure websites","Accepting all security prompts without verifying their authenticity"],correct:[0,1,2]},
  {ilm:3,thinking:H,type:"MCQ",question:"You receive an email with a warning about your account. What makes it likely to be phishing attempt?",
   options:["Urgent tone, fake sender, and incorrect grammar","It uses a professional tone with no links","It asks you to visit the official website"],correct:0},
  {ilm:3,thinking:H,type:"MCQ",question:"You are designing an infographic to educate users about phishing risks. What is the MOST effective way to present the information?",
   options:["Use long paragraphs explaining phishing in detail","Include short bullet points, visuals, and real-life phishing examples","List all technical terms related to cybersecurity without explanations"],correct:1},
  // ILM 5: Screen Harmony
  {ilm:4,thinking:R,type:"MCQ",question:"What is the key benefit of maintaining a balanced screen time routine?",
   options:["It reduces time spent on schoolwork and increases relaxation.","It helps in managing digital habits and improves overall well-being.","It allows unlimited screen time without any negative effects."],correct:1},
  {ilm:4,thinking:A,type:"MCQ",question:"If a student struggles with managing screen time, what is a practical strategy to improve balance?",
   options:["Set daily screen time limits and include offline activities.","Use multiple screens at once to multitask effectively.","Only focus on reducing screen time without tracking usage."],correct:0},
  {ilm:4,thinking:H,type:"MCQ",question:"After assessing their screen habits, a student decides to develop a weekly plan for reducing screen time. What should be the first step?",
   options:["Identify the time spent on different screen activities","Stop using all screens for a week to reset habits","Only focus on reducing social media usage"],correct:0}
];
