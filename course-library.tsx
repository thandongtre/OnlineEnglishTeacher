"use client";

import { useEffect, useMemo, useState } from "react";

type Track = "CEFR" | "IELTS" | "TOEIC";
type SkillName = "Listening" | "Speaking" | "Reading" | "Writing";
type Lesson = { title: string; goal: string; context: string; listening: string; speaking: string; reading: string; writing: string; language: string; vocabulary: string[]; deliverable: string; checklist: string[] };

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
 C2:["connotation","pragmatic","pervasive","mitigate","juxtapose"," unequivocal","intricate","discrepancy"]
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
function makeLessons(track:Track, level:string):Lesson[] {
 const stage = track==="CEFR" ? level : track==="IELTS" ? (Number(level)>=8?"C1":Number(level)>=6.5?"B2":Number(level)>=5?"B1":"A2") : (Number(level)>=800?"C1":Number(level)>=600?"B2":Number(level)>=400?"B1":"A2");
 const vocab = vocabulary(track,level);
 return topics[track].map((topic,i)=>{
  const n=i+1;
  const difficulty = track==="CEFR" ? level : track==="IELTS" ? `IELTS ${level}` : `TOEIC target ${level}`;
  const exam = track==="IELTS" ? "Use IELTS-style academic/general topics; this is practice, not an official test." : track==="TOEIC" ? "Use workplace English. TOEIC Listening & Reading and TOEIC Speaking & Writing are separate test programmes." : "Use real-life communicative tasks and CEFR can-do outcomes.";
  const outputTarget = stage==="A1" ? "Target: short phrases and 4–6 simple sentences; use familiar words and clear pauses." : stage==="A2" ? "Target: a short connected message with basic linking words and understandable detail." : stage==="B1" ? "Target: a connected response with reasons, examples and mostly controlled common structures." : stage==="B2" ? "Target: a well-organised response with developed support, varied structures and appropriate register." : stage==="C1" ? "Target: flexible, precise communication with clear organisation, nuance and strong control." : "Target: precise, idiomatic and context-sensitive communication, including subtle stance and register.";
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
   checklist:["I understood the main message and identified supporting details.","I spoke with a clear purpose and developed my ideas.","I supported reading answers with evidence from the text.","I revised my writing for accuracy, organisation and audience."]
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
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem("course-library-progress")||"[]");if(Array.isArray(saved))setCompleted(saved.filter(x=>typeof x==="string"));}catch{}setProgressLoaded(true);},[]);
 useEffect(()=>{if(progressLoaded){try{localStorage.setItem("course-library-progress",JSON.stringify(completed));}catch{}}},[completed,progressLoaded]);
 const [activeSkill,setActiveSkill]=useState<SkillName>("Listening");
 const levels = track==="CEFR"?cefrLevels:track==="IELTS"?ieltsLevels:toeicLevels;
 const lessons=useMemo(()=>makeLessons(track,level),[track,level]);
 const key=`${track}-${level}`;
 const filtered=lessons.filter((l)=>l.title.toLowerCase().includes(search.toLowerCase()));
 const doneCount=lessons.filter((_,i)=>completed.includes(`${key}-${i}`)).length;
 function changeTrack(t:Track){setTrack(t);setLevel(t==="CEFR"?"A1":t==="IELTS"?"4.0":"250");setOpen(0);setSearch("");}
 function toggleDone(i:number){const id=`${key}-${i}`;setCompleted(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);}
 const current=lessons[open] || lessons[0];
 const skillText:Record<SkillName,string>={Listening:current.listening,Speaking:current.speaking,Reading:current.reading,Writing:current.writing};
 return <section id="course-library" className="mx-auto max-w-6xl px-5 pb-16">
  <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
   <div className="flex flex-wrap items-start justify-between gap-4">
    <div><p className="text-xs font-black uppercase tracking-[.18em] text-blue-600">Open learning library · 100% free</p><h2 className="mt-2 text-3xl font-black text-slate-900">Complete English Course Library</h2><p className="mt-2 max-w-3xl leading-7 text-slate-600">Structured pathways, 10 detailed lessons per level, and four-skill practice in every lesson. No account, registration, subscription or payment.</p></div>
    <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800">33 learning levels · 330 lessons</div>
   </div>
   <div className="mt-7 grid gap-4 md:grid-cols-3">
    {(["CEFR","IELTS","TOEIC"] as Track[]).map(t=><button key={t} onClick={()=>changeTrack(t)} className={`rounded-2xl border p-4 text-left ${track===t?"border-blue-600 bg-blue-50 ring-2 ring-blue-100":"border-slate-200 hover:border-blue-300"}`}><span className="text-xs font-black uppercase tracking-wider text-slate-500">{t==="CEFR"?"General English":t==="IELTS"?"International English test":"Workplace English test"}</span><strong className="mt-1 block text-xl text-slate-900">{t}</strong><span className="mt-1 block text-sm text-slate-600">{t==="CEFR"?"A1 to C2 · six proficiency levels":t==="IELTS"?"Band 4.0 to 9.0 · half-band steps":"250 to 990 · 50-point steps and 990"}</span></button>)}
   </div>
   <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_1fr]">
    <label className="text-sm font-bold text-slate-700">Choose your level<select value={level} onChange={e=>{setLevel(e.target.value);setOpen(0);}} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3">{levels.map(l=><option key={l} value={l}>{track==="CEFR"?l:track==="IELTS"?`IELTS Band ${l}`:`TOEIC ${l}`}</option>)}</select></label>
    <label className="text-sm font-bold text-slate-700">Find a lesson<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search lesson topic..." className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal"/></label>
   </div>
   <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-white">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wider text-blue-200">Your selected pathway</p><h3 className="mt-1 text-2xl font-black">{track==="CEFR"?`CEFR ${level}`:track==="IELTS"?`IELTS Band ${level}`:`TOEIC ${level}`}</h3></div><div className="text-right"><p className="text-2xl font-black">{doneCount}/10</p><p className="text-xs text-slate-300">lessons completed on this visit</p></div></div>
    <p className="mt-3 text-sm leading-6 text-slate-200">{levelGoal(track,level)}</p>
    <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-700"><div className="h-full rounded-full bg-cyan-400" style={{width:`${doneCount*10}%`}}/></div>
   </div>
   <div className="mt-6 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
    <div><h3 className="mb-3 font-black text-slate-900">10 lessons in this level</h3><div className="grid gap-2">{filtered.map(l=>{const i=lessons.indexOf(l);const done=completed.includes(`${key}-${i}`);return <button key={l.title} onClick={()=>setOpen(i)} className={`flex items-center gap-3 rounded-xl border p-3 text-left ${open===i?"border-blue-500 bg-blue-50":"border-slate-200 bg-white hover:bg-slate-50"}`}><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-black ${done?"bg-emerald-100 text-emerald-800":"bg-slate-100 text-slate-600"}`}>{done?"✓":String(i+1).padStart(2,"0")}</span><span className="min-w-0"><strong className="block text-sm text-slate-900">{l.title}</strong><small className="text-slate-500">Four-skill lesson</small></span></button>})}{filtered.length===0&&<p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No lesson matches that search.</p>}</div></div>
    <article className="min-w-0 rounded-2xl border border-slate-200 p-4 sm:p-6">
     <p className="text-xs font-black uppercase tracking-widest text-blue-600">Lesson {open+1} of 10 · {current.context}</p><h3 className="mt-2 text-2xl font-black text-slate-900">{current.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{current.goal}</p>
     <div className="mt-5 flex flex-wrap gap-2">{(["Listening","Speaking","Reading","Writing"] as SkillName[]).map(s=><button key={s} onClick={()=>setActiveSkill(s)} className={`rounded-full px-3 py-2 text-xs font-bold ${activeSkill===s?"bg-blue-600 text-white":"bg-slate-100 text-slate-700"}`}>{s}</button>)}</div>
     <div className="mt-4 rounded-xl bg-blue-50 p-4"><h4 className="font-black text-blue-950">{activeSkill} task</h4><p className="mt-2 text-sm leading-7 text-blue-950">{skillText[activeSkill]}</p></div>
     <div className="mt-4"><h4 className="font-black text-slate-900">Language focus</h4><p className="mt-1 text-sm text-slate-600">{current.language}</p></div>
     <div className="mt-4"><h4 className="font-black text-slate-900">Vocabulary to activate</h4><div className="mt-2 flex flex-wrap gap-2">{current.vocabulary.map(w=><span key={w} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{w}</span>)}</div></div>
     <div className="mt-4 rounded-xl border border-slate-200 p-4"><h4 className="font-black text-slate-900">Learning outcomes</h4><p className="mt-2 text-sm leading-6 text-slate-600">{current.deliverable}</p><ul className="mt-3 space-y-2">{current.checklist.map(c=><li key={c} className="flex gap-2 text-sm text-slate-600"><span className="text-emerald-600">✓</span>{c}</li>)}</ul></div>
     <button onClick={()=>toggleDone(open)} className={`mt-5 w-full rounded-xl px-4 py-3 text-sm font-black ${completed.includes(`${key}-${open}`)?"border border-emerald-300 bg-emerald-50 text-emerald-800":"bg-blue-600 text-white hover:bg-blue-700"}`}>{completed.includes(`${key}-${open}`)?"Completed · click to undo":"Mark this lesson complete"}</button>
     <p className="mt-3 text-xs leading-5 text-slate-500">Progress is saved locally in this browser only. It is not sent to a server and does not represent an official exam score.</p>
    </article>
   </div>
   <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950"><strong>Assessment note:</strong> IELTS and TOEIC practice activities are educational simulations. Official results are issued only by the relevant test providers. TOEIC 250–990 here refers to the Listening & Reading total-score target; separate Speaking & Writing practice is included in the course but uses its own scoring scales.</div>
   <div className="mt-6 border-t pt-5"><h3 className="font-black text-slate-900">Reference frameworks</h3><div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm"><a className="text-blue-700 underline" href="https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors" target="_blank" rel="noreferrer">Council of Europe · CEFR descriptors</a><a className="text-blue-700 underline" href="https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail" target="_blank" rel="noreferrer">IELTS · scoring in detail</a><a className="text-blue-700 underline" href="https://www.ets.org/toeic/about/listening-reading.html" target="_blank" rel="noreferrer">ETS · TOEIC Listening & Reading</a><a className="text-blue-700 underline" href="https://www.in.ets.org/toeic/test-takers/about/speaking-writing.html" target="_blank" rel="noreferrer">ETS · TOEIC Speaking & Writing</a></div></div>
  </div>
 </section>;
}
