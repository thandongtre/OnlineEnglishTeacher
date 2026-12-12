"use client";

import { useEffect, useMemo, useState } from "react";
import { LESSON_CONTENT } from "./lesson-content";

type Track = "CEFR" | "IELTS" | "TOEIC";
type SkillName = "Listening" | "Speaking" | "Reading" | "Writing";
type Lesson = { title: string; goal: string; context: string; listening: string; speaking: string; reading: string; writing: string; language: string; vocabulary: string[]; deliverable: string; checklist: string[]; warmup: string; model: string; challenge: string; review: string[]; skillActivities: Record<SkillName,string[]>; audioScript:string; dialogue:string; readingText:string; writingModel:string; quizQuestion:string; quizOptions:string[]; quizCorrect:number; quizWhy:string; };

const topics: Record<Track, string[]> = {
  CEFR: ["Personal identity and introductions","Daily routines and time management","People, places and relationships","Food, shopping and services","Travel, directions and experiences","Health, lifestyle and wellbeing","Education, work and technology","Culture, media and the environment","Ideas, evidence and problem-solving","Independent communication project"],
  IELTS: ["Everyday life and personal experience","Education and lifelong learning","Work, careers and the modern economy","Cities, transport and infrastructure","Health, sport and public policy","Technology, media and communication","Environment, energy and climate","Culture, tourism and globalisation","Society, equality and social change","Full skills integration and timed practice"],
  TOEIC: ["Workplace introductions and office routines","Appointments, schedules and travel","Customer service and retail","Telephone calls and announcements","Meetings, presentations and teamwork","Recruitment, training and human resources","Orders, invoices and business transactions","Facilities, maintenance and logistics","Reports, policies and project updates","Integrated workplace communication test"]
};

const cefrGoals: Record<string,string> = {
 A1:"Understand and use familiar everyday expressions; exchange basic personal information with support.",
 A2:"Handle routine exchanges about familiar matters; describe background, immediate needs and simple events.",
 B1:"Understand the main points of clear standard input; deal with most familiar situations and produce connected text.",
 B2:"Interact with fluency and spontaneity; explain viewpoints and develop clear, detailed arguments.",
 C1:"Use language flexibly and effectively for social, academic and professional purposes; organise complex discourse.",
 C2:"Understand virtually everything heard or read; express fine shades of meaning precisely and spontaneously."
};
const bandGoals: Record<string,string> = {
 "4.0":"Limited competence in familiar situations; build reliable basic comprehension and clear simple messages.",
 "4.5":"Strengthen basic range, reduce frequent breakdowns and extend answers with relevant detail.",
 "5.0":"Develop partial but functional communication; explain familiar ideas and support simple opinions.",
 "5.5":"Improve consistency, paragraph control, listening for detail and extended speaking.",
 "6.0":"Use reasonably complex language in familiar contexts; improve accuracy, coherence and task coverage.",
 "6.5":"Extend flexibility and precision; handle less familiar topics and develop better-supported arguments.",
 "7.0":"Communicate effectively with occasional inaccuracies; handle complex language and detailed reasoning.",
 "7.5":"Increase control, nuance and consistency across unfamiliar and abstract topics.",
 "8.0":"Demonstrate very good command; manage complex detailed argument with only occasional unsystematic errors.",
 "8.5":"Refine precision, flexibility and natural control in demanding contexts.",
 "9.0":"Aim for fully operational command: accurate, fluent, appropriate and complete understanding."
};
const toeicGoals: Record<string,string> = {
 "250":"Build survival-level workplace vocabulary, short-message comprehension and simple sentence production.",
 "300":"Understand predictable office language and communicate basic information with support.",
 "350":"Improve recognition of common workplace expressions, short notices and routine exchanges.",
 "400":"Handle familiar workplace tasks; strengthen accuracy in short conversations and messages.",
 "450":"Follow routine instructions and identify key details in common business contexts.",
 "500":"Understand straightforward workplace communication and produce clear short responses.",
 "550":"Improve inference, paraphrase recognition and control of routine professional writing.",
 "600":"Handle common business interactions with growing independence and accuracy.",
 "650":"Process longer workplace messages and explain routine problems and solutions.",
 "700":"Understand varied workplace texts and participate effectively in meetings and service situations.",
 "750":"Manage denser information, implied meaning and more complex professional communication.",
 "800":"Use precise business language and connect information across multiple sources.",
 "850":"Handle complex workplace discourse, nuanced requests and detailed written communication.",
 "900":"Demonstrate strong command across varied professional contexts and demanding test items.",
 "950":"Refine speed, inference, collocations and accuracy on complex items.",
 "990":"Target near-ceiling performance with highly accurate, efficient processing and precise communication."
};

const cefrLevels = ["A1","A2","B1","B2","C1","C2"];
const ieltsLevels = ["4.0","4.5","5.0","5.5","6.0","6.5","7.0","7.5","8.0","8.5","9.0"];
const toeicLevels = ["250","300","350","400","450","500","550","600","650","700","750","800","850","900","950","990"];
const vocabByStage: Record<string,string[]> = {
 A1:["introduce","usually","near","prefer","because","first","family","schedule"],
 A2:["appointment","available","comfortable","suggest","improve","although","journey","service"],
 B1:["experience","opportunity","reliable","environment","influence","benefit","challenge","solution"],
 B2:["perspective","significant","contribute","consequence","whereas","evidence","allocate","sustainable"],
 C1:["compelling","ambiguous","underlying","substantiate","feasible","scrutiny","convey","implication"],
 C2:["connotation","pragmatic","pervasive","mitigate","juxtapose","unequivocal","intricate","discrepancy"]
};
const ieltsVocab=["academic","trend","proportion","fluctuate","significant","whereas","coherent","evaluate"];
const toeicVocab=["agenda","deadline","invoice","shipment","reservation","candidate","maintenance","procedure"];

function levelGoal(track:Track, level:string) {
 return track==="CEFR" ? cefrGoals[level] : track==="IELTS" ? bandGoals[level] : toeicGoals[level];
}
function vocabulary(track:Track, level:string) {
 if(track==="IELTS") return ieltsVocab;
 if(track==="TOEIC") return toeicVocab;
 return vocabByStage[level] || vocabByStage.A1;
}
const warmups = [
 "Before you begin, write five words you already know about this topic. Sort them into people, actions, places and ideas. Predict two questions you expect to answer.",
 "Study the title and context. Write one personal connection, one question and one prediction. Read the task instructions and underline the action verbs.",
 "Create a 60-second mind map. Group related vocabulary, mark one word you cannot explain yet and prepare a simple definition in English.",
 "Review yesterday's language. Retrieve three expressions from memory, use each in a new sentence and identify one pronunciation or spelling challenge.",
 "Set a measurable target for this lesson: information to identify, speaking time, reading evidence and writing length."
];
const models = [
 "Model response frame: In my experience, ____. The main reason is ____. For example, ____. This means that ____.",
 "Model response frame: The message is mainly about ____. The speaker first ____, then ____. The most important detail is ____ because ____.",
 "Model response frame: The text suggests that ____. This is supported by the detail ____. A reasonable conclusion is ____.",
 "Model response frame: Dear ____, I am writing to ____. First, ____. In addition, ____. Please let me know ____. Kind regards, ____.",
 "Model response frame: Although ____ may be beneficial, ____ should also be considered. On balance, the evidence indicates that ____."
];
const challenges = [
 "Extension: repeat the task with a different audience and a different level of formality. Explain what you changed and why.",
 "Extension: complete the task under a time limit, then repeat it without notes. Compare accuracy, fluency and completeness.",
 "Extension: identify an opposing viewpoint, respond respectfully and support your position with a concrete example.",
 "Extension: paraphrase the key message in three different ways without changing its meaning.",
 "Extension: combine information from two sources and produce one concise, well-supported conclusion."
];
const activityBank: Record<SkillName,string[]> = {
 Listening: [
  "Preview the topic and predict five words or phrases you may hear.",
  "Listen once without pausing. Write the overall topic and the speaker's main purpose.",
  "Listen again and note the people, place, time and situation.",
  "Capture names, dates, prices, quantities or other precise details.",
  "Listen for sequence markers such as first, afterwards, meanwhile and finally.",
  "Notice paraphrases: identify where the speaker expresses an idea using different words.",
  "Infer the speaker's attitude from emphasis, hesitation and word choice.",
  "Replay a difficult section and write down the phrase you could not recognise.",
  "Compare your notes with the main message and correct missing or inaccurate details.",
  "Give a 30-second oral summary without reading your notes."
 ],
 Speaking: [
  "Warm up by saying the key vocabulary aloud and checking syllable stress.",
  "Shadow a model sentence: listen, pause, repeat and imitate natural rhythm.",
  "Give a direct answer to the topic question in one clear opening sentence.",
  "Extend the answer with a reason, explanation or relevant detail.",
  "Add a specific example from personal, study or work experience.",
  "Use at least three target expressions naturally, not as a memorised list.",
  "Answer two follow-up questions without preparing a full script.",
  "Repeat the response with clearer linking and fewer unnecessary pauses.",
  "Record or perform the response and review clarity, pace, grammar and pronunciation.",
  "Deliver a final response suited to the audience, purpose and required time."
 ],
 Reading: [
  "Preview the title, headings and layout; predict the text's purpose and audience.",
  "Skim the whole text and write its central idea in one sentence.",
  "Scan for names, dates, numbers, examples and other requested details.",
  "Underline topic sentences and identify how each paragraph develops the topic.",
  "Use surrounding clues to infer the meaning of unfamiliar vocabulary.",
  "Track pronouns and reference words to identify what they refer to.",
  "Separate the writer's claim, supporting evidence and illustrative examples.",
  "Make one inference and point to the exact words that support it.",
  "Answer comprehension questions and record the evidence for each answer.",
  "Summarise the text in your own words and suggest an appropriate title."
 ],
 Writing: [
  "Analyse the task: underline the topic, audience, purpose and required output.",
  "Brainstorm relevant ideas and select the strongest details for the reader.",
  "Create a short outline with a clear beginning, development and ending.",
  "Write a focused opening or topic sentence that answers the task directly.",
  "Develop each main point with an explanation, example or supporting detail.",
  "Use linking expressions to show sequence, contrast, cause or consequence.",
  "Choose vocabulary that is accurate, natural and appropriate to the register.",
  "Edit sentence structure, verb forms, articles, prepositions and punctuation.",
  "Check paragraph unity, cohesion, task coverage and word count or length target.",
  "Produce a final version and list two improvements for your next piece of writing."
 ]
};

const reviewItems = [
 "I can state the main idea without copying a full sentence.",
 "I can identify at least three supporting details and explain why they matter.",
 "I can use the target vocabulary accurately in a new context.",
 "I can produce a clear spoken response with an opening, development and ending.",
 "I can revise my written work for meaning, grammar, vocabulary and organisation."
];

function getCoreMaterial(track:Track,index:number,stage:string,level:string) {
 const core=LESSON_CONTENT[track][index];
 const stageGuide:Record<string,string>={A1:"Use short, clear sentences and familiar words. Pause after each idea.",A2:"Connect ideas with because, but, so, first and then.",B1:"Develop answers with a reason, a relevant detail and a specific example.",B2:"Compare alternatives, explain consequences and support your position with evidence.",C1:"Use precise vocabulary, qualify claims and maintain an appropriate register.",C2:"Express subtle distinctions economically; adapt tone, emphasis and wording to audience and purpose."};
 const guide=stageGuide[stage] || stageGuide.B1;
 const extension=stage==="A1"||stage==="A2"?" Focus on familiar words, names, numbers and the main action.":stage==="B1"||stage==="B2"?" Listen for paraphrase, sequence markers, reasons and examples.":" Analyse implied meaning, speaker stance, qualification and the relationship between claims.";
 return {audioScript:core.audio+extension,dialogue:core.dialogue+"\n\nPractice: change roles, replace the details with your own, then repeat without reading.",readingText:core.reading+"\n\nReading focus: "+guide,writingModel:core.model+"\n\nLevel target ("+level+"): "+guide,quizQuestion:core.question,quizOptions:core.choices,quizCorrect:core.answer,quizWhy:core.explanation+" "+guide};
}

function makeLessons(track:Track, level:string):Lesson[] {
 const stage = track==="CEFR" ? level : track==="IELTS" ? (Number(level)>=8?"C1":Number(level)>=6.5?"B2":Number(level)>=5?"B1":"A2") : (Number(level)>=800?"C1":Number(level)>=600?"B2":Number(level)>=400?"B1":"A2");
 const vocab = vocabulary(track,level);
 return topics[track].map((topic,i)=>{
  const n=i+1;
  const difficulty = track==="CEFR" ? level : track==="IELTS" ? `IELTS ${level}` : `TOEIC target ${level}`;
  const exam = track==="IELTS" ? "Use IELTS-style academic/general topics; this is practice, not an official test." : track==="TOEIC" ? "Use workplace English. TOEIC Listening & Reading and TOEIC Speaking & Writing are separate test programmes." : "Use real-life communicative tasks and CEFR can-do outcomes.";
  const outputTarget = stage==="A1" ? "Target: short phrases and 4–6 simple sentences; use familiar words and clear pauses." : stage==="A2" ? "Target: a short connected message with basic linking words and understandable detail." : stage==="B1" ? "Target: a connected response with reasons, examples and mostly controlled common structures." : stage==="B2" ? "Target: a well-organised response with developed support, varied structures and appropriate register." : stage==="C1" ? "Target: flexible, precise communication with clear organisation, nuance and strong control." : "Target: precise, idiomatic and context-sensitive communication, including subtle stance and register.";
  const material=getCoreMaterial(track,i,stage,level);
  const bandTarget = track==="IELTS" ? `Performance focus for band ${level}: ${level==="4.0"||level==="4.5"?"communicate basic information despite frequent limitations":Number(level)<6?"extend familiar topics and reduce repetition":Number(level)<7?"develop clear answers with relevant support and improve consistency":Number(level)<8?"handle complex ideas with flexibility and fewer errors": "sustain precise, fluent and appropriate communication"}. Half-band stages are guided practice targets, not official score guarantees.` : "";
  const listening = track==="TOEIC"
   ? `Listen to a workplace ${["short dialogue","telephone message","public announcement","meeting extract","training briefing"][i%5]}. First identify the situation and speakers; listen again for names, numbers, dates, purpose and implied next action. Note 5 key facts and explain one distractor you might confuse.`
   : track==="IELTS"
   ? `Listen to a ${["daily conversation","campus or community discussion","short lecture","interview","extended talk"][i%5]}. Predict likely vocabulary, listen once for the main idea and again for supporting details, signposting, paraphrase and speaker attitude. Record 6 key notes and answer 5 comprehension questions.`
   : `Listen to a level-appropriate ${["short personal exchange","description","everyday conversation","interview","short presentation"][i%5]}. Identify the topic, speakers, setting and purpose; listen again for key words, numbers, sequence and attitude. Write a 3-point summary.`;
  const speaking = track==="IELTS"
   ? `Complete a timed speaking task on “${topic}”: give a direct answer, extend it with a reason and a specific example, then develop a longer response. Record yourself for 1–2 minutes (or use a partner). Review fluency, logical linking, vocabulary precision, grammar variety and intelligibility.`
   : track==="TOEIC"
   ? `Role-play a workplace situation related to “${topic}”. Give a 30–60 second response, explain a problem and propose an action. For a TOEIC Speaking-style extension, practise reading aloud, describing a picture, responding to questions and giving an opinion.`
   : `Speak about “${topic}” for ${stage==="A1"||stage==="A2"?"30–60 seconds":"1–2 minutes"}. Prepare keywords, not a full script. Include an opening, ${stage==="A1"?"3–5 simple sentences":"supporting details and an example"}, then answer 2 follow-up questions. Record and review clarity, pronunciation, pace and grammatical control.`;
  const reading = track==="IELTS"
   ? `Read a ${i<3?"short practical text":"longer academic or general-interest passage"} about “${topic}”. Skim for the main idea, scan for names/numbers, underline paraphrases and mark evidence for each answer. Complete 8 questions using a mix of matching, short answer, headings and True/False/Not Given-style reasoning.`
   : track==="TOEIC"
   ? `Read a workplace ${["email","notice","advertisement","memo","schedule","policy extract","invoice or order","report","multi-document set","mixed test set"][i]}. Identify purpose, audience, key details, reference words and implied meaning. Answer 8 questions and cite the sentence that supports each answer.`
   : `Read a ${["short profile","message or email","narrative","informational article","opinion text","interview","report","argumentative article","long-form feature","paired texts"][i]} about “${topic}”. Preview the title, identify the main idea, mark supporting details and infer unfamiliar words from context. Answer 6 comprehension questions and write a 2–4 sentence summary.`;
  const writing = track==="IELTS"
   ? `Write a response connected to “${topic}”. Alternate task focus across the course: describe/compare visual information, write a formal or semi-formal letter, and develop an essay with a clear position. Plan ideas, write a coherent response, then edit task coverage, paragraphing, cohesion, lexical accuracy and grammatical range.`
   : track==="TOEIC"
   ? `Write a practical workplace text about “${topic}”: email, reply, short opinion, instruction, summary or report. State the purpose early, organise details logically, use an appropriate tone and finish with a clear action or conclusion. Edit grammar, spelling, concision and professional register.`
   : `Write about “${topic}” in the form of ${stage==="A1"||stage==="A2"?"5–8 connected sentences or a short message":"a structured paragraph, email, report or opinion text"}. Plan the message, organise ideas, use target vocabulary and revise word order, verb forms, punctuation, paragraph unity and clarity.`;
  const language = track==="TOEIC" ? ["Present simple and workplace collocations","Question forms, dates and prepositions","Polite requests and modal verbs","Past events and sequence markers","Future arrangements and conditionals","Passive voice and process language","Countable nouns, quantities and articles","Comparatives, cause and result","Reported information and complex clauses","Integrated grammar and editing"][i]
   : track==="IELTS" ? ["Sentence accuracy and topic vocabulary","Comparisons, trends and quantifiers","Cause, effect and concession","Cohesion and paragraph unity","Complex sentences and precision","Paraphrase and lexical flexibility","Argument structure and counterclaims","Hedging, stance and evidence","Register, nuance and grammatical control","Timed planning, revision and synthesis"][i]
   : ["Basic sentence patterns and be","Present simple, frequency and questions","Past simple and time expressions","Countable nouns, articles and requests","Future forms and comparatives","Present perfect and relative clauses","Modals, conditionals and passive voice","Complex clauses and cohesive devices","Inversion, hedging and register","Nuance, idiom and stylistic control"][i];
  return {
   title:topic,
   goal:`Lesson ${n}/10 · ${difficulty}. ${track==="CEFR" ? `Can-do focus: ${levelGoal(track,level)}` : `${levelGoal(track,level)} ${exam}`}`,
   context:track==="TOEIC"?"Professional / workplace communication":track==="IELTS"?"Academic and general-life communication":"Personal, social, educational and professional communication",
   listening,speaking,reading,writing,
   language: `${language}. ${outputTarget} ${bandTarget}`,
   vocabulary:vocab.slice((i%4), (i%4)+5),
   deliverable:`Submit four outcomes: (1) listening notes and answers; (2) a recorded or partner-checked speaking response; (3) reading answers with text evidence; (4) a revised written response. Keep all four in your learning portfolio.`,
   checklist:["I understood the main message and identified supporting details.","I spoke with a clear purpose and developed my ideas.","I supported reading answers with evidence from the text.","I revised my writing for accuracy, organisation and audience."],
   warmup:warmups[(i+n)%warmups.length], model:models[(i+1)%models.length], challenge:challenges[(i+2)%challenges.length], review:reviewItems, skillActivities:{Listening:activityBank.Listening.map((x,j)=>`Bước ${j+1}: ${x} Chủ đề ${topic}. Dùng kịch bản nghe phía dưới để kiểm tra ý chính, chi tiết và suy luận.`),Speaking:activityBank.Speaking.map((x,j)=>`Bước ${j+1}: ${x} Chủ đề ${topic}. Thực hành hội thoại mẫu, đổi vai và thay thông tin bằng trải nghiệm thật.`),Reading:activityBank.Reading.map((x,j)=>`Bước ${j+1}: ${x} Chủ đề ${topic}. Trả lời bằng chứng cứ lấy trực tiếp từ bài đọc.`),Writing:activityBank.Writing.map((x,j)=>`Bước ${j+1}: ${x} Chủ đề ${topic}. Phát triển bài viết mẫu thành sản phẩm của riêng bạn.`)},
   audioScript:material.audioScript,dialogue:material.dialogue,readingText:material.readingText,writingModel:material.writingModel,quizQuestion:material.quizQuestion,quizOptions:material.quizOptions,quizCorrect:material.quizCorrect,quizWhy:material.quizWhy
  };
 });
}

export default function CourseLibrary() {
 const [track,setTrack]=useState<Track>("CEFR");
 const [level,setLevel]=useState("A1");
 const [open,setOpen]=useState(0);
 const [search,setSearch]=useState("");
 const [completed,setCompleted]=useState<string[]>([]);
 const [progressLoaded,setProgressLoaded]=useState(false);
 const [activeSkill,setActiveSkill]=useState<SkillName>("Listening");
 const [quizAnswer,setQuizAnswer]=useState<number|null>(null);
 const [quizChecked,setQuizChecked]=useState(false);
 function playAudio(text:string){if(typeof window==="undefined"||!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.lang="en-US";utterance.rate=0.88;window.speechSynthesis.speak(utterance);}
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem("course-library-progress")||"[]");if(Array.isArray(saved))setCompleted(saved.filter(x=>typeof x==="string"));}catch{}setProgressLoaded(true);},[]);
 useEffect(()=>{if(progressLoaded){try{localStorage.setItem("course-library-progress",JSON.stringify(completed));}catch{}}},[completed,progressLoaded]);
 useEffect(()=>{
  const handler=(event:Event)=>{const detail=(event as CustomEvent<{track:Track;level:string}>).detail;if(!detail)return;setTrack(detail.track);setLevel(detail.level);setOpen(0);setSearch("");setActiveSkill("Listening");setQuizAnswer(null);setQuizChecked(false);};
  window.addEventListener("select-course-level",handler);return()=>window.removeEventListener("select-course-level",handler);
 },[]);
 const levels = track==="CEFR"?cefrLevels:track==="IELTS"?ieltsLevels:toeicLevels;
 const lessons=useMemo(()=>makeLessons(track,level),[track,level]);
 const key=`${track}-${level}`;
 const filtered=lessons.filter((l)=>l.title.toLowerCase().includes(search.toLowerCase()));
 const doneCount=lessons.filter((_,i)=>completed.includes(`${key}-${i}`)).length;
 function changeTrack(t:Track){setTrack(t);setLevel(t==="CEFR"?"A1":t==="IELTS"?"4.0":"250");setOpen(0);setSearch("");setQuizAnswer(null);setQuizChecked(false);}
 function toggleDone(i:number){const id=`${key}-${i}`;setCompleted(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);}
 const current=lessons[open] || lessons[0];
 const skillText:Record<SkillName,string>={Listening:current.listening,Speaking:current.speaking,Reading:current.reading,Writing:current.writing};
 return <section id="course-library" className="course-library mx-auto max-w-6xl px-5 pb-16">
  <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
   <div className="flex flex-wrap items-start justify-between gap-4">
    <div><p className="text-sm font-black uppercase tracking-[.18em] text-blue-700">Open learning library · 100% free</p><h2 className="mt-2 text-4xl font-black text-slate-950 sm:text-5xl">THƯ VIỆN HỌC TIẾNG ANH</h2><p className="mt-2 max-w-3xl leading-7 text-slate-600">Chọn trực tiếp bất kỳ cấp độ nào bên dưới. Mỗi cấp độ gồm 10 bài học. Mỗi bài có kịch bản nghe, hội thoại mẫu, bài đọc, bài viết mẫu, câu hỏi có giải thích, cùng 40 bước luyện tập có hướng dẫn. Miễn phí, không tài khoản.</p></div>
    <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800">33 CẤP ĐỘ · 330 BÀI HỌC · 1.320 MỤC TIÊU KỸ NĂNG · 13.200 BƯỚC HƯỚNG DẪN</div>
   </div>
   <div className="mt-7 grid gap-4 md:grid-cols-3">
    {(["CEFR","IELTS","TOEIC"] as Track[]).map(t=><button key={t} onClick={()=>changeTrack(t)} className={`rounded-2xl border p-4 text-left ${track===t?"border-blue-600 bg-blue-50 ring-2 ring-blue-100":"border-slate-200 hover:border-blue-300"}`}><span className="text-xs font-black uppercase tracking-wider text-slate-500">{t==="CEFR"?"General English":t==="IELTS"?"International English test":"Workplace English test"}</span><strong className="mt-1 block text-xl text-slate-900">{t}</strong><span className="mt-1 block text-sm text-slate-600">{t==="CEFR"?"A1 to C2 · six proficiency levels":t==="IELTS"?"Band 4.0 to 9.0 · half-band steps":"250 to 990 · 50-point steps and 990"}</span></button>)}
   </div>
   <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_1fr]">
    <label className="text-base font-black text-slate-900">CHỌN CẤP ĐỘ<select value={level} onChange={e=>{setLevel(e.target.value);setOpen(0);}} className="mt-2 w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-4 text-lg font-bold text-slate-950">{levels.map(l=><option key={l} value={l}>{track==="CEFR"?l:track==="IELTS"?`IELTS Band ${l}`:`TOEIC ${l}`}</option>)}</select></label>
    <label className="text-base font-black text-slate-900">TÌM BÀI HỌC<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search lesson topic..." className="mt-2 w-full rounded-xl border-2 border-slate-300 px-4 py-4 text-lg font-semibold text-slate-950"/></label>
   </div>
   <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-white">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wider text-blue-200">Your selected pathway</p><h3 className="mt-1 text-2xl font-black">{track==="CEFR"?`CEFR ${level}`:track==="IELTS"?`IELTS Band ${level}`:`TOEIC ${level}`}</h3></div><div className="text-right"><p className="text-2xl font-black">{doneCount}/10</p><p className="text-xs text-slate-300">lessons completed · saved in this browser</p></div></div>
    <p className="mt-3 text-sm leading-6 text-slate-200">{levelGoal(track,level)}</p>
    <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-700"><div className="h-full rounded-full bg-cyan-400" style={{width:`${doneCount*10}%`}}/></div>
   </div>
   <div className="mt-6 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
    <div><h3 className="mb-3 text-xl font-black text-slate-950">10 BÀI HỌC TRONG CẤP ĐỘ NÀY</h3><div className="grid gap-2">{filtered.map(l=>{const i=lessons.indexOf(l);const done=completed.includes(`${key}-${i}`);return <button key={l.title} onClick={()=>{setOpen(i);setQuizAnswer(null);setQuizChecked(false);}} className={`flex items-center gap-3 rounded-xl border p-3 text-left ${open===i?"border-blue-500 bg-blue-50":"border-slate-200 bg-white hover:bg-slate-50"}`}><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-black ${done?"bg-emerald-100 text-emerald-800":"bg-slate-100 text-slate-600"}`}>{done?"✓":String(i+1).padStart(2,"0")}</span><span className="min-w-0"><strong className="block text-base font-black text-slate-950">{l.title}</strong><small className="text-sm font-semibold text-slate-600">Đủ 4 kỹ năng</small></span></button>})}{filtered.length===0&&<p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No lesson matches that search.</p>}</div></div>
    <article className="min-w-0 rounded-2xl border border-slate-200 p-4 sm:p-6">
     <p className="text-xs font-black uppercase tracking-widest text-blue-600">Lesson {open+1} of 10 · {current.context}</p><h3 className="mt-2 text-2xl font-black text-slate-900">{current.title}</h3><p className="mt-3 text-base font-semibold leading-8 text-slate-700">{current.goal}</p>
     <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl border-2 border-amber-200 bg-amber-50 p-4"><h4 className="text-base font-black text-amber-950">1. KHỞI ĐỘNG</h4><p className="mt-2 text-sm font-medium leading-7 text-amber-950">{current.warmup}</p></div>
      <div className="rounded-xl border-2 border-indigo-200 bg-indigo-50 p-4"><h4 className="text-base font-black text-indigo-950">2. KHUNG MẪU THỰC HÀNH</h4><p className="mt-2 text-sm font-medium leading-7 text-indigo-950">{current.model}</p></div>
     </div>
     <div className="mt-6"><h4 className="text-xl font-black text-slate-950">4 KỸ NĂNG TRONG BÀI HỌC NÀY</h4><p className="mt-1 text-sm font-semibold text-slate-600">Học viên có thể thực hiện lần lượt cả bốn nhiệm vụ hoặc chọn kỹ năng cần ưu tiên.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
       {(["Listening","Speaking","Reading","Writing"] as SkillName[]).map((skillName,idx)=><article key={skillName} className={`rounded-2xl border-2 p-4 ${skillName==="Listening"?"border-sky-200 bg-sky-50":skillName==="Speaking"?"border-violet-200 bg-violet-50":skillName==="Reading"?"border-amber-200 bg-amber-50":"border-emerald-200 bg-emerald-50"}`}>
        <div className="flex items-center justify-between gap-2"><h5 className="text-lg font-black text-slate-950">{["🎧 LISTENING · NGHE","🗣️ SPEAKING · NÓI","📖 READING · ĐỌC","✍️ WRITING · VIẾT"][idx]}</h5><button onClick={()=>setActiveSkill(skillName)} className={`rounded-lg px-3 py-1.5 text-xs font-black ${activeSkill===skillName?"bg-slate-900 text-white":"border border-slate-300 bg-white text-slate-800"}`}>{activeSkill===skillName?"ĐANG CHỌN":"ƯU TIÊN"}</button></div>
        <p className="mt-3 text-sm font-semibold leading-7 text-slate-800">{skillText[skillName]}</p><details className="mt-3 rounded-xl border border-white/80 bg-white/80 p-3"><summary className="cursor-pointer text-sm font-black text-slate-900">MỞ 10 BƯỚC LUYỆN TẬP CHI TIẾT</summary><ol className="mt-3 list-decimal space-y-2 pl-5">{current.skillActivities[skillName].map(step=><li key={step} className="text-sm font-medium leading-6 text-slate-800">{step}</li>)}</ol></details>
       </article>)}
      </div>
     </div>
     <div className="mt-6 grid gap-4">
      <section className="rounded-2xl border-2 border-sky-200 bg-sky-50 p-5"><div className="flex flex-wrap items-center justify-between gap-3"><h4 className="text-xl font-black text-sky-950">🎧 LISTENING SCRIPT · KỊCH BẢN NGHE</h4><button onClick={()=>playAudio(current.audioScript)} className="rounded-xl bg-sky-700 px-5 py-3 text-base font-black text-white">▶ PHÁT AUDIO · GIỌNG ĐỌC TRÌNH DUYỆT</button></div><p className="mt-3 whitespace-pre-line text-lg font-medium leading-8 text-slate-900">{current.audioScript}</p><p className="mt-2 text-base font-bold text-sky-900">Nghe lần 1: nắm ý chính. Nghe lần 2: ghi tên riêng, số liệu, thời gian, lý do và kết luận.</p></section>
      <section className="rounded-2xl border-2 border-violet-200 bg-violet-50 p-5"><h4 className="text-xl font-black text-violet-950">🗣️ SPEAKING DIALOGUE · HỘI THOẠI MẪU</h4><div className="mt-3 whitespace-pre-line rounded-xl bg-white p-4 text-lg font-semibold leading-8 text-slate-900">{current.dialogue}</div><button onClick={()=>playAudio(current.dialogue)} className="mt-3 rounded-xl border-2 border-violet-300 bg-white px-5 py-3 text-base font-black text-violet-900">▶ NGHE HỘI THOẠI · GIỌNG ĐỌC TRÌNH DUYỆT</button><p className="mt-3 text-base font-semibold leading-7 text-violet-950">Thực hành: đổi vai, thay thông tin cá nhân, nói lại không nhìn văn bản, sau đó mở rộng bằng một câu hỏi tiếp nối.</p></section>
      <section className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-5"><h4 className="text-xl font-black text-amber-950">📖 READING PASSAGE · BÀI ĐỌC</h4><p className="mt-3 whitespace-pre-line text-lg font-medium leading-8 text-slate-900">{current.readingText}</p><p className="mt-3 text-base font-bold text-amber-950">Nhiệm vụ: đặt tiêu đề, gạch chân câu chủ đề, tìm ba chi tiết hỗ trợ và viết tóm tắt bằng lời của bạn.</p></section>
      <section className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-5"><h4 className="text-xl font-black text-emerald-950">✍️ WRITING MODEL · BÀI VIẾT MẪU</h4><p className="mt-3 whitespace-pre-line text-lg font-medium leading-8 text-slate-900">{current.writingModel}</p><p className="mt-3 text-base font-bold text-emerald-950">Nhiệm vụ: viết phiên bản của riêng bạn, thay ví dụ chung bằng thông tin cụ thể, sau đó kiểm tra nội dung, bố cục, từ vựng và ngữ pháp.</p></section>
      <section className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-5"><h4 className="text-xl font-black text-indigo-950">📝 COMPREHENSION CHECK · CÂU HỎI KIỂM TRA</h4><p className="mt-3 text-lg font-black leading-8 text-slate-950">{current.quizQuestion}</p><div className="mt-3 grid gap-2">{current.quizOptions.map((option,i)=><button key={option} onClick={()=>{setQuizAnswer(i);setQuizChecked(false);}} className={`rounded-xl border-2 px-4 py-3 text-left text-lg font-bold ${quizAnswer===i?"border-indigo-600 bg-indigo-100":"border-white bg-white hover:border-indigo-300"}`}>{String.fromCharCode(65+i)}. {option}</button>)}</div><button disabled={quizAnswer===null} onClick={()=>setQuizChecked(true)} className="mt-4 rounded-xl bg-indigo-700 px-5 py-3 text-base font-black text-white disabled:opacity-40">KIỂM TRA ĐÁP ÁN</button>{quizChecked&&<div className={`mt-4 rounded-xl p-4 ${quizAnswer===current.quizCorrect?"bg-emerald-100 text-emerald-950":"bg-rose-100 text-rose-950"}`}><p className="text-lg font-black">{quizAnswer===current.quizCorrect?"Chính xác!":"Chưa chính xác – hãy đọc giải thích."}</p><p className="mt-2 text-base font-semibold leading-7">{current.quizWhy}</p></div>}</section>
     </div>
     <div className="mt-4"><h4 className="font-black text-slate-900">Language focus</h4><p className="mt-1 text-sm text-slate-600">{current.language}</p></div>
     <div className="mt-4"><h4 className="font-black text-slate-900">Vocabulary to activate</h4><div className="mt-2 flex flex-wrap gap-2">{current.vocabulary.map(w=><span key={w} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{w}</span>)}</div></div>
     <div className="mt-4 rounded-xl border border-slate-200 p-4"><h4 className="font-black text-slate-900">Learning outcomes</h4><p className="mt-2 text-sm leading-6 text-slate-600">{current.deliverable}</p><ul className="mt-3 space-y-2">{current.checklist.map(c=><li key={c} className="flex gap-2 text-sm font-medium text-slate-700"><span className="text-emerald-600">✓</span>{c}</li>)}</ul></div>
     <div className="mt-4 rounded-xl border-2 border-purple-200 bg-purple-50 p-4"><h4 className="text-base font-black text-purple-950">THỬ THÁCH NÂNG CAO</h4><p className="mt-2 text-sm font-medium leading-7 text-purple-950">{current.challenge}</p></div>
     <div className="mt-4 rounded-xl border-2 border-emerald-200 bg-emerald-50 p-4"><h4 className="text-base font-black text-emerald-950">TỰ ĐÁNH GIÁ SAU BÀI HỌC</h4><ul className="mt-2 space-y-2">{current.review.map(x=><li key={x} className="text-sm font-semibold leading-6 text-emerald-950">□ {x}</li>)}</ul></div>
     <button onClick={()=>toggleDone(open)} className={`mt-5 w-full rounded-xl px-4 py-3 text-sm font-black ${completed.includes(`${key}-${open}`)?"border border-emerald-300 bg-emerald-50 text-emerald-800":"bg-blue-600 text-white hover:bg-blue-700"}`}>{completed.includes(`${key}-${open}`)?"Completed · click to undo":"Mark this lesson complete"}</button>
     <p className="mt-3 text-xs leading-5 text-slate-500">Progress is saved locally in this browser only. It is not sent to a server and does not represent an official exam score.</p>
    </article>
   </div>
   <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950"><strong>Assessment note:</strong> IELTS and TOEIC practice activities are educational simulations. Official results are issued only by the relevant test providers. TOEIC 250–990 here refers to the Listening & Reading total-score target; separate Speaking & Writing practice is included in the course but uses its own scoring scales.</div>
   <div className="mt-6 border-t pt-5"><h3 className="font-black text-slate-900">Reference frameworks</h3><div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm"><a className="text-blue-700 underline" href="https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors" target="_blank" rel="noreferrer">Council of Europe · CEFR descriptors</a><a className="text-blue-700 underline" href="https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail" target="_blank" rel="noreferrer">IELTS · scoring in detail</a><a className="text-blue-700 underline" href="https://www.ets.org/toeic/about/listening-reading.html" target="_blank" rel="noreferrer">ETS · TOEIC Listening & Reading</a><a className="text-blue-700 underline" href="https://www.in.ets.org/toeic/test-takers/about/speaking-writing.html" target="_blank" rel="noreferrer">ETS · TOEIC Speaking & Writing</a></div></div>
  </div>
 </section>;
}
