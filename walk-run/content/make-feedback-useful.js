window.FeedbackJourney = {
  title: "Make Feedback Useful",
  subtitle: "Walk and Run · from protected practice to confident use in work",
  version: "0.2.0",
  source: "Make-Feedback-Useful-Version-5.3.docx and the approved Make Feedback Useful Knowledge Asset",
  intro: "The aim is not more feedback. It is better judgement about when feedback is useful, clearer information when it is exchanged, and better decisions about what follows.",
  walk: {
    title: "Walk",
    strap: "Practise before you use it in work",
    purpose: "Walk gives you a protected, manageable opportunity to rehearse the thinking and behaviour involved in using feedback well. You can work with a realistic situation from your own job, try out a response privately, notice what could be misunderstood and refine your approach before you use it with a colleague.",
    value: "You can slow the situation down, try different ways of handling it and build familiarity without putting a real working relationship under unnecessary pressure. The practice should still feel relevant to the work you actually do.",
    choices: [
      {id:"judge",title:"Judge whether feedback would help",detail:"Separate what you know from what you are assuming. Decide whether to speak, wait, find out more, let it go or use another route."},
      {id:"give",title:"Give information clearly",detail:"Make a point specific and understandable, explain why it matters where useful, and leave room for the other person's perspective."},
      {id:"receive",title:"Understand and evaluate feedback",detail:"Hear the point, clarify what is meant, consider the source and evidence, then decide what deserves action."},
      {id:"seek",title:"Seek a useful perspective",detail:"Choose someone who can know about the work and ask a focused question that makes useful information easier to provide."}
    ],
    situations: {
      own: "Use a recent or anticipated moment from your own work. It might involve a handover, shared task, meeting, presentation, decision, customer interaction or recurring working relationship.",
      sample: "A handover does not make clear what is complete and what is still open. You spend time rechecking work and one outstanding action is picked up late. You have useful information for the colleague who prepared the handover, but you are not sure how to raise it.",
      sharedPicture: "A colleague changes a piece of shared work shortly before it is due, creating rework for you. You raise the late change. They explain that new information only became available that morning and acting earlier would have meant using information they knew was incomplete. The disruption you experienced is real, but your first explanation for why it happened was incomplete."
    },
    practice: {
      judge: {
        task:"Rehearse the decision before deciding what to say. Use your own situation or the example you selected. You are not committing to a conversation.",
        prompts:["What actually happened? What did you directly see, hear or experience?","What are you interpreting, and what might you be assuming about the other person's intent?","Why does this matter? Is there a useful purpose beyond relieving irritation?","Do you have enough information and a perspective that is relevant?","Is this proportionate and suitable for ordinary colleague dialogue? Is the timing and route appropriate?"],
        decisions:["Raise a clear, proportionate point","Wait for a better moment","Find out more before deciding","Let it go because feedback would not help","Use another route or seek appropriate support"]
      },
      give: {
        task:"Rehearse a short point that would help the other person understand what happened and why it matters. It does not need to be a formal conversation or a complete script.",
        prompts:["What happened? Identify the specific moment, task or piece of work.","What did the person do, or what was missing? Describe what you could actually observe.","What effect did it have on you, the work or others? Own this as an observed or experienced effect; do not claim to know intent.","Why does it matter, if that is not already clear? What would be useful next?","What might the other person know that you do not? How could you leave room for their perspective?"],
        example:"When the handover did not show what was still open, I rechecked work that was already done and missed the outstanding action until later. Next time, can you flag what is complete and what still needs attention?",
        reinforcingExample:"Flagging the open action at the start meant I knew exactly where to pick up. That tells the colleague what was worth repeating, rather than offering only a general “thanks”.",
        test:["Could the other person understand what happened?","Could they understand the effect and why it matters?","Could they explain the point back in their own words? Agreement is not the test.","Have I kept observation separate from assumptions about intent?","Is the point proportionate, and does it leave room for the other person's information?"]
      },
      receive: {
        task:"Rehearse how you would respond if feedback arrived unexpectedly or was difficult to hear. Your first job is to understand the point, not to agree or disagree immediately.",
        prompts:["Hear the whole point before responding. What is the person actually saying?","If something is unclear, what could you ask them to explain or illustrate?","What appears to be direct observation, and what is interpretation?","Does this person have a useful perspective on this issue? What context or other evidence might be missing?","What could you continue, adjust, test, investigate further or leave unchanged? Is this a decision you need to make now?"],
        example:"A colleague says that your handover was difficult to use. Before explaining why it was written that way, you ask which part was unclear and what they needed to know. Their answer helps you distinguish a genuine omission from information they had not seen."
      },
      seek: {
        task:"Prepare a request for a perspective you genuinely need. Avoid asking someone to comment on everything or simply reassure you.",
        prompts:["What specific part of your work do you want to understand better?","Who has actually seen, used or experienced that part of the work, and can they offer a relevant perspective?","What focused question would make it easier for them to give useful information?","Would it help to ask them in advance to notice one specific aspect of an upcoming task? This is optional, not a requirement.","How will you consider the answer rather than automatically accepting it?"],
        examples:["After a handover or shared task: “Was anything unclear about what was done, what was still open or what needed attention first?”","When somebody has used your work: “What, if anything, made this harder to use than it needed to be?”"]
      }
    },
    reflection: {
      title:"Review your rehearsal",
      prompts:["What did you notice when you slowed the situation down?","What part of your first response would you keep? What would you change?","What could the other person add, challenge or misunderstand?","What would help you recognise whether the point had been understood?","What, if anything, do you want to try in a real situation?"]
    },
    handoff:"Walk is useful when it helps you prepare, rehearse or refine. It is not a compulsory gate. If you already feel ready and a suitable moment arises, you can move into Run. You can also return to Walk whenever further practice would help."
  },
  run: {
    title:"Run",
    strap:"Use feedback in meaningful real work",
    purpose:"Run begins when you use the capability in genuine work. Start with a manageable moment that matters. Then learn from what happens, adjust or retain what worked, and use the approach again when other useful situations arise.",
    application: {
      task:"Choose a genuine, manageable “moment that matters” connected to the situation or focus you have been developing. Use the relevant approach in normal work. If the situation is already happening, use the simplest useful checks rather than trying to complete a preparation exercise.",
      routes:{
        judge:["What do I actually know?","Would feedback genuinely help?","Does this need saying now? If not, get more information, wait, let it go or use another route."],
        give:["Make the smallest clear point that is useful.","Describe what happened and the effect it had. Explain why it matters where useful.","Allow the other person to add information or disagree. Do not force a discussion."],
        receive:["Hear the whole point.","If something is unclear, ask what the person means or ask for an example.","Notice your first reaction without treating it as the verdict. You can decide what to do later."],
        seek:["Choose someone who has relevant knowledge or experience.","Ask a specific question that is easy to answer.","If useful, ask in advance for them to notice one aspect of upcoming work; this is optional."]
      },
      return:"Put the guide down and use the approach in work. Return afterwards, whether you gave feedback, received or sought it, decided not to give it, used only part of the approach or recognised the moment only afterwards. You do not need a successful outcome before reflecting. If no suitable opportunity arises, wait for one; do not manufacture an experience."
    },
    reflection:{
      title:"What did the experience teach you?",
      common:["What happened? What did you do, or decide not to do?","What did you learn? What new information appeared?","What will you keep or change next time?"],
      give:["Did the point land? This means the other person understood what you were raising and why it mattered; it does not mean they agreed.","Did their response add information or change your understanding?","Looking back, was giving the feedback the right judgement?"],
      receive:["What did the feedback help you understand?","What appeared to be direct observation and what was interpretation? Was anything vague or missing important context?","Did the person have a perspective that was useful for this issue? What, if anything, will you continue, adjust, test, investigate further or leave unchanged?"],
      seek:["Did you choose someone who could offer a relevant perspective?","Was your question specific enough to produce useful information?","What did the answer help you understand, and what still needs checking?"],
      judge:["Was deciding not to give feedback good judgement, or might you have been avoiding a useful conversation?","Is anything still unresolved? What would make it worth revisiting — stronger evidence, a repeated pattern, better timing or another route?"],
      noUse:"If a situation arose but you did not use the approach, consider what got in the way and what could help you recognise or handle a similar moment next time. If no suitable situation has arisen, return to application when a genuine opportunity appears."
    },
    normalWork:{
      title:"Build consistency in normal work",
      guidance:["Keep your chosen situation or pattern in view, but stay open to other useful feedback moments.","You do not need equal amounts of giving and receiving. Practise the aspect you want to improve while learning from other useful exchanges too.","Sometimes the most skilful action is to seek a perspective, give feedback, understand feedback that arrives without warning, or decide not to use feedback.","Do not repeatedly ask the same person for feedback unless you have both agreed that they are supporting your development.","Repeat before you stretch. After one successful attempt, handling a similar situation more consistently may be the most useful next step. Harder is not automatically better.","As experience grows, use the approach in situations with more ambiguity, disagreement, sensitivity or consequence only when the issue remains suitable for ordinary colleague dialogue and the risk is reasonable."],
      quickReview:["What happened?","What did I learn?","What will I keep or change next time?"],
      reminder:"A check-in after roughly two weeks is a useful prompt, not a completion deadline. A reminder creates a cue, not protected time. You may need longer if suitable feedback situations arise infrequently. At the check-in, decide whether you have enough experience to notice a pattern; if not, choose another check-in time and continue using the approach when it helps."
    },
    pattern:{
      title:"Look across your experience",
      prompts:["Across the situations that genuinely occurred, what is becoming more consistent or natural?","Where do you still miss an opportunity or fall back into your usual response?","Where have you adapted the approach to suit the situation — for example, using a brief clarification rather than a prepared conversation?","What helped you judge what was needed?","What conditions make this harder — disagreement, time pressure, status differences, uncertainty, relationship sensitivity or incomplete information?"],
      transition:"As you build experience, some situations may still deserve deliberate preparation while others need only a brief comment, question or pause. The useful question becomes less “Did I follow the structure?” and more “What did this situation need from me?”"
    },
    change:{
      title:"What has changed?",
      behaviours:[
        "Before I give feedback, I pause to separate what I know from what I am assuming and decide whether it is worth raising.",
        "When I give feedback, I use a specific example, make the point clear and explain why it matters where useful.",
        "When I receive feedback, I make sure I understand what the person means before deciding whether I agree or what to do.",
        "When I need another perspective, I seek feedback from someone who can know and ask about a specific area.",
        "After feedback, I think about what it means and decide whether to continue, adjust, test, investigate further or do nothing."
      ],
      scale:["Rarely","Sometimes","Usually","Consistently"],
      instructions:"With what you understand now, consider how you handled feedback before starting and how you handle it now. Make both judgements from your current perspective. Leave a behaviour blank if you have too little relevant experience to judge it. These are reflective judgements, not objective measures of competence. Similar or lower ratings may reflect clearer understanding; use examples from your work to explain your judgement.",
      evidenceExamples:["You understood something better or avoided an assumption.","You made a point more clearly or sought a more useful perspective.","You delayed an unhelpful defensive response, reinforced something that worked, or appropriately decided not to give feedback."],
      evidence:["What, if anything, has changed in how you handle feedback? What remains difficult or inconsistent?","Which examples support your judgement? Consider where the approach helped and where you missed it, used only part of it or found that it did not resolve the problem.","What difference did that make to the work or people involved?"]
    },
    next:{
      title:"Decide what would help now",
      options:[
        {id:"repeat",title:"Repeat",detail:"Keep practising the same thing until it becomes more consistent."},
        {id:"broaden",title:"Broaden",detail:"Use the capability in a wider range of ordinary feedback situations."},
        {id:"stretch",title:"Stretch",detail:"Use it in a more demanding situation with greater ambiguity, disagreement, sensitivity or consequence, while the issue is still suitable for ordinary colleague dialogue."},
        {id:"return",title:"Return to an earlier section",detail:"Work deliberately on one part of the capability that still needs attention."},
        {id:"related",title:"Strengthen a related capability",detail:"For example listening, questioning, assertiveness or handling disagreement."},
        {id:"maintain",title:"Maintain or stop for now",detail:"Your current capability is sufficient for your present need. Continue using it normally and return to deliberate development if the need changes."}
      ],
      review:"If you are continuing deliberate development, schedule a brief review for a few weeks from now, allowing time for further use. Add the aspect you want to strengthen and ask: What have I actually been doing? What is becoming more consistent, and what still needs attention? What will I continue or adjust next?"
    }
  },
  jobAid:{
    title:"Feedback Job Aid",
    giving:[
      {heading:"Step back",text:"What actually happened? What might I be assuming? Is this worth raising? Is this the right time and route?"},
      {heading:"Make the point clear",text:"Describe what happened and the effect it had. Explain why it matters where useful. Be clear enough for the other person to understand the point."},
      {heading:"Respond to what happens",text:"They may take it in, add information or disagree. Listen where there is something useful to understand. Do not force a discussion."}
    ],
    receiving:[
      {heading:"Listen and clarify",text:"Hear the whole point. If something is unclear, ask what the person means or ask for an example. You do not need to agree immediately."},
      {heading:"Think about the information",text:"What appears to be observation and what is interpretation? Does this person have a useful perspective? Does other evidence support or challenge it? Do you need time before deciding?"},
      {heading:"Decide",text:"Continue something? Adjust something? Test a change? Find out more? Take no action?"}
    ],
    seeking:"What specific area do you want to understand, and who has actually seen, used or experienced it? Ask a focused question that is easy to answer.",
    after:["What happened?","What did I learn?","What will I keep or change next time?"],
    boundary:"This guide is about ordinary workplace feedback between colleagues. Formal performance, conduct, safety, harassment, discrimination, grievance or other serious matters may require a manager, HR, safety or another organisational process rather than direct peer feedback. You can describe an effect you experienced and make a reasonable request, but feedback does not make you responsible for fixing a wider problem outside your authority. Do not take unnecessary interpersonal or career risk."
  }
};