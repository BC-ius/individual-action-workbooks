window.FeedbackJourney = {
  title: "Make Feedback Useful",
  subtitle: "Walk and Run · from first use to confident judgement",
  version: "0.1.0",
  intro: "You have explored what useful feedback involves. The next step is to use it in ordinary work, learn from what happens and become more confident in deciding when feedback will help.",
  reasonPrompt: "Keep in view the difference you wanted to make when you began this guide. You can change your focus as you learn more.",
  walk: {
    title: "Walk",
    strap: "Build your ability to use feedback well",
    purpose: "Walk is where you begin using the approach deliberately. Start with genuine, manageable situations and give yourself room to notice what happens. You do not need to master every aspect before you begin.",
    transition: "Carry forward the feedback situation or pattern you identified earlier, and the difference you hoped better use of feedback would make. You do not need to repeat the earlier reflection.",
    focus: {
      title: "Choose a useful starting focus",
      task: "Choose the aspect that would make the most useful difference in your next few feedback situations. You can change focus as you gain experience.",
      options: [
        {id:"notice", title:"Notice when feedback would help", detail:"Recognise a contribution worth reinforcing, a useful improvement, or a situation where feedback is unnecessary or another route is better."},
        {id:"clear", title:"Make the point clear", detail:"Use a specific example and explain what difference it made. Use Situation–Behaviour–Impact when it helps you organise the message."},
        {id:"receive", title:"Understand feedback before judging it", detail:"Listen, clarify what the person means, consider the evidence and decide what the information warrants. Receiving does not mean automatic agreement."},
        {id:"seek", title:"Seek a useful perspective", detail:"Choose someone who has actually seen, used or experienced the relevant work. Ask a focused question rather than a general request for feedback."}
      ]
    },
    opportunity: {
      title:"Find a genuine opportunity",
      task:"In normal work, look for a worthwhile and manageable opportunity connected to your focus. Do not invent a conversation or create a feedback quota.",
      prompts:[
        "What happened, or what work is coming up?",
        "Would feedback genuinely help the person, the shared work or your own understanding?",
        "Do I have enough direct knowledge to contribute, or is there someone better placed?",
        "Is this suitable for ordinary colleague dialogue, and is the timing reasonably safe?",
        "If not now, what would make it appropriate—or is another route better?"
      ],
      support:"A straightforward reinforcing comment may be a useful first attempt: identify what the colleague did and why it helped. As you gain experience, notice specific, low-consequence improvements that could help shared work. Choose what is genuinely manageable for you; positive feedback is not automatically easier for everyone."
    },
    prepare: {
      title:"Prepare only as much as the situation needs",
      task:"Before a planned exchange, take a moment to separate what you know from what you are assuming. A brief comment may need very little preparation.",
      giving:[
        "Situation — which moment, task or piece of work are you referring to?",
        "Behaviour — what did the person actually do? Keep this observable and specific.",
        "Impact — what difference did it make, or what effect did you experience?"
      ],
      receiving:[
        "Hear the whole point before responding. Ask what the person means or for an example if something is unclear.",
        "Separate observation from interpretation. Consider whether the person has a useful perspective and whether other evidence supports or challenges the point.",
        "Decide what to continue, adjust, test, clarify, investigate further or leave unchanged. You do not have to decide immediately."
      ],
      seeking:"Choose a person with relevant knowledge or experience and ask about something specific. For example: “Was anything unclear about what was done, what was still open or what needed attention first?”"
    },
    apply: {
      title:"Use it in real work",
      task:"Put the guide down and use the relevant approach in a genuine situation. Start with a manageable opportunity. A decision not to give feedback can also be a valid application when it reflects sound judgement.",
      guidance:[
        "If giving feedback, make the point clearly and proportionately. Explain why it matters where useful, then allow the other person to add context or disagree.",
        "If receiving feedback, focus first on understanding what is being communicated. You can evaluate it before deciding what to do.",
        "If seeking feedback, ask a focused question of someone who can know the relevant work.",
        "If the issue involves serious conduct, safety, harassment, discrimination, grievance or formal performance matters, use the appropriate organisational route rather than treating it as ordinary peer feedback."
      ],
      returnCue:"Return after the situation, when you have enough distance to think about what happened. If no suitable opportunity has arisen, wait for one; do not manufacture an experience to complete the guide."
    },
    reflect: {
      title:"What did the experience teach you?",
      task:"Think through the prompts that fit what happened. Record only the conclusion you want to carry forward; writing is optional.",
      questions:[
        "What happened, and what did I do—or decide not to do?",
        "What did I learn about the situation or the other person's perspective?",
        "What did I expect the response to be, and what actually happened?",
        "Was my judgement about whether and how to use feedback sound?",
        "What will I keep, change or notice next time?"
      ],
      noOpportunity:"If no suitable situation arose, return to choosing an opportunity and allow more time. If one arose but you did not use the approach, consider what got in the way and what might help next time."
    },
    handoff:"Walk is not a test that you pass. When you have made a start and can identify what you want to practise further, move into Run. You may continue improving the same approach during early Run."
  },
  run: {
    title:"Run",
    strap:"Make useful feedback part of normal work",
    purpose:"Run shifts the emphasis towards using feedback appropriately and consistently in the flow of work. The aim is not to hold more formal feedback conversations. It is to recognise when an exchange would help, handle it well and use what you learn.",
    loop:["Notice","Judge whether it would help","Exchange or seek useful information","Decide what to do","Learn and adapt"],
    guidance:[
      {title:"Repeat before you stretch", text:"After one useful attempt, the next step may be to handle a similar situation more consistently. Harder is not automatically better."},
      {title:"Broaden when it makes sense", text:"Use the approach across different ordinary work situations, colleagues or types of feedback. You do not need equal amounts of giving, receiving and seeking."},
      {title:"Increase challenge carefully", text:"As your judgement develops, you may handle greater ambiguity, disagreement or sensitivity—but only where the issue remains suitable for ordinary colleague dialogue and the risk is reasonable."},
      {title:"Use less scaffolding when ready", text:"You may no longer need to think through every part of a structure. What matters is retaining the underlying judgement: purpose, evidence, clarity, dialogue and an appropriate response."},
      {title:"Recognise when not to give feedback", text:"Not every imperfection needs a comment. A decision to wait, gather information, let something go or use another route may be the most useful response."}
    ],
    cycleTask:"When a feedback situation matters, take a short pause afterwards. You do not need to record every use. Select experiences that reveal something worth learning.",
    application:{title:"Use feedback in the flow of work",task:"Continue using feedback selectively in genuine situations. You do not need to create opportunities, have equal experience of giving and receiving, or keep a record of every use.",steps:["Notice when an exchange of feedback would genuinely help. It may be giving, receiving, seeking or deciding not to give feedback.","Use the approach in a way that fits the situation. A brief comment, clarification or focused question may be enough.","After a situation that mattered, pause briefly: what happened, what did you learn and what will you keep or adjust?","Repeat in normal work. Build a pattern across several genuine situations before judging consistency or deliberately stretching the challenge."],return:"Return when you have enough experience to notice a pattern. If opportunities have been limited, keep using the approach where it helps and review later. Do not manufacture feedback situations to finish the guide."},
    reviewQuestions:[
      "What is becoming more consistent or natural?",
      "Where do I still miss an opportunity, make assumptions or fall back into my usual response?",
      "How well do I judge when feedback is worthwhile and appropriate?",
      "How clearly do I communicate or understand the information?",
      "How well do I decide what to do with it?",
      "What will I keep or adjust in the next genuine situation?"
    ],
    evidence:[
      "A contribution worth reinforcing was noticed and recognised specifically.",
      "A point was made more clearly, with a specific example and a relevant effect.",
      "A response or different perspective was understood rather than immediately dismissed.",
      "A more useful source was chosen and asked a focused question.",
      "An assumption was checked, a decision was adjusted or an appropriate decision not to act was made.",
      "A change helped shared work—or revealed a problem that required another route."
    ],
    evaluation: {
      title:"Look at what has changed",
      task:"Use examples across your actual experience. This is your reflective judgement, not an objective competence assessment.",
      questions:[
        "What have I actually used—repeatedly, occasionally, partially or not yet?",
        "What, if anything, has changed in how I notice, judge, give, receive or seek feedback?",
        "Which real situations support that judgement?",
        "What remains difficult, inconsistent or dependent on the circumstances?",
        "What difference, if any, did my actions make to the work or people involved?",
        "What is still uncertain, outside my control or better addressed through another route?"
      ],
      caution:"A pleasant exchange or immediate agreement does not prove that feedback was useful. A disappointing outcome does not by itself prove that your approach was poor. Distinguish what you did, what happened and what you can reasonably conclude."
    },
    next: {
      title:"Decide what would help now",
      options:[
        "Repeat — keep practising the same aspect until it becomes more consistent.",
        "Broaden — use the capability in a wider range of ordinary feedback situations.",
        "Stretch — handle a more demanding situation where direct colleague dialogue remains appropriate and safe.",
        "Return — work deliberately on an earlier part of the approach.",
        "Strengthen a related capability — for example listening, questioning, assertiveness or handling disagreement.",
        "Maintain or stop for now — my current capability is sufficient for my present need. Continue using it normally and return if the need changes."
      ]
    }
  },
  jobAid: {
    title:"Feedback Job Aid",
    giving:[
      {heading:"Step back",text:"What actually happened? What might I be assuming? Is this worth raising? Is this the right time and route?"},
      {heading:"Make the point clear — SBI",text:"Situation: which moment or task? Behaviour: what did the person do? Impact: what difference did it make?"},
      {heading:"Take it forward where appropriate",text:"Invite their perspective, request or suggest a change, or reinforce what worked. Listen and adapt as needed. A brief comment may be enough."}
    ],
    receiving:[
      {heading:"Understand",text:"Hear what the person is actually saying before judging it."},
      {heading:"Clarify",text:"Ask for examples, meaning or expectations where something is unclear."},
      {heading:"Evaluate",text:"Consider observations, interpretations, other evidence and relevant expectations."},
      {heading:"Respond appropriately",text:"Decide what to continue, adjust, clarify, investigate or agree to do next."}
    ],
    seeking:"What specific area do I want to understand, and who has actually seen, used or experienced it? Ask a focused question that is easy to answer."
  }
};