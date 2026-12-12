"use client";
import { useEffect, useState } from "react";
import CourseLibrary from "./course-library";

type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
type Skill = "Listening" | "Speaking" | "Reading" | "Writing";
const lessons: Record<Level, { title: string; text: string; tip: string; words: [string, string][] }> = {
  A1: { title: "Introduce yourself", text: "Hello! My name is Alex. I am a student. I am from Vietnam.", tip: "Use ‘I am’ before a noun or adjective: I am a student. I am happy.", words: [["hello", "xin chào"], ["name", "tên"], ["from", "đến từ"], ["student", "học sinh / sinh viên"]] },
  A2: { title: "Talk about your routine", text: "I usually get up at six. I have breakfast before school.", tip: "With he, she and it in the present simple, add -s or -es: She studies English.", words: [["usually", "thường thường"], ["sometimes", "thỉnh thoảng"], ["early", "sớm"], ["after", "sau"]] },
  B1: { title: "Share an experience", text: "Last summer, I visited Da Nang. Although it rained, I had a wonderful time.", tip: "Use the past simple for finished events: visited, travelled, learned.", words: [["experience", "trải nghiệm"], ["although", "mặc dù"], ["however", "tuy nhiên"], ["wonderful", "tuyệt vời"]] },
  B2: { title: "Give a balanced opinion", text: "Online learning is flexible. However, it requires self-discipline.", tip: "A balanced paragraph can present a claim, evidence and a counterpoint.", words: [["benefit", "lợi ích"], ["drawback", "hạn chế"], ["evidence", "bằng chứng"], ["whereas", "trong khi"]] },
  C1: { title: "Build a persuasive argument", text: "While the proposal is compelling, its long-term costs require closer scrutiny.", tip: "Choose precise verbs and avoid repeating general words such as ‘good’ or ‘bad’.", words: [["nevertheless", "tuy nhiên"], ["compelling", "thuyết phục"], ["underlying", "tiềm ẩn"], ["substantiate", "chứng minh"]] },
  C2: { title: "Use nuance and register", text: "The response was diplomatically phrased, leaving room for further discussion.", tip: "Consider literal meaning, tone, context and implied meaning.", words: [["connotation", "sắc thái nghĩa"], ["eloquent", "hùng biện"], ["ambiguous", "mơ hồ"], ["pragmatic", "thực tế"]] },
};
const questions = [
  { q: "Choose the correct sentence.", a: ["She go to school every day.", "She goes to school every day.", "She going to school every day."], correct: 1, why: "With he, she or it in the present simple, add -s or -es." },
  { q: "Complete: I ___ English yesterday.", a: ["study", "studied", "studies"], correct: 1, why: "‘Yesterday’ signals the past. The past form of ‘study’ is ‘studied’." },
  { q: "It was raining, ___ we stayed inside.", a: ["so", "although", "because"], correct: 0, why: "‘So’ introduces the result: it was raining, so we stayed inside." },
];
const skills: Skill[] = ["Listening", "Speaking", "Reading", "Writing"];
function tutorReply(input: string, level: Level, lessonTip: string, words: [string, string][]) {
  const q = input.toLowerCase();
  if (/^(hi|hello|hey)\b/.test(q)) return `Hello! Welcome to free English practice. You are studying at ${level}. Would you like vocabulary, grammar or conversation practice?`;
  if (q.includes("grammar") || q.includes("ngữ pháp")) return `Grammar tip for ${level}: ${lessonTip} Write one example sentence to practise.`;
  if (q.includes("vocabulary") || q.includes("từ vựng")) return `Today's vocabulary: ${words.map(([a,b]) => `${a} (${b})`).join(", ")}. Choose one word and write a sentence.`;
  if (q.includes("translate") || q.includes("dịch")) return "Type the sentence and its context. This offline tutor can offer practice prompts, but it does not connect to an online translation or AI service.";
  return `Good effort! Try using today's model sentence as a guide. ${lessonTip} This version works offline with built-in lessons and does not generate AI answers.`;
}


const PROGRAM_LEVELS = {
  CEFR: ["A1", "A2", "B1", "B2", "C1", "C2"],
  IELTS: ["4.0", "4.5", "5.0", "5.5", "6.0", "6.5", "7.0", "7.5", "8.0", "8.5", "9.0"],
  TOEIC: ["250", "300", "350", "400", "450", "500", "550", "600", "650", "700", "750", "800", "850", "900", "950", "990"],
} as const;

function ProgramDirectory() {
  const groups = [
    { key: "CEFR" as const, name: "GENERAL ENGLISH · CEFR", subtitle: "Lộ trình năng lực tổng quát từ người mới bắt đầu đến thành thạo", detail: "6 cấp độ · 60 bài học · đủ 4 kỹ năng", tone: "border-blue-200 bg-blue-50", accent: "bg-blue-700" },
    { key: "IELTS" as const, name: "IELTS ACADEMIC & GENERAL", subtitle: "Luyện kỹ năng và chiến lược theo từng nấc điểm IELTS", detail: "11 mức band · 110 bài học · đủ 4 kỹ năng", tone: "border-violet-200 bg-violet-50", accent: "bg-violet-700" },
    { key: "TOEIC" as const, name: "TOEIC & WORKPLACE ENGLISH", subtitle: "Tiếng Anh công sở, giao tiếp doanh nghiệp và luyện thi", detail: "16 mức điểm · 160 bài học · đủ 4 kỹ năng", tone: "border-emerald-200 bg-emerald-50", accent: "bg-emerald-700" },
  ];
  function choose(track: "CEFR" | "IELTS" | "TOEIC", level: string) {
    window.dispatchEvent(new CustomEvent("select-course-level", { detail: { track, level } }));
    document.getElementById("course-library")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  return <section id="all-programs" className="mx-auto max-w-7xl px-5 pb-12">
    <div className="mb-7 text-center">
      <p className="text-base font-black uppercase tracking-[.16em] text-blue-700">CHỌN CHƯƠNG TRÌNH HỌC CỦA BẠN</p>
      <h2 className="mt-2 text-3xl font-black leading-tight text-slate-950 sm:text-4xl">TẤT CẢ CHƯƠNG TRÌNH & CẤP ĐỘ</h2>
      <p className="mx-auto mt-3 max-w-3xl text-lg font-semibold leading-8 text-slate-700">Chọn đúng chương trình và trình độ hiện tại. Mỗi cấp độ có 10 bài học chuyên sâu, phát triển đồng đều Nghe – Nói – Đọc – Viết.</p>
      <div className="mt-4 inline-flex flex-wrap justify-center gap-2 rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-5 py-3 text-base font-black text-emerald-900"><span>MIỄN PHÍ 100%</span><span>·</span><span>KHÔNG ĐĂNG NHẬP</span><span>·</span><span>KHÔNG GIỚI HẠN TRUY CẬP</span></div>
    </div>
    <div className="space-y-7">
      {groups.map((group) => <section key={group.key} className={`rounded-3xl border-2 ${group.tone} p-5 shadow-sm sm:p-7`}>
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div><p className="text-sm font-black tracking-widest text-slate-600">{group.name}</p><h3 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">{group.key === "CEFR" ? "Tiếng Anh tổng quát A1 – C2" : group.key === "IELTS" ? "Luyện IELTS Band 4.0 – 9.0" : "Luyện TOEIC 250 – 990"}</h3><p className="mt-2 text-base font-semibold leading-7 text-slate-700">{group.subtitle}</p></div>
          <div className="w-fit rounded-xl bg-white/90 px-4 py-3 text-sm font-black text-slate-800 shadow-sm">{group.detail}</div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {PROGRAM_LEVELS[group.key].map((level, idx) => <button key={level} onClick={() => choose(group.key, level)} className="group min-h-[112px] rounded-2xl border-2 border-white bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-blue-200">
            <span className="block text-xs font-black uppercase tracking-wider text-slate-500">{group.key === "CEFR" ? `LEVEL ${idx + 1}` : group.key === "IELTS" ? "IELTS BAND" : "TOEIC TARGET"}</span>
            <span className="mt-1 block text-3xl font-black leading-none text-slate-950 sm:text-4xl">{level}</span>
            <span className={`mt-3 inline-flex rounded-lg ${group.accent} px-3 py-1.5 text-xs font-black text-white`}>CHỌN HỌC →</span>
          </button>)}
        </div>
      </section>)}
    </div>
    <div className="mt-7 grid gap-3 sm:grid-cols-4">
      {[ ["🎧", "LISTENING", "Nghe hiểu và bắt ý"], ["🗣️", "SPEAKING", "Phát âm và giao tiếp"], ["📖", "READING", "Đọc hiểu và phân tích"], ["✍️", "WRITING", "Viết rõ ràng, chính xác"] ].map(([icon, title, desc]) => <div key={title} className="rounded-2xl border-2 border-slate-200 bg-white p-4 text-center"><span className="text-3xl">{icon}</span><p className="mt-2 text-lg font-black text-slate-950">{title}</p><p className="mt-1 text-sm font-semibold text-slate-600">{desc}</p></div>)}
    </div>
  </section>;
}

export default function Home() {
  const [level, setLevel] = useState<Level>("A1");
  const [skill, setSkill] = useState<Skill>("Listening");
  const [done, setDone] = useState(0);
  const [question, setQuestion] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [writing, setWriting] = useState("");
  const [chat, setChat] = useState("");
  const [messages, setMessages] = useState<{ from: string; text: string }[]>([{ from: "Tutor", text: "Hello! I am your free English practice helper. No account, sign-in, API key or payment is needed." }]);
  const [voiceNote, setVoiceNote] = useState("Text-to-speech works in most modern browsers. Speech recognition support varies.");
  const lesson = lessons[level];
  useEffect(() => { try { setDone(Number(localStorage.getItem("free-english-progress") || 0)); } catch {} }, []);
  function complete() { setDone((n) => { const v = n + 1; try { localStorage.setItem("free-english-progress", String(v)); } catch {} return v; }); }
  function speak() { if (!("speechSynthesis" in window)) { setVoiceNote("Text-to-speech is not available in this browser."); return; } window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(lesson.text); utterance.lang = "en-US"; window.speechSynthesis.speak(utterance); }
  function speakPractice() {
    const w = window as Window & { webkitSpeechRecognition?: new () => { lang: string; onstart: (() => void) | null; onresult: ((e: { results: { [index: number]: { [index: number]: { transcript: string } } } }) => void) | null; onerror: (() => void) | null; start: () => void } };
    const Ctor = w.webkitSpeechRecognition;
    if (!Ctor) { setVoiceNote("Speech recognition is not supported here. You can still read the model sentence aloud."); return; }
    const rec = new Ctor(); rec.lang = "en-US"; rec.onstart = () => setVoiceNote("Listening… say the model sentence clearly."); rec.onresult = (e) => setVoiceNote(`You said: ${e.results[0][0].transcript}. Compare it with the model sentence. This version does not score pronunciation.`); rec.onerror = () => setVoiceNote("Could not recognise speech. Check microphone permission or practise aloud without recording."); rec.start();
  }
  function send() { const value = chat.trim(); if (!value) return; setMessages((old) => [...old, { from: "You", text: value }, { from: "Tutor", text: tutorReply(value, level, lesson.tip, lesson.words) }]); setChat(""); }
  const item = questions[question % questions.length];

  return <main className="min-h-screen bg-slate-50 text-slate-800">
    <header className="border-b bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"><a href="#top" className="text-2xl font-black text-blue-800 sm:text-3xl">Free English Tutor</a><span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-black text-emerald-900">No account · Free practice</span></div></header>
    <section id="top" className="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[1.3fr_.7fr]"><div><p className="text-sm font-bold uppercase tracking-widest text-blue-600">Start learning instantly</p><h1 className="mt-3 text-4xl font-black leading-tight text-slate-900 sm:text-5xl">HỌC TIẾNG ANH TOÀN DIỆN, <span className="text-blue-600">TỪ CƠ BẢN ĐẾN NÂNG CAO.</span></h1><p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">Kho học tiếng Anh trực tuyến miễn phí. Chọn CEFR A1–C2, IELTS 4.0–9.0 hoặc TOEIC 250–990. Học đầy đủ Nghe, Nói, Đọc, Viết — không cần đăng ký hay đăng nhập.</p><div className="mt-6 flex flex-wrap items-center gap-3"><label htmlFor="level" className="font-bold">Choose level</label><select id="level" value={level} onChange={(e) => setLevel(e.target.value as Level)} className="rounded-xl border bg-white px-4 py-3 font-semibold">{(["A1","A2","B1","B2","C1","C2"] as Level[]).map((v) => <option key={v}>{v}</option>)}</select></div></div><aside className="rounded-3xl bg-slate-900 p-7 text-white"><p className="text-sm font-semibold text-blue-200">Your progress on this device</p><p className="mt-4 text-4xl font-black">{done}</p><p className="text-sm text-slate-300">activities completed</p><div className="mt-5 h-2 rounded-full bg-slate-700"><div className="h-2 rounded-full bg-cyan-400" style={{width:`${Math.min(100,done*10)}%`}}/></div><p className="mt-3 text-xs text-slate-400">Saved in this browser only. No account or cloud profile.</p><button onClick={() => { setDone(0); try { localStorage.removeItem("free-english-progress"); } catch {} }} className="mt-4 text-xs text-blue-200 underline">Reset progress</button></aside></section>
    <ProgramDirectory />
    <section className="mx-auto max-w-6xl px-5 pb-12"><div className="mb-5 flex flex-wrap gap-2">{skills.map((s) => <button key={s} onClick={() => setSkill(s)} className={`rounded-full px-5 py-3 text-sm font-bold ${skill===s?"bg-blue-600 text-white":"border bg-white hover:border-blue-400"}`}>{s}</button>)}</div>
      <div className="grid gap-6 lg:grid-cols-2"><article className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8"><p className="text-xs font-bold uppercase tracking-widest text-blue-600">{skill} · {level}</p><h2 className="mt-2 text-2xl font-black text-slate-900">{lesson.title}</h2><div className="mt-5 rounded-2xl bg-slate-50 p-5"><p className="text-xs font-bold uppercase text-slate-500">Model sentence</p><p className="mt-2 text-lg font-semibold leading-8">{lesson.text}</p><button onClick={speak} className="mt-4 rounded-xl border border-blue-200 bg-white px-4 py-2 text-sm font-bold text-blue-700">▶ Listen</button></div>
      {skill==="Listening" && <div className="mt-5"><p className="font-bold">Listening task</p><p className="mt-2 text-sm text-slate-600">Listen twice. Identify the topic and the key information.</p><button onClick={complete} className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white">Mark complete</button></div>}
      {skill==="Speaking" && <div className="mt-5"><p className="font-bold">Speaking task</p><p className="mt-2 text-sm text-slate-600">Read the model sentence aloud, or try browser speech recognition.</p><button onClick={speakPractice} className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white">Start speaking</button><p className="mt-3 text-xs text-slate-500">{voiceNote}</p><button onClick={complete} className="mt-3 rounded-xl border px-4 py-2 text-sm font-bold">Mark complete</button></div>}
      {skill==="Reading" && <div className="mt-5"><p className="font-bold">Reading task</p><p className="mt-2 text-sm leading-7">{lesson.text} Read it carefully and identify the main idea.</p><button onClick={complete} className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white">Mark complete</button></div>}
      {skill==="Writing" && <div className="mt-5"><label htmlFor="writing" className="font-bold">Writing task</label><p className="mt-2 text-sm text-slate-600">Write 2–4 sentences about: {lesson.title.toLowerCase()}.</p><textarea id="writing" rows={4} value={writing} onChange={(e)=>setWriting(e.target.value)} placeholder="Write your English sentences…" className="mt-3 w-full rounded-xl border p-3"/><p className="mt-2 text-xs text-slate-500">{writing.trim()?writing.trim().split(/\s+/).length:0} words. Check your verb tense, word order, spelling and punctuation.</p><button disabled={!writing.trim()} onClick={complete} className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-40">Save practice</button><p className="mt-2 text-xs text-slate-500">This no-cost version does not send writing to an AI service or automatically grade it.</p></div>}
      <div className="mt-6 border-t pt-5"><p className="font-bold">Vocabulary</p><div className="mt-3 grid grid-cols-2 gap-2">{lesson.words.map(([w,m])=><div key={w} className="rounded-xl bg-slate-50 p-3"><b>{w}</b><p className="text-sm text-slate-500">{m}</p></div>)}</div><p className="mt-4 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900"><b>Teacher tip:</b> {lesson.tip}</p></div></article>
      <div className="flex flex-col gap-6"><article className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8"><p className="text-xs font-bold uppercase tracking-widest text-blue-600">Grammar quiz</p><h2 className="mt-2 text-2xl font-black">Check your knowledge</h2><p className="mt-4 font-semibold">{item.q}</p><div className="mt-3 space-y-2">{item.a.map((v,i)=><button key={v} onClick={()=>setAnswer(i)} className={`block w-full rounded-xl border p-3 text-left text-sm ${answer===i?"border-blue-500 bg-blue-50":"hover:bg-slate-50"}`}>{v}</button>)}</div>{answer!==null&&<p className={`mt-4 rounded-xl p-3 text-sm ${answer===item.correct?"bg-emerald-50 text-emerald-900":"bg-amber-50 text-amber-900"}`}><b>{answer===item.correct?"Correct!":"Not quite."}</b> {item.why}</p>}<button disabled={answer===null} onClick={()=>{setAnswer(null);setQuestion((v)=>v+1);complete();}} className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-40">Next question</button></article>
      <article className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8"><p className="text-xs font-bold uppercase tracking-widest text-blue-600">Offline helper</p><h2 className="mt-2 text-2xl font-black">Ask your tutor</h2><p className="mt-2 text-sm text-slate-600">Get built-in grammar reminders, vocabulary and practice ideas. This is not a generative AI chatbot.</p><div className="mt-4 max-h-56 space-y-3 overflow-y-auto rounded-xl bg-slate-50 p-3">{messages.map((m,i)=><div key={i} className={`rounded-xl p-3 text-sm ${m.from==="You"?"ml-auto bg-blue-600 text-white":"bg-white shadow-sm"}`}><b className="block text-xs opacity-70">{m.from}</b>{m.text}</div>)}</div><form onSubmit={(e)=>{e.preventDefault();send();}} className="mt-3 flex gap-2"><input value={chat} onChange={(e)=>setChat(e.target.value)} placeholder="Ask about grammar or vocabulary…" className="min-w-0 flex-1 rounded-xl border px-3 py-3 text-sm"/><button className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white">Send</button></form></article></div></div></section>
    <CourseLibrary />
    <footer className="border-t bg-white px-5 py-7 text-center text-xs leading-6 text-slate-500">Free English Tutor · No registration · No login · No API key · No payment · Progress saved on this device.<br/>Speech recognition depends on browser support and may use an online browser service.</footer>
  </main>;
}
