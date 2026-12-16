// Level 2 Digital Citizenship, End of Skill. 18 questions in 5 ILMs (4, 3, 4, 4, 3), in order.
// Content: sheet "DC - YR1", rows marked EoS for L2DC01 to L2DC05. Wording is unchanged; only the A/B/C labels
// and stray spaces are removed. "correct" is the position of the right option (MCQ), the list of right options
// (Multi-select) or the right order of the options (Arrange). Options are shuffled on screen.
const ILM_NAMES=[
  "Let’s go Digital - Touring the digital world",
  "Digital Footprint: Your Online Journey & It’s Traces",
  "Online Meanness: Introduction to Cyberbullying",
  "CyberSmart: Mastering Online Safety!",
  "Screen Time Secrets: What You Need to Know?"
];
const R="Recall/Understand",A="Application",H="HOTS";
const QUESTIONS=[
  // ILM 1: Let's go Digital
  {ilm:0,thinking:R,type:"MCQ",question:"Which of these behaviours can put your digital safety at risk?",
   options:["Ignoring suspicious messages","Downloading apps only from trusted sources","Sharing your location with strangers online"],correct:2},
  {ilm:0,thinking:R,type:"MCQ",question:"Which of these is NOT a responsibility of a good digital citizen?",
   options:["Reporting harmful content online","Posting false information to get more likes","Giving credit when using online content"],correct:1},
  {ilm:0,thinking:A,type:"MCQ",question:"Liam found a website that asks for his phone number to download a game. What should he do?",
   options:["Share his phone number and download the game","Check if the website is safe and read its privacy policy","Ignore the website and look for another game"],correct:1},
  {ilm:0,thinking:H,type:"Arrange/Sequence",question:"Drag and drop the steps for responsible digital citizenship",
   options:["Use strong, unique passwords","Avoid oversharing personal data","Verify sources before sharing information"],correct:[0,2,1]},
  // ILM 2: Digital Footprint
  {ilm:1,thinking:R,type:"MCQ",question:"Which of these online activities does NOT leave a digital footprint?",
   options:["Watching a movie on a streaming platform","Writing a note in the diary","Commenting on a social media post"],correct:1},
  {ilm:1,thinking:A,type:"MCQ",question:"Raj shares a post online. Later, he deletes it, but his friend finds it again. Why?",
   options:["Deleted posts can still be saved or shared by others","Content online vanish after a few hours","Social media automatically removes old content"],correct:0},
  {ilm:1,thinking:H,type:"MCQ",question:"Riya uses her Online Activity Journal to reflect on her screen time. What is the best step to improve her digital footprint?",
   options:["Reduce time spent on social media and review privacy settings","Post more content daily to stay active online","Use the same password for all her accounts"],correct:0},
  // ILM 3: Online Meanness
  {ilm:2,thinking:R,type:"MCQ",question:"Which of the following is an example of cyberbullying?",
   options:["Posting a hurtful comment about someone online.","Telling a joke to a friend at school.","Asking a classmate to play a game online."],correct:0},
  {ilm:2,thinking:A,type:"MCQ",question:"You witness a student create a fake account to make fun of a teacher. What should you do?",
   options:["Report the account anonymously and speak to a trusted adult.","Follow the account to see what they post.","Ignore it since it’s not targeting your friends."],correct:0},
  {ilm:2,thinking:A,type:"MCQ",question:"A student sees a friend being bullied online. What is the best way to help?",
   options:["Report the post and support the friend privately.","Join in and make jokes to avoid being bullied too.","Ignore it since it’s not happening to them."],correct:0},
  {ilm:2,thinking:H,type:"MCQ",question:"Which strategy would be MOST effective in preventing cyberbullying in school?",
   options:["Teaching students about digital safety and reporting bullying.","Blocking all social media websites at school.","Making all students sign a rulebook without explaining the rules."],correct:0},
  // ILM 4: CyberSmart
  {ilm:3,thinking:R,type:"MCQ",question:"Which cybersecurity rule helps protect you from phishing attacks?",
   options:["Use the same password for all accounts","Avoid clicking on unknown links and emails","Share login details with trusted friends"],correct:1},
  {ilm:3,thinking:A,type:"MCQ",question:"You are setting up a new social media account. What step will improve your online safety the most?",
   options:["Using a strong password and enabling two-factor authentication","Accepting all friend requests to grow your network","Posting personal details so people can know you better"],correct:0},
  {ilm:3,thinking:H,type:"MCQ",question:"You receive a prize link from an unknown number. What should you do first?",
   options:["Hover over the link to verify its source","Open the link on your phone to stay safe","Share it with a friend to check if it’s real"],correct:0},
  {ilm:3,thinking:H,type:"MCQ",question:"Your class is creating videos on cybercrime awareness. Which scenario best highlights online safety?",
   options:["A student explaining how to create strong passwords","A student sharing funny stories from past hacking attempts","A student listing online shopping websites with discounts"],correct:0},
  // ILM 5: Screen Time Secrets
  {ilm:4,thinking:R,type:"MCQ",question:"What is the purpose of using a habit tracker for screen time?",
   options:["To monitor and improve screen time habits","To check others' screen time","To stop using devices completely"],correct:0},
  {ilm:4,thinking:A,type:"MCQ",question:"Jake wants to improve his study habits by reducing screen distractions. What should he do first?",
   options:["Record how much time he spends on screens daily","Stop using all screens immediately","Use screens only for entertainment"],correct:0},
  {ilm:4,thinking:H,type:"Multi-select",question:"After using a habit tracker for a week, what should you do next?",
   options:["Analyse the data to find screen time patterns.","Adjust screen time goals based on habits.","Ignore the data and continue as usual.","Identify which activities need more or less screen time."],correct:[0,1,3]}
];
