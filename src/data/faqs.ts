/**
 * Website FAQ copy — 127 questions across the site, grouped by page.
 *
 * This is finalised content. Each group is placed on the page named in its
 * key/comment, with a visible accordion plus FAQPage structured data via
 * <FAQSection>. Keep questions as real, natural-language queries — that is what
 * answer engines match against.
 */

export interface FAQItem {
  question: string;
  answer: string;
}

/* ──────────────  Home  (/)  ────────────── */
export const homeFaqs: FAQItem[] = [
  {
    question: "Who can come to Echoes of Being for counselling?",
    answer: `Echoes of Being offers individual online counselling for adults aged 18 and over. Nidhi Kishore is a counselling psychologist based in Bengaluru. Sessions are available in English and Hindi.`,
  },
  {
    question: "How do I know if my problem is serious enough for therapy?",
    answer: `You can seek counselling if something keeps troubling you, even if you’re managing your day. Perhaps you get through every meeting and spend the evening going over what you said. That’s enough to start a conversation.`,
  },
  {
    question: "Can I start therapy without a diagnosis or a clear goal?",
    answer: `Yes. You can start with a change you’ve noticed, a decision you keep putting off, or a feeling you can’t quite name. We can work out together what you’d like to be different.`,
  },
  {
    question: "What can I talk about in individual counselling?",
    answer: `You can bring concerns about anxiety, low mood, relationships, loneliness, difficult experiences or self-esteem. You can also come to explore what you want from your work, family life or future.`,
  },
  {
    question: "How do online counselling sessions work?",
    answer: `You meet Nidhi one to one by video for 50 minutes. Choose somewhere you can speak privately. If finding privacy at home is difficult, bring that up before booking so you can discuss what might work.`,
  },
  {
    question: "Does Nidhi offer counselling in Hindi and English?",
    answer: `Yes. Nidhi offers counselling in both Hindi and English. If you prefer one language or feel more comfortable using both, mention that when you first get in touch.`,
  },
  {
    question: "Can I ask about a lower fee before booking?",
    answer: `Yes. If the usual session fee feels out of reach, you can ask whether a reduced-fee place is available. You can check the fee before deciding whether to start.`,
  },
  {
    question: "How do I get started with Echoes of Being?",
    answer: `Open the Echoes of Being booking page, sign up or log in, and request a free 30-minute introductory consultation. You can decide afterwards whether to book a paid counselling session.`,
  },
  {
    question: "Is counselling at Echoes of Being confidential?",
    answer: `Yes, with limits relating to serious safety risks, safeguarding and legal requirements. Nidhi may also discuss themes in confidential professional supervision without identifying you. You can ask about these limits before sharing anything personal.`,
  },
  {
    question:
      "What is the difference between a counselling psychologist and a psychiatrist?",
    answer: `A counselling psychologist can help you explore emotional or relationship difficulties and work through them in therapy. A psychiatrist is a medical doctor who can assess mental health concerns and prescribe medication when appropriate. If you want help understanding how you feel and how you respond, counselling can be a starting point. If you want a medical assessment or to discuss medication, speak with a psychiatrist.`,
  },
  {
    question: "Can I go to therapy when nothing is obviously wrong?",
    answer: `Yes. You can come to therapy to understand a reaction, think through a decision or explore why a part of your life feels less satisfying than you expected. You might start with a question like, “Why do I keep saying yes to things I don’t want to do?”`,
  },
];

/* ──────────────  About Nidhi  (/about)  ────────────── */
export const aboutFaqs: FAQItem[] = [
  {
    question: "What are Nidhi Kishore’s qualifications?",
    answer: `Nidhi Kishore holds a master’s degree in Counselling Psychology. If you’re looking for help with a specific concern, you can ask about her experience with it during the introductory consultation.`,
  },
  {
    question: "What does a humanistic approach mean for me in therapy?",
    answer: `It means I take time to understand what an experience was like for you. If everyone around you is celebrating a promotion and you feel uneasy, we can explore what taking that job would mean for you.`,
  },
  {
    question: "What does existential counselling look like in everyday life?",
    answer: `We might look at a choice where both options cost you something. Moving for work might offer more independence and less time with family. We can explore what matters to you and which compromises you can live with.`,
  },
  {
    question: "What does trauma-informed counselling mean?",
    answer: `It means being mindful of how difficult experiences may affect what feels safe to talk about. You can ask why I’m asking a question, choose how much to share or say you’d like to pause.`,
  },
  {
    question: "Will you give me advice or tell me what to do?",
    answer: `I can help you weigh options, consider consequences and practise what you might say. The decision stays with you. If you want more structure or practical ideas, you can ask for them.`,
  },
  {
    question: "How can I tell if a therapist is a good fit for me?",
    answer: `Notice whether you can ask questions, correct a misunderstanding and talk about what you want from therapy. Trust can take time. How a therapist responds when you disagree can tell you something useful, too.`,
  },
  {
    question: "What if I’ve tried therapy before and it didn’t help?",
    answer: `You can tell me what felt unhelpful. Maybe you wanted more direction, felt rushed or left without knowing what you were working towards. We can discuss what you’d want to be different this time.`,
  },
];

/* ──────────────  Services and Fees  (/services)  ────────────── */
export const servicesFaqs: FAQItem[] = [
  {
    question: "How much does online counselling cost at Echoes of Being?",
    answer: `An individual counselling session costs ₹2,000 for 50 minutes. The 30-minute introductory consultation is free. You pay for a full session in advance when you book.`,
  },
  {
    question: "Why does a counselling session at Echoes of Being cost ₹2,000?",
    answer: `₹2,000 is my standard fee for a 50-minute individual counselling session. That time is set aside for you. We can talk through what’s been difficult, make sense of what’s happening and explore what might help in your day-to-day life. If the fee feels out of reach, you’re welcome to ask whether a reduced-fee slot is available.`,
  },
  {
    question: "What is a sliding-scale therapy fee?",
    answer: `A sliding scale means a practice may offer a lower fee depending on your circumstances and the places available. If ₹2,000 per session is difficult for you, ask Nidhi about current availability before booking.`,
  },
  {
    question: "What happens in the first full counselling session?",
    answer: `We’ll talk about what brought you here, how it affects your day and what you hope might change. There’s also time to discuss confidentiality, ask how we’ll work together and choose where to begin.`,
  },
  {
    question: "Should I come to therapy weekly or fortnightly?",
    answer: `Both are options at Echoes of Being. We can discuss how much support you’d like between appointments, how the sessions fit your schedule and what you can comfortably afford.`,
  },
  {
    question: "How many counselling sessions will I need?",
    answer: `There’s no set number for everyone. An immediate decision might give us a narrow focus, while a recurring difficulty may take longer to understand. We can agree on what to review before deciding whether to continue.`,
  },
  {
    question: "How will I know if counselling is helping?",
    answer: `Start with something you’d like to notice in daily life. You might want to speak up in a meeting or spend less of Sunday worrying about Monday. We can revisit those examples and talk about what has changed and what still feels difficult.`,
  },
  {
    question: "Can I work on more than one concern in therapy?",
    answer: `Yes. You might notice that worry at work, difficulty saying no at home and feeling exhausted are connected. We can start with whichever concern is affecting you most and return to the others.`,
  },
  {
    question: "Does Echoes of Being prescribe medication or give medical diagnoses?",
    answer: `No. Echoes of Being provides counselling. If you want a medical assessment or have questions about medication, speak with a qualified doctor or psychiatrist.`,
  },
];

/* ──────────────  Booking  (/book)  ────────────── */
export const bookingFaqs: FAQItem[] = [
  {
    question: "How do I book a free 30-minute consultation with Nidhi?",
    answer: `Open the Echoes of Being booking page, sign up or log in, and request a free 30-minute introductory consultation.`,
  },
  {
    question:
      "What’s the difference between the free consultation and a counselling session?",
    answer: `The free 30-minute consultation is a chance to meet Nidhi, briefly explain what you’re looking for and ask questions. A paid counselling session lasts 50 minutes and gives you time to explore your concerns in more depth.`,
  },
  {
    question: "Can I reach out if I don’t see my concern on the website?",
    answer: `Yes. You can ask whether Nidhi works with the kind of difficulty you’re facing. You can keep the description general and save personal details for a private conversation.`,
  },
  {
    question: "Do I have to book a paid session after the introductory consultation?",
    answer: `No. You can take time to think, ask another question or decide you don’t want to continue. The call doesn’t commit you to any paid sessions.`,
  },
  {
    question: "Do I need an account to book a consultation or session?",
    answer: `Yes. Sign up or log in on the Echoes of Being booking page to request an appointment. You can email echoesofbeing.co@gmail.com if you have a general question.`,
  },
  {
    question: "When is my paid counselling appointment confirmed?",
    answer: `Your appointment is confirmed once the practice verifies your payment and confirms your slot. Sending an enquiry or choosing a time alone doesn’t confirm a paid session.`,
  },
  {
    question: "How do I pay for an online therapy session?",
    answer: `You can pay in advance by UPI or bank transfer using the instructions provided by the practice. If you’re unsure about the amount or payment details, check with Nidhi before paying.`,
  },
  {
    question: "What should I prepare before my first online session?",
    answer: `Choose a private spot, check your internet connection and make sure your microphone works. If it helps, jot down one thing you’d like to talk about. You don’t need to prepare your whole story.`,
  },
  {
    question: "What if I go blank or start crying during therapy?",
    answer: `We can pause. You can say, “I had something in mind and now I can’t find the words.” We can stay with what you’re feeling, take a moment or come back to it later.`,
  },
  {
    question: "Can I cancel or reschedule my counselling session?",
    answer: `Please give at least 24 hours’ notice to cancel or reschedule. A session cancelled or moved with less notice is charged in full.`,
  },
  {
    question: "What happens if I’m late or miss my session?",
    answer: `Nidhi waits for 15 minutes after the scheduled start. If you join late, the session still ends at the scheduled time. If you haven’t joined within 15 minutes, the missed session is charged in full.`,
  },
  {
    question: "Can I contact Nidhi between appointments?",
    answer: `Use WhatsApp for scheduling and brief practical messages between sessions. Nidhi usually replies within 12–24 hours and doesn’t take calls between sessions. Please keep therapy discussions for appointments. Messages aren’t monitored for emergencies.`,
  },
  {
    question: "Will you share what I say in counselling with anyone?",
    answer: `I won’t share what you tell me with family or others without your written permission, except where disclosure is required for serious risk of harm, safeguarding a child or someone unable to protect themselves, or a court order or other legal obligation. Wherever possible, I’ll discuss this with you first and involve you in the next steps.

I also consult a professional supervisor in confidence. We may discuss themes from our work without using your name or identifying details.`,
  },
  {
    question: "Can I get immediate help by email or WhatsApp?",
    answer: `No. Echoes of Being doesn’t provide crisis support by message. If you’re in immediate danger in India, call 112 or go to the nearest emergency department now.`,
  },
];

/* ──────────────  Service detail pages  (/services/[slug])  ────────────── */
export const serviceDetailFaqs: Record<string, FAQItem[]> = {
  relationships: [
    {
      question: "Can I come to relationship counselling on my own?",
      answer: `Yes. Echoes of Being offers individual counselling for relationship concerns. Your partner doesn’t need to attend. We’ll focus on your experience, the choices you have and what you need from the relationship.`,
    },
    {
      question:
        "Why do we keep having the same argument even after we’ve talked it through?",
      answer: `You might have agreed on what to do without understanding why it mattered. An argument about replying to messages, for example, might involve different expectations about time together. We can look at what each conversation leaves unresolved.`,
    },
    {
      question: "How can I set a boundary without feeling guilty?",
      answer: `Guilt may still show up when you set a limit. It can help to decide what you can genuinely offer before you answer. “I can help on Saturday, but I can’t take this on every weekend” is one way to be specific.`,
    },
    {
      question: "Will a counsellor tell me whether to stay in a relationship or leave?",
      answer: `No. We can talk about what you want to protect, what you’re hoping will change and what each choice might involve. Practical concerns such as housing, finances, children and safety belong in that conversation.`,
    },
    {
      question: "Can I talk about a friendship or a difficult relationship with a parent?",
      answer: `Yes. Individual counselling can include friendships, family relationships and relationships at work. You might want to talk about a parent who expects daily calls or a friendship where you’re always the one making plans.`,
    },
    {
      question: "Why do I still miss someone when I chose to end the relationship?",
      answer: `You can miss the familiar parts of a relationship and still remember why you left. It may help to name what you miss most, whether that’s the person, the routines you shared or the future you imagined.`,
    },
    {
      question: "Why do I shut down when my partner wants to talk?",
      answer: `You may need time to find words, worry the conversation will escalate or expect that what you say will be misunderstood. If it feels safe, try saying when you can return to the discussion. “I’m finding it hard to think right now. Can we come back to this after dinner?” gives your partner a clearer idea of what you need.`,
    },
    {
      question: "How do I choose between couples counselling and individual counselling?",
      answer: `Individual counselling can help you understand your reactions, needs and choices, even if your partner doesn’t want to attend. Couples counselling can be an option when both people want to work on how they relate together. If there is intimidation, violence or fear of retaliation, seek confidential specialist advice about safety before arranging a joint session. Echoes of Being offers individual counselling.`,
    },
    {
      question: "What if I’m afraid of how my partner will react if I speak up?",
      answer: `If speaking up could put you at risk, prioritise your safety. You don’t have to confront your partner to begin seeking support. If you’re in immediate danger in India, call 112 or seek emergency help nearby.`,
    },
  ],
  loneliness: [
    {
      question: "Why do I feel lonely even though I have friends?",
      answer: `You might have people to spend time with and still miss having someone you can be honest with. Think about the last time you wanted to share something important. Who came to mind, and what made it easy or difficult to tell them?`,
    },
    {
      question: "What’s the difference between being alone and feeling lonely?",
      answer: `Being alone describes who’s around you. Loneliness describes a gap between the connection you want and the connection you feel you have. An evening alone can feel restful, while a table full of friends can feel lonely.`,
    },
    {
      question: "Can I feel lonely in a relationship I’m happy with?",
      answer: `Yes. You can love being with someone and miss certain kinds of closeness. Maybe you talk every day about errands and plans, yet rarely hear what the other person has been thinking or feeling.`,
    },
    {
      question: "Why do I turn down plans when I want to feel closer to people?",
      answer: `The invitation may ask more of you than you have to give that day. A noisy dinner with ten people can feel daunting when what you really want is an hour with one friend. It’s worth noticing which part you hesitate over.`,
    },
    {
      question: "How do I make friends as an adult after moving to a new city?",
      answer: `Start with somewhere you’d be glad to return to, even if you don’t make a friend on the first visit. A regular class, neighbourhood walk or volunteering shift gives you a reason to see the same people again.`,
    },
    {
      question: "How do I tell a friend I feel left out?",
      answer: `If the friendship feels safe, start with a particular moment and what you’d like next. You might say, “I felt left out when I heard about the weekend plan afterwards. Could you include me next time?”`,
    },
    {
      question: "How can counselling help with loneliness?",
      answer: `We can explore the kind of company you miss and what gets in the way of finding it. If you’re tired of being the one who always reaches out, we might look at whether a friendship feels mutual and what you want to ask for.`,
    },
    {
      question: "Why do I feel lonelier after spending time with people?",
      answer: `A gathering can make it more noticeable that you wanted a kind of connection you didn’t get. Maybe you wanted someone to ask how you’d been, or you spent the evening trying to fit in. Think about the part of the interaction that left you feeling most alone.`,
    },
    {
      question: "How do I rebuild my social life after a breakup?",
      answer: `Start with one connection or routine you would like to have back. You might message a friend you haven’t seen in a while or return to an activity you used to enjoy. It can also help to notice which parts of your social life you miss and which you want to build differently.`,
    },
  ],
  anxiety: [
    {
      question: "When is it worth getting counselling for anxiety?",
      answer: `Consider reaching out when worry regularly gets in the way of sleep, work, relationships or things you want to do. You can also ask for support if you’re still managing those things but the effort is wearing you down.`,
    },
    {
      question: "Why do I replay conversations long after they’re over?",
      answer: `You may be trying to answer a question you can’t settle from memory, such as “Did I offend them?” We can look at whether there’s something specific to clear up or whether you’re searching for certainty about what someone else thought.`,
    },
    {
      question: "How do I tell the difference between planning and overthinking?",
      answer: `One useful question is, “What will I do differently after thinking about this?” Planning might leave you with a question to ask your manager. Overthinking might mean rehearsing every possible response long after you’ve decided what to ask.`,
    },
    {
      question: "Can I experience anxiety even if I’m doing well at work?",
      answer: `Yes. Other people may see a well-prepared presentation without seeing the hours of checking, lost sleep or dread beforehand. How much it costs you to keep performing matters, too.`,
    },
    {
      question: "Why do I feel anxious on Sunday evenings?",
      answer: `Sometimes the working week starts in your mind before it starts on the calendar. You might be anticipating a particular meeting, an unmanageable workload or the end of time that felt like your own. Each points to a different conversation.`,
    },
    {
      question: "What can I do when I’m worried about making the wrong decision?",
      answer: `Try separating the information you still need from what you can only learn after choosing. You might be able to check a job’s hours now. Whether you’ll feel at home on the team may take time to discover.`,
    },
    {
      question: "What happens in counselling for anxiety?",
      answer: `We can take one recent moment of worry and look at what you feared, what you did next and how that affected you. From there, we can explore practical ways to handle a similar situation and any pressures around you that need attention.`,
    },
    {
      question: "Do I have to choose between therapy and medication for anxiety?",
      answer: `No. Treatment for anxiety can involve therapy, medication or both. What makes sense depends on your symptoms, how much they affect daily life and your preferences. A doctor or psychiatrist can discuss medication options. If you already take medication, speak with your prescriber before changing or stopping it.`,
    },
    {
      question: "Can anxiety make me feel physically unwell?",
      answer: `Yes. Anxiety can come with physical symptoms such as a racing heart, sweating, shaking or stomach discomfort. Other health conditions can cause similar symptoms. If symptoms are new, persistent or worrying, speak with a doctor. Seek urgent medical help for severe chest pain, fainting or serious trouble breathing.`,
    },
    {
      question: "Why do I avoid things I actually want to do?",
      answer: `Avoiding something can bring immediate relief even when it costs you something you want. You might skip a gathering because you dread walking in alone, then feel disappointed about missing it. In counselling we can explore the part that feels hard and what would make it more manageable.`,
    },
    {
      question: "What is the difference between a panic attack and panic disorder?",
      answer: `A panic attack is a sudden episode of intense fear or discomfort. Panic disorder involves repeated, unexpected panic attacks followed by ongoing worry about further attacks or changes in behaviour to avoid them. A single attack can occur without panic disorder. A qualified clinician can assess what is happening and check for other causes.`,
    },
  ],
  depression: [
    {
      question: "Can depression feel like numbness instead of sadness?",
      answer: `Yes. Losing interest or pleasure in things you used to enjoy can be part of depression. Feeling numb can also have other explanations. A qualified health professional can help you understand what’s happening.`,
    },
    {
      question: "How do I know whether I’m feeling low or experiencing depression?",
      answer: `Duration, intensity and the effect on daily life all matter. Low mood or loss of interest most of the day, nearly every day, for two weeks or more is a reason to seek assessment. You can ask for support sooner, especially if things are getting worse.`,
    },
    {
      question: "Can I ask for help if I still get up and go to work?",
      answer: `Yes. You might meet every deadline and have little energy left to eat, see friends or look after yourself. What happens outside working hours is just as important to describe.`,
    },
    {
      question: "Why do I feel low when nothing bad has happened?",
      answer: `Low mood doesn’t always have an obvious trigger. You can start by describing what’s changed in your sleep, energy, interest or routine. If the change persists, a doctor can also explore possible physical causes.`,
    },
    {
      question: "How do I start therapy if I barely have the energy to talk?",
      answer: `You can begin with one part of your day, such as how hard it’s become to get out of bed. If talking feels tiring, bring a short note or ask for a pause. We can decide together what feels manageable.`,
    },
    {
      question: "Can I attend counselling if I’m taking antidepressants?",
      answer: `Yes, counselling can be part of care alongside medication. Your prescribing doctor is the right person to discuss side effects, changes to your dose or stopping medication. You can bring questions about everyday life and coping to counselling.`,
    },
    {
      question: "What is the difference between burnout and depression?",
      answer: `Burnout describes exhaustion, distance from work and reduced effectiveness linked to ongoing workplace stress. Depression can affect how you feel and function across different areas of life, including your ability to enjoy things. They can overlap. If low mood or loss of interest persists or is disrupting daily life, a health professional can help assess what is going on.`,
    },
    {
      question: "How can I support someone who seems depressed and doesn’t want to talk?",
      answer: `Name what you’ve noticed gently and give them room to answer. You could say, “You’ve seemed worn out lately. I’m here if you want company or want to talk.” Keep checking in, offer specific practical help and encourage professional support when they’re ready. If you think they’re in immediate danger, seek emergency help.`,
    },
    {
      question: "What should I do if I think I might hurt myself?",
      answer: `If you may act on these thoughts or can’t stay safe, call 112 in India or go to the nearest emergency department now. If possible, ask someone you trust to stay with you. For thoughts of self-harm without immediate danger, seek prompt professional support. Please don’t wait for an email reply or a counselling appointment.`,
    },
  ],
  "for-women": [
    {
      question: "What can I talk about in counselling for women?",
      answer: `You can bring questions about family expectations, relationships, work, caregiving, body image or becoming a parent. You can also talk about parts of your life that have little to do with being a woman.`,
    },
    {
      question: "How do I handle family pressure to get married?",
      answer: `It can help to separate two questions. What do you want for yourself? How much of that feels safe or useful to share with your family right now? We can explore both, including any practical consequences of disagreeing.`,
    },
    {
      question: "Can therapy help me decide whether I want children?",
      answer: `Counselling can give you space to explore the parts of each future that appeal to you and the parts you might grieve. We can consider your relationships, health, finances and hopes without assuming one choice is right for you.`,
    },
    {
      question: "Why do I feel guilty about going back to work after having a baby?",
      answer: `You may miss your child, want time at work and feel uneasy about care arrangements all at once. It can help to ask whether the guilt points to a specific need or to an expectation about what a good mother should want.`,
    },
    {
      question: "How do I ask my family to share the mental load at home?",
      answer: `Try naming the whole responsibility. Arranging a parent’s appointment might involve noticing it’s due, booking it, organising transport and following up. You can discuss who will take responsibility for the task from start to finish.`,
    },
    {
      question: "Can I talk about body image without making weight loss a goal?",
      answer: `Yes. We can talk about how you feel getting dressed, being photographed or eating with others, and how comments about appearance affect you. You decide what you’d like to feel more comfortable doing.`,
    },
    {
      question: "What if I depend on my family financially and can’t set the limits I want?",
      answer: `Financial dependence can affect which choices are realistic or safe. We can consider what’s possible now, where you might find support and what would need to change before a bigger decision becomes an option.`,
    },
  ],
  trauma: [
    {
      question: "Do I have to describe a traumatic experience in detail at my first session?",
      answer: `No. You can start with how life has been lately. For example, you might say, “Something happened a while ago and I’ve found it hard to trust people since.” You can leave the details for another time.`,
    },
    {
      question: "Can I seek counselling if I’m unsure whether what happened counts as trauma?",
      answer: `Yes. You don’t have to decide what to call an experience before talking about its effect on you. We can begin with what you’ve noticed and what you’d like support with now.`,
    },
    {
      question: "Why do I go quiet when someone raises their voice?",
      answer: `You might feel frightened, overwhelmed or unsure what it’s safe to say. Going quiet on its own doesn’t establish that you have experienced trauma. We can explore what happens in those moments without assuming a cause.`,
    },
    {
      question: "Is it too late to talk about something that happened years ago?",
      answer: `No. An experience from years ago can still feel relevant, especially when a new relationship, loss or life change brings it to mind. You can start with what prompted you to think about it now.`,
    },
    {
      question: "What if I don’t remember everything in order?",
      answer: `You can share what you remember and leave gaps where you’re unsure. We don’t need to fill them in or guess what happened. We can focus on the experiences you do recall and what you’re finding difficult today.`,
    },
    {
      question: "Can I ask to stop a conversation if I feel overwhelmed?",
      answer: `Yes. You can ask to pause, change the subject or take a moment to decide what you need. If finding words is hard when you’re overwhelmed, we can agree beforehand on a signal to pause.`,
    },
    {
      question: "Does seeking support after trauma mean I have PTSD?",
      answer: `No. People respond to difficult events in different ways. Post-traumatic stress disorder requires an assessment by a qualified professional. You can seek support for what’s affecting you without assuming a diagnosis.`,
    },
    {
      question:
        "What is the difference between trauma-informed counselling and treatment for PTSD?",
      answer: `Trauma-informed counselling describes how care is offered, with attention to safety, choice and how past experiences may affect you. PTSD treatment addresses symptoms of post-traumatic stress disorder through an individual assessment and an appropriate treatment plan. If you are seeking PTSD care, ask about the clinician’s training and the treatment options they offer.`,
    },
    {
      question: "What if the situation that hurt me is still happening?",
      answer: `Your immediate safety comes first. If you’re in danger in India, call 112 or seek emergency help nearby. If reaching out could put you at risk, consider when and where you can talk privately and safely.`,
    },
  ],
  "self-esteem": [
    {
      question: "What’s the difference between self-esteem and confidence?",
      answer: `Confidence often relates to a particular task. Self-esteem is how you value yourself as a person. You can trust your ability to do your job and still question your worth when someone is disappointed in you.`,
    },
    {
      question: "Why does one critical comment outweigh all the positive feedback?",
      answer: `A criticism may feel especially convincing if it touches a doubt you already have. We can look at the difference between “This part of my work needs changing” and “I’m no good at what I do.”`,
    },
    {
      question: "Why do I need someone else to approve even small decisions?",
      answer: `Sometimes asking for another opinion is a way to share the risk of getting something wrong. Notice whether you’re looking for information you don’t have or permission to choose what you already prefer.`,
    },
    {
      question: "Can low self-esteem affect my relationships?",
      answer: `It can influence how you interpret distance or disagreement. You might assume a friend’s short reply means you’ve upset them and apologise before knowing what happened. In counselling we can explore other possibilities, including what’s actually happening in the friendship.`,
    },
    {
      question: "How do I stop comparing myself with friends who seem ahead in life?",
      answer: `Start by naming what you envy about a particular milestone. A friend buying a home might bring up a wish for security, independence or recognition. Knowing which part matters to you can help you decide what you want to pursue.`,
    },
    {
      question: "Can I be kinder to myself and still take responsibility for mistakes?",
      answer: `Yes. You can name what went wrong, apologise where needed and make a plan to put it right. “I interrupted her twice and I want to listen more carefully” gives you something specific to work on.`,
    },
    {
      question: "What does counselling for low self-esteem involve?",
      answer: `We might start with a moment when you held back an opinion or dismissed a compliment. Together we can explore what you told yourself, where that standard came from and how you’d like to respond next time.`,
    },
    {
      question: "Why do I take feedback at work so personally?",
      answer: `Feedback can feel personal when a comment about your work touches a worry about your competence or belonging. Start by asking what specifically needs to change. A suggestion to clarify a slide gives you a next step, even if it brings up a much bigger fear.`,
    },
    {
      question: "Can I be good at my job and still feel like a fraud?",
      answer: `Yes. You can do your work well and still explain away successes as luck, preparation or other people being generous. Try asking what you contributed to one recent result and what you still want to learn. Both can be true at once.`,
    },
  ],
};

/* ──────────────  Echoes Journal  (/echoes)  ────────────── */
export const echoesFaqs: FAQItem[] = [
  {
    question: "Who writes the reflections on Echoes of Being?",
    answer: `Nidhi Kishore, a counselling psychologist based in Bengaluru, writes the reflections. They explore everyday experiences such as feeling unknown around people you love, missing a friendship or wondering where you belong.`,
  },
  {
    question: "Which reflection should I start with?",
    answer: `If you feel different around other people, start with “The One Who Only Comes Out When Everyone Has Gone Home”. If a friendship has changed, try “The Quiet Grief of Outgrowing a Friendship”. For questions about belonging, start with “The home you can carry with you”.`,
  },
  {
    question: "Can I read the articles without booking therapy?",
    answer: `Yes. The reflections are free to read. You can return to a piece whenever you like, whether or not you decide to start counselling.`,
  },
  {
    question: "Does recognising myself in an article mean I need therapy?",
    answer: `No. An article may give you words for an experience, but it can’t assess your circumstances. If a passage stays with you, consider what it reminds you of and whether you’d like to talk it through with someone.`,
  },
  {
    question: "Can I bring something I’ve read here into a session?",
    answer: `Yes. You can bring a line you recognised, one you disagreed with or a question the piece left you with. That can be easier than explaining a whole experience from the beginning.`,
  },
];

/* ──────────────  Reflections  (/echoes/[slug])  ────────────── */
export const reflectionFaqs: Record<string, FAQItem[]> = {
  "the-one-who-only-comes-out-when-everyone-has-gone-home": [
    {
      question: "Why do I feel most like myself when I’m alone?",
      answer: `Being alone may give you a break from thinking about how you’re coming across. Notice what changes when everyone leaves. Do you let yourself be quiet, change your mind, or finally admit that something upset you?`,
    },
    {
      question: "Am I being fake if I act differently around different people?",
      answer: `No. Different relationships can bring out different parts of you. A more useful question might be whether you feel free to disagree, be tired or ask for help with the people you’re closest to.`,
    },
    {
      question: "How do I let someone know me better without oversharing?",
      answer: `Choose one small thing you tend to edit out with someone you trust. You might tell a friend you’d prefer a quiet evening instead of agreeing to go out. You can decide how much more to share after seeing how that feels.`,
    },
  ],
  "the-quiet-grief-of-outgrowing-a-friendship": [
    {
      question: "Can you grieve a friendship that never officially ended?",
      answer: `Yes. You can miss a friendship while still exchanging birthday wishes and meeting occasionally. Sometimes what you’ve lost is the ease of calling someone in the middle of an ordinary day.`,
    },
    {
      question: "How do I know whether to reach out to an old friend?",
      answer: `Ask yourself what you’d like from the contact. You might want to reconnect, make an apology or simply tell them you miss them. Consider whether reaching out would respect their boundaries and how you’d feel if they didn’t reply.`,
    },
    {
      question: "What can I say to a friend I’ve drifted away from?",
      answer: `If contact is welcome, a simple invitation can leave room for an honest answer. “I walked past our old lunch place today and thought of you. Would you like to catch up sometime?” You can save the bigger conversation for later.`,
    },
  ],
  "the-home-you-can-carry-with-you": [
    {
      question: "Why am I homesick when moving away was my choice?",
      answer: `You can want the life you moved towards and miss the life you left. What you miss might be as ordinary as knowing who would be in the kitchen when you got home.`,
    },
    {
      question: "Can I miss a sense of home I’ve never really had?",
      answer: `Yes. You might long for something you’ve imagined or glimpsed in other people’s homes, such as a place to rest without having to explain yourself. Naming that wish can help you understand what home means to you.`,
    },
    {
      question: "How can I feel more at home in a new city?",
      answer: `Start with one detail that made a place feel familiar to you. It might be a language you heard often, a neighbour who knew your name or a shared meal. Which part could you bring into your week here?`,
    },
  ],
};

/* ──────────────  Terms and Conditions  (/terms)  ────────────── */
export const termsFaqs: FAQItem[] = [
  {
    question: "Can I book a counselling session for someone under 18?",
    answer: `No. Echoes of Being currently offers appointments to adults aged 18 and over. If you’re seeking help for a child or teenager, look for a professional who works with their age group.`,
  },
  {
    question: "Can I use my account to arrange therapy for another adult?",
    answer: `Each adult needs their own account to book online and must choose to take part voluntarily. You can send someone the practice details so they can ask questions and decide for themselves.`,
  },
  {
    question: "What if Nidhi has to cancel my appointment?",
    answer: `If Nidhi needs to cancel or reschedule, the practice will let you know as soon as possible and offer another time or a full refund.`,
  },
  {
    question: "Is Echoes of Being an emergency counselling service?",
    answer: `No. Echoes of Being provides scheduled appointments. If you’re in immediate danger in India, call 112 or go to the nearest emergency department. Please don’t wait for a reply from the practice.`,
  },
];

/* ──────────────  Privacy Policy  (/privacy)  ────────────── */
export const privacyFaqs: FAQItem[] = [
  {
    question: "What personal information does the online booking form collect?",
    answer: `The form asks for contact details, age, gender, pronouns, the type of appointment and some information about what brings you to counselling. A first email enquiry can be much shorter. You can save sensitive details for the session.`,
  },
  {
    question: "Will my family be told what I discuss in therapy?",
    answer: `For adult clients, family members don’t routinely receive session information. Sharing requires your written permission unless a safety, safeguarding or legal exception applies. You can discuss the limits of confidentiality with Nidhi before you begin.`,
  },
  {
    question: "Does Nidhi keep notes about counselling sessions?",
    answer: `Yes. Nidhi keeps confidential clinical notes about your work together. You can ask what goes into the notes, how they’re stored and how long the practice keeps them.`,
  },
  {
    question: "Does deleting my account delete my counselling records?",
    answer: `Deleting your website account removes your profile and sign-in details. If you attended sessions, the practice retains clinical records separately for the period explained in its Privacy Policy.`,
  },
  {
    question: "How do I ask about my data or correct a mistake?",
    answer: `Email echoesofbeing.co@gmail.com with a brief description of your request. If you’re asking about a sensitive record, you can first ask how to handle the request privately.`,
  },
];
