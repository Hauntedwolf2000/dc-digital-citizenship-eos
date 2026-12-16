/* ==========================================================
   narration.js: every voice-over line in My Digital Passport, one clip per line.
   VO Studio reads this file: open this project folder there to make a clip for each line.
   Clips go to vo/<clip id>.mp3. app.js plays a clip when its file exists; with no file the screen stays silent
   (the Listen button then falls back to the browser voice).
   NARRATION  clip id -> the words VO Studio records
     intro            the start page (played from its Listen button, because browsers need a tap first)
     q1 to q18        each question, then its choices in the order shown on screen
     m1 to m4         the stamp message after stops 1 to 4
     submit           the submit page
     r1 to r4         the result message for each passport level (never says the score)
     end              the thank-you page
   Edit wording here only. If you change the order of a question's choices in app.js, change its line too.
   Keep clip ids as they are once recorded; change the words, not the id.
   ========================================================== */
window.NARRATION={
  intro: "Welcome, digital citizen! This is your End of Skill assessment. Your passport has five stops: a harbour, a beach, a village, a pond and a hill. Read each question, choose your answer, and collect a stamp at every stop. Press Start when you are ready.",
  q1: "Which of these behaviours can put your digital safety at risk? Choice one. Ignoring suspicious messages. Choice two. Sharing your location with strangers online. Choice three. Downloading apps only from trusted sources.",
  q2: "Which of these is NOT a responsibility of a good digital citizen? Choice one. Reporting harmful content online. Choice two. Giving credit when using online content. Choice three. Posting false information to get more likes.",
  q3: "Liam found a website that asks for his phone number to download a game. What should he do? Choice one. Check if the website is safe and read its privacy policy. Choice two. Ignore the website and look for another game. Choice three. Share his phone number and download the game.",
  q4: "Drag and drop the steps for responsible digital citizenship. Drag the steps into the order you would do them, or tap them. Choice one. Verify sources before sharing information. Choice two. Avoid oversharing personal data. Choice three. Use strong, unique passwords.",
  q5: "Which of these online activities does NOT leave a digital footprint? Choice one. Watching a movie on a streaming platform. Choice two. Writing a note in the diary. Choice three. Commenting on a social media post.",
  q6: "Raj shares a post online. Later, he deletes it, but his friend finds it again. Why? Choice one. Deleted posts can still be saved or shared by others. Choice two. Content online vanish after a few hours. Choice three. Social media automatically removes old content.",
  q7: "Riya uses her Online Activity Journal to reflect on her screen time. What is the best step to improve her digital footprint? Choice one. Use the same password for all her accounts. Choice two. Post more content daily to stay active online. Choice three. Reduce time spent on social media and review privacy settings.",
  q8: "Which of the following is an example of cyberbullying? Choice one. Telling a joke to a friend at school. Choice two. Posting a hurtful comment about someone online. Choice three. Asking a classmate to play a game online.",
  q9: "You witness a student create a fake account to make fun of a teacher. What should you do? Choice one. Report the account anonymously and speak to a trusted adult. Choice two. Follow the account to see what they post. Choice three. Ignore it since it’s not targeting your friends.",
  q10: "A student sees a friend being bullied online. What is the best way to help? Choice one. Ignore it since it’s not happening to them. Choice two. Join in and make jokes to avoid being bullied too. Choice three. Report the post and support the friend privately.",
  q11: "Which strategy would be MOST effective in preventing cyberbullying in school? Choice one. Blocking all social media websites at school. Choice two. Teaching students about digital safety and reporting bullying. Choice three. Making all students sign a rulebook without explaining the rules.",
  q12: "Which cybersecurity rule helps protect you from phishing attacks? Choice one. Use the same password for all accounts. Choice two. Share login details with trusted friends. Choice three. Avoid clicking on unknown links and emails.",
  q13: "You are setting up a new social media account. What step will improve your online safety the most? Choice one. Using a strong password and enabling two-factor authentication. Choice two. Accepting all friend requests to grow your network. Choice three. Posting personal details so people can know you better.",
  q14: "You receive a prize link from an unknown number. What should you do first? Choice one. Share it with a friend to check if it’s real. Choice two. Hover over the link to verify its source. Choice three. Open the link on your phone to stay safe.",
  q15: "Your class is creating videos on cybercrime awareness. Which scenario best highlights online safety? Choice one. A student listing online shopping websites with discounts. Choice two. A student sharing funny stories from past hacking attempts. Choice three. A student explaining how to create strong passwords.",
  q16: "What is the purpose of using a habit tracker for screen time? Choice one. To monitor and improve screen time habits. Choice two. To check others' screen time. Choice three. To stop using devices completely.",
  q17: "Jake wants to improve his study habits by reducing screen distractions. What should he do first? Choice one. Stop using all screens immediately. Choice two. Record how much time he spends on screens daily. Choice three. Use screens only for entertainment.",
  q18: "After using a habit tracker for a week, what should you do next? Choose all the right answers. Choice one. Analyse the data to find screen time patterns. Choice two. Identify which activities need more or less screen time. Choice three. Ignore the data and continue as usual. Choice four. Adjust screen time goals based on habits.",
  m1: "Safe Surf Harbour is stamped! You have answered 4 of 18 questions. Next stop: Footprint Beach.",
  m2: "Footprint Beach is stamped! You have answered 7 of 18 questions. Next stop: Kindness Village.",
  m3: "Kindness Village is stamped! You have answered 11 of 18 questions. Next stop: Phishing Pond.",
  m4: "Phishing Pond is stamped! You have answered 15 of 18 questions. Next stop: Balance Hill.",
  submit: "Ready to submit? You have answered all 18 questions. Once submitted, your answers are locked and cannot be changed. Your result comes next.",
  r4: "Assessment complete. You earned the Gold Citizen Passport! You are a safe, kind and smart digital citizen.",
  r3: "Assessment complete. You earned the Explorer Passport! You know a lot about staying safe online. A little more practice will earn the gold one.",
  r2: "Assessment complete. You earned the Tourist Passport! You have made a good start. Keep practising to become an explorer.",
  r1: "Assessment complete. You earned the Visitor Pass. Every trip begins somewhere. Visit each stop again to learn more about being safe and kind online.",
  end: "Thank you! Your passport is stamped. Keep being kind, careful and smart online."
};
// Which clips can play on each screen, in order of the screen's own count
window.NARRATION_SCREENS={"intro":["intro"],"milestone":["m1","m2","m3","m4"],"confirm":["submit"],"report":["r1","r2","r3","r4"],"end":["end"]};
