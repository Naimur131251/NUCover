"use client";

import { useEffect, useRef, useState } from "react";
import { colleges, departments } from "@/lib/colleges";
import Cover, {
  coverTypes,
  type CoverData,
  type TemplateId,
} from "@/components/cover";

const today = () => new Date().toISOString().slice(0, 10);

const sample: CoverData = {
  coverType: "assignment",
  assignmentTitle: "",
  courseTitle: "Calculus",
  courseCode: "",
  college: "Padma Government College, Rajshahi",
  department: "Mathematics",
  program: "B.Sc (Honours)",
  year: "2nd Year",
  session: "2023-24",
  studentName: "MD Naimur Rahman",
  roll: "",
  reg: "",
  teacherName: "",
  teacherDesignation: "Lecturer",
  teacherDepartment: "",
  submissionDate: today(),
  logo: null,
  groupEnabled: false,
  groupMembers: [{ name: "", roll: "" }],
};

const blank: CoverData = {
  ...sample,
  courseTitle: "",
  college: "",
  department: "",
  program: "B.Sc (Honours)",
  year: "1st Year",
  session: "",
  studentName: "",
  teacherDesignation: "",
  submissionDate: today(),
  logo: null,
  groupEnabled: false,
  groupMembers: [{ name: "", roll: "" }],
};

const CURRENT_KEY = "nucover:current:v1";
const HISTORY_KEY = "nucover:history:v1";
const MAX_HISTORY = 20;
const MAX_MEMBERS = 7;

interface HistoryItem {
  id: string;
  savedAt: string;
  template: TemplateId;
  data: CoverData;
}

function normalizeData(raw: Partial<CoverData> | null | undefined): CoverData {
  return {
    ...blank,
    ...(raw ?? {}),
    groupMembers:
      raw?.groupMembers && raw.groupMembers.length > 0
        ? raw.groupMembers
        : [{ name: "", roll: "" }],
  };
}

const templates: { id: TemplateId; name: string; hint: string }[] = [
  { id: "classic", name: "Classic NU", hint: "সাধারণ, সব জায়গায় চলবে" },
  { id: "modern", name: "Modern", hint: "রঙিন header" },
  { id: "border", name: "Border", hint: "চারপাশে frame" },
  { id: "bangla", name: "Bangla", hint: "সব label বাংলায়" },
];

const programs = [
  "B.A (Honours)", "B.S.S (Honours)", "B.Sc (Honours)", "B.B.A (Honours)",
  "B.A (Pass)", "B.S.S (Pass)", "B.Sc (Pass)", "B.B.S (Pass)",
  "M.A", "M.S.S", "M.Sc", "M.B.A",
];

const years = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Preliminary", "Final Year"];

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}

const inputCls =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-base font-bold text-emerald-900">{title}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

const faqs = [
  {
    q: "NU assignment cover page কীভাবে বানাবো?",
    a: "Template বেছে নাও, college, department, course আর নিজের তথ্য বসাও। পাশে live preview-তে cover-টা দেখা যাবে। তারপর PDF Download button চেপে print window-তে Destination-এ Save as PDF বেছে নিলেই A4 PDF তৈরি।",
  },
  {
    q: "এটা কি সত্যিই free? Login লাগবে?",
    a: "হ্যাঁ, সম্পূর্ণ free এবং login লাগে না। Honours, Degree (Pass) আর Masters — National University-এর সব ছাত্রই ব্যবহার করতে পারবে।",
  },
  {
    q: "আমার তথ্য কি কোথাও পাঠানো হয়?",
    a: "না। তোমার নাম, roll, registration — সব তথ্য শুধু তোমার নিজের browser-এ save থাকে, যাতে পরের বার আবার লিখতে না হয়। কোনো server-এ কিছু পাঠানো হয় না।",
  },
  {
    q: "Group assignment-এর cover বানানো যাবে?",
    a: "যাবে। Group assignment চালু করে সদস্যদের নাম আর roll যোগ করো। তুমিসহ সর্বোচ্চ ৮ জনের নাম cover-এ একসাথে আসবে।",
  },
  {
    q: "আমার college তালিকায় নেই, কী করবো?",
    a: "সমস্যা নেই। College-এর নামের ঘরে নিজে লিখে দিলেই হবে, তালিকাটা শুধু তাড়াতাড়ি বেছে নেওয়ার সুবিধার জন্য। College-এর logo থাকলে upload-ও করতে পারবে।",
  },
  {
    q: "Bangla cover page বানানো যাবে?",
    a: "যাবে। Template থেকে Bangla বেছে নিলে সব label বাংলায় আসবে — উপস্থাপনায়, যার নিকট উপস্থাপিত, রোল নং, শিক্ষাবর্ষসহ।",
  },
];

export default function Home() {
  const [data, setData] = useState<CoverData>(sample);
  const [template, setTemplate] = useState<TemplateId>("classic");
  const [tab, setTab] = useState<"form" | "preview">("form");
  const [scale, setScale] = useState(0.6);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);

  // আগের save করা তথ্য আর history browser থেকে ফিরিয়ে আনা
  // localStorage শুধু browser-এ থাকে, তাই mount-এর পরেই state-এ বসাতে হয়
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const current = localStorage.getItem(CURRENT_KEY);
      if (current) {
        const parsed = JSON.parse(current) as {
          data?: Partial<CoverData>;
          template?: TemplateId;
        };
        if (parsed.data) setData(normalizeData(parsed.data));
        if (parsed.template) setTemplate(parsed.template);
      }
      const savedHistory = localStorage.getItem(HISTORY_KEY);
      if (savedHistory) {
        const parsed = JSON.parse(savedHistory) as HistoryItem[];
        if (Array.isArray(parsed)) {
          setHistory(
            parsed.map((item) => ({ ...item, data: normalizeData(item.data) })),
          );
        }
      }
    } catch {
      // save করা data নষ্ট হলে sample দিয়েই শুরু হবে
    }
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // তথ্য বদলালেই auto-save (profile save)
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(CURRENT_KEY, JSON.stringify({ data, template }));
    } catch {
      // logo বড় হলে logo ছাড়া save করার চেষ্টা
      try {
        localStorage.setItem(
          CURRENT_KEY,
          JSON.stringify({ data: { ...data, logo: null }, template }),
        );
      } catch {
        // browser storage বন্ধ থাকলে চুপচাপ বাদ
      }
    }
  }, [data, template, loaded]);

  const persistHistory = (items: HistoryItem[]) => {
    setHistory(items);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
    } catch {
      const withoutLogos = items.map((item) => ({
        ...item,
        data: { ...item.data, logo: null },
      }));
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(withoutLogos));
        setHistory(withoutLogos);
      } catch {
        setMessage("Browser-এর জায়গা শেষ, history save করা গেল না। পুরোনো cover মুছে আবার চেষ্টা করো।");
      }
    }
  };

  const saveToHistory = (showMessage = true) => {
    const snapshot = JSON.stringify({ data, template });
    const isDuplicate = history.some(
      (item) => JSON.stringify({ data: item.data, template: item.template }) === snapshot,
    );
    if (isDuplicate) {
      if (showMessage) setMessage("এই cover-টা আগেই history-তে save করা আছে।");
      return;
    }
    const item: HistoryItem = {
      id: `${Date.now()}`,
      savedAt: new Date().toISOString(),
      template,
      data,
    };
    persistHistory([item, ...history].slice(0, MAX_HISTORY));
    if (showMessage) setMessage("Cover-টা history-তে save হলো ✅");
  };

  const printCover = () => {
    saveToHistory(false);
    window.print();
  };

  const loadFromHistory = (item: HistoryItem) => {
    setData(normalizeData(item.data));
    setTemplate(item.template);
    setTab("preview");
    setMessage("আগের cover-টা খুলে দিলাম। দরকারমতো বদলে আবার PDF নাও।");
  };

  const shareSite = async () => {
    const shareData = {
      title: "NUCover — NU Assignment Cover Page Maker",
      text: "জাতীয় বিশ্ববিদ্যালয়ের assignment cover page ফ্রিতে বানাও, PDF download করো:",
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        setMessage("Link copy হলো ✅ বন্ধুদের পাঠিয়ে দাও।");
      }
    } catch {
      // share বাতিল করলে কিছু করার নেই
    }
  };

  const deleteFromHistory = (id: string) => {
    persistHistory(history.filter((item) => item.id !== id));
    setMessage("History থেকে cover-টা মুছে ফেললাম।");
  };

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    const update = () => setScale(Math.min(el.clientWidth / 794, 1));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [tab]);

  const set = (key: keyof CoverData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setData((d) => ({ ...d, [key]: e.target.value }));

  const onLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () =>
      setData((d) => ({ ...d, logo: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-20 border-b border-emerald-900/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo.svg"
              alt="NUCover logo"
              className="h-11 w-11"
            />
            <div>
              <p className="text-lg font-bold leading-none">NUCover</p>
              <p className="mt-1 text-xs text-slate-500">
                NU Assignment Cover Page Maker
              </p>
            </div>
          </div>
          <button
            onClick={printCover}
            className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800"
          >
            ⬇ PDF Download
          </button>
        </div>
      </header>

      <main className="print-root mx-auto max-w-7xl px-4 py-6">
        <div className="no-print mb-6 text-center">
          <h1 className="text-2xl font-bold sm:text-3xl">
            জাতীয় বিশ্ববিদ্যালয়ের Assignment Cover Page বানাও
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-[15px] text-slate-600">
            তথ্য বসাও, পাশে live preview দেখো, তারপর A4 PDF download করো।
            Login লাগবে না, সম্পূর্ণ free।
          </p>
          <p className="mt-2 text-sm font-semibold text-emerald-800">
            💾 তোমার তথ্য এই browser-এ auto-save হচ্ছে — পরের বার খুললেই আগের
            তথ্য পেয়ে যাবে, আবার লিখতে হবে না।
          </p>
          {message && (
            <p className="mx-auto mt-3 max-w-xl rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900">
              {message}
            </p>
          )}
          <button
            onClick={shareSite}
            className="mt-4 rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-sm font-bold text-emerald-800 shadow-sm transition hover:bg-emerald-50"
          >
            🔗 বন্ধুদের share করো
          </button>
        </div>

        <div className="no-print mb-5 grid grid-cols-2 gap-2 lg:hidden">
          {(["form", "preview"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-xl px-4 py-2.5 text-sm font-bold ${
                tab === t
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-300 bg-white text-slate-700"
              }`}
            >
              {t === "form" ? "✏️ তথ্য বসাও" : "👁 Preview দেখো"}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)]">
          <div className={`no-print space-y-5 ${tab === "preview" ? "hidden lg:block" : ""}`}>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-base font-bold text-emerald-900">
                ১. Template বেছে নাও
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTemplate(t.id)}
                    className={`rounded-xl border-2 px-3 py-3 text-left transition ${
                      template === t.id
                        ? "border-emerald-700 bg-emerald-50"
                        : "border-slate-200 bg-white hover:border-emerald-300"
                    }`}
                  >
                    <span className="block text-sm font-bold">{t.name}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">{t.hint}</span>
                  </button>
                ))}
              </div>
            </section>

            <Section title="২. Assignment-এর তথ্য">
              <Field label="Cover-এর ধরন">
                <select className={inputCls} value={data.coverType} onChange={set("coverType")}>
                  {coverTypes.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.en} — {t.bn}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="জমা দেওয়ার তারিখ">
                <input type="date" className={inputCls} value={data.submissionDate} onChange={set("submissionDate")} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Assignment-এর শিরোনাম (যদি থাকে)">
                  <input className={inputCls} value={data.assignmentTitle} onChange={set("assignmentTitle")} placeholder="যেমন: Limits and Continuity-এর উপর একটি আলোচনা" />
                </Field>
              </div>
              <Field label="Course Title">
                <input className={inputCls} value={data.courseTitle} onChange={set("courseTitle")} placeholder="যেমন: Calculus" />
              </Field>
              <Field label="Course Code">
                <input className={inputCls} value={data.courseCode} onChange={set("courseCode")} placeholder="যেমন: 223701" inputMode="numeric" />
              </Field>
            </Section>

            <Section title="৩. College-এর তথ্য">
              <div className="sm:col-span-2">
                <Field label="College-এর নাম">
                  <input className={inputCls} value={data.college} onChange={set("college")} placeholder="College-এর নাম লিখতে শুরু করো, তালিকা থেকে বেছে নাও" list="colleges" />
                  <datalist id="colleges">
                    {colleges.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                  <span className="mt-1.5 block text-xs text-slate-500">
                    NU-এর {colleges.length}টা পরিচিত college তালিকায় আছে। তোমারটা না থাকলে নিজে লিখে দাও।
                  </span>
                </Field>
              </div>
              <Field label="Department / বিভাগ">
                <input className={inputCls} value={data.department} onChange={set("department")} placeholder="যেমন: Mathematics" list="departments" />
                <datalist id="departments">
                  {departments.map((d) => (
                    <option key={d} value={d} />
                  ))}
                </datalist>
              </Field>
              <Field label="College-এর logo (যদি থাকে)">
                <div className="flex items-center gap-2">
                  <input type="file" accept="image/*" onChange={onLogo} className="w-full text-sm file:mr-2 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-2 file:font-semibold file:text-emerald-800" />
                  {data.logo && (
                    <button
                      onClick={() => setData((d) => ({ ...d, logo: null }))}
                      className="shrink-0 rounded-lg border border-red-200 px-2.5 py-2 text-sm font-semibold text-red-600"
                    >
                      বাদ দাও
                    </button>
                  )}
                </div>
              </Field>
            </Section>

            <Section title="৪. তোমার তথ্য (Submitted By)">
              <Field label="তোমার নাম">
                <input className={inputCls} value={data.studentName} onChange={set("studentName")} placeholder="যেমন: MD Naimur Rahman" />
              </Field>
              <Field label="Session / শিক্ষাবর্ষ">
                <input className={inputCls} value={data.session} onChange={set("session")} placeholder="যেমন: 2023-24" />
              </Field>
              <Field label="Roll No.">
                <input className={inputCls} value={data.roll} onChange={set("roll")} placeholder="তোমার রোল নম্বর" inputMode="numeric" />
              </Field>
              <Field label="Registration No.">
                <input className={inputCls} value={data.reg} onChange={set("reg")} placeholder="তোমার রেজিস্ট্রেশন নম্বর" inputMode="numeric" />
              </Field>
              <Field label="Program">
                <select className={inputCls} value={data.program} onChange={set("program")}>
                  {programs.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </Field>
              <Field label="Year / বর্ষ">
                <select className={inputCls} value={data.year} onChange={set("year")}>
                  {years.map((y) => (
                    <option key={y}>{y}</option>
                  ))}
                </select>
              </Field>
            </Section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={data.groupEnabled}
                  onChange={(e) =>
                    setData((d) => ({ ...d, groupEnabled: e.target.checked }))
                  }
                  className="h-5 w-5 accent-emerald-700"
                />
                <span>
                  <span className="block text-base font-bold text-emerald-900">
                    Group assignment?
                  </span>
                  <span className="block text-sm text-slate-500">
                    চালু করলে cover-এ তুমিসহ সবার নাম আর roll একসাথে আসবে।
                  </span>
                </span>
              </label>

              {data.groupEnabled && (
                <div className="mt-4 space-y-3">
                  <p className="text-sm text-slate-600">
                    ১ নম্বরে তুমি নিজে ({data.studentName || "তোমার নাম"}
                    {data.roll ? `, Roll: ${data.roll}` : ""})। বাকিদের এখানে যোগ করো:
                  </p>
                  {data.groupMembers.map((member, i) => (
                    <div key={i} className="flex gap-2">
                      <input
                        className={inputCls}
                        value={member.name}
                        placeholder={`সদস্য ${i + 2}-এর নাম`}
                        onChange={(e) =>
                          setData((d) => ({
                            ...d,
                            groupMembers: d.groupMembers.map((m, j) =>
                              j === i ? { ...m, name: e.target.value } : m,
                            ),
                          }))
                        }
                      />
                      <input
                        className={`${inputCls} max-w-37.5`}
                        value={member.roll}
                        placeholder="Roll"
                        inputMode="numeric"
                        onChange={(e) =>
                          setData((d) => ({
                            ...d,
                            groupMembers: d.groupMembers.map((m, j) =>
                              j === i ? { ...m, roll: e.target.value } : m,
                            ),
                          }))
                        }
                      />
                      <button
                        onClick={() =>
                          setData((d) => ({
                            ...d,
                            groupMembers:
                              d.groupMembers.length > 1
                                ? d.groupMembers.filter((_, j) => j !== i)
                                : [{ name: "", roll: "" }],
                          }))
                        }
                        className="shrink-0 rounded-xl border border-red-200 px-3 font-semibold text-red-600"
                        aria-label="সদস্য বাদ দাও"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  <button
                    disabled={data.groupMembers.length >= MAX_MEMBERS}
                    onClick={() =>
                      setData((d) => ({
                        ...d,
                        groupMembers: [...d.groupMembers, { name: "", roll: "" }],
                      }))
                    }
                    className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    ＋ আরেকজন সদস্য যোগ করো
                  </button>
                  {data.groupMembers.length >= MAX_MEMBERS && (
                    <p className="text-sm text-slate-500">
                      সর্বোচ্চ {MAX_MEMBERS + 1} জন (তুমিসহ) রাখা যায়, যাতে cover-এ জায়গা ধরে।
                    </p>
                  )}
                </div>
              )}
            </section>

            <Section title="৫. শিক্ষকের তথ্য (Submitted To)">
              <Field label="শিক্ষকের নাম">
                <input className={inputCls} value={data.teacherName} onChange={set("teacherName")} placeholder="যেমন: Md. Abdul Karim" />
              </Field>
              <Field label="পদবি (Designation)">
                <input className={inputCls} value={data.teacherDesignation} onChange={set("teacherDesignation")} placeholder="যেমন: Lecturer / Assistant Professor" />
              </Field>
              <div className="sm:col-span-2">
                <Field label="শিক্ষকের Department (খালি রাখলে তোমার department-ই বসবে)">
                  <input className={inputCls} value={data.teacherDepartment} onChange={set("teacherDepartment")} placeholder="যেমন: Mathematics" list="departments" />
                </Field>
              </div>
            </Section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold text-emerald-900">
                  🕘 আগের cover (History)
                </h2>
                <button
                  onClick={() => saveToHistory(true)}
                  className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-800"
                >
                  এই cover-টা save করো
                </button>
              </div>
              <p className="mb-4 text-sm text-slate-500">
                PDF download করলেই cover-টা নিজে থেকে history-তে save হয়ে যাবে।
                পরে এক click-এ খুলে শুধু course বদলেই নতুন cover বানাতে পারবে।
                সর্বোচ্চ {MAX_HISTORY}টা থাকে।
              </p>
              {history.length === 0 ? (
                <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
                  এখনো কোনো cover save হয়নি। একটা PDF নিলেই এখানে দেখা যাবে।
                </p>
              ) : (
                <ul className="space-y-2">
                  {history.map((item) => {
                    const type = coverTypes.find(
                      (t) => t.value === item.data.coverType,
                    );
                    const tpl = templates.find((t) => t.id === item.template);
                    return (
                      <li
                        key={item.id}
                        className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 px-4 py-3"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-slate-800">
                            {item.data.courseTitle || type?.en || "Cover"}
                            {item.data.courseCode
                              ? ` (${item.data.courseCode})`
                              : ""}
                          </p>
                          <p className="text-xs text-slate-500">
                            {type?.en} · {tpl?.name} template ·{" "}
                            {new Date(item.savedAt).toLocaleDateString("bn-BD", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                            {item.data.groupEnabled ? " · Group" : ""}
                          </p>
                        </div>
                        <button
                          onClick={() => loadFromHistory(item)}
                          className="rounded-lg bg-emerald-700 px-3.5 py-2 text-sm font-bold text-white"
                        >
                          খোলো
                        </button>
                        <button
                          onClick={() => deleteFromHistory(item.id)}
                          className="rounded-lg border border-red-200 px-3.5 py-2 text-sm font-semibold text-red-600"
                        >
                          মুছো
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
              {history.length > 0 && (
                <button
                  onClick={() => {
                    persistHistory([]);
                    setMessage("সব history মুছে ফেললাম।");
                  }}
                  className="mt-4 text-sm font-semibold text-red-600"
                >
                  সব history মুছে ফেলো
                </button>
              )}
            </section>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={printCover}
                className="flex-1 rounded-xl bg-emerald-700 px-5 py-3.5 font-bold text-white shadow-sm transition hover:bg-emerald-800"
              >
                ⬇ PDF Download / Print
              </button>
              <button
                onClick={() => setData({ ...blank, logo: data.logo })}
                className="rounded-xl border border-slate-300 bg-white px-5 py-3.5 font-semibold text-slate-700"
              >
                সব মুছে ফেলো
              </button>
              <button
                onClick={() => setData(sample)}
                className="rounded-xl border border-slate-300 bg-white px-5 py-3.5 font-semibold text-slate-700"
              >
                Sample দেখো
              </button>
            </div>
            <p className="text-sm text-slate-500">
              PDF পেতে: Download button চাপো → print window-তে Destination-এ{" "}
              <b>Save as PDF</b> বেছে নাও → Save। Paper size A4 রাখো।
            </p>
          </div>

          <div className={`print-preview ${tab === "form" ? "hidden lg:block" : ""} lg:sticky lg:top-24`}>
            <p className="no-print mb-3 text-sm font-bold text-slate-600">
              👁 Live Preview (A4)
            </p>
            <div
              ref={previewRef}
              className="preview-wrap w-full overflow-hidden"
              style={{ height: 1123 * scale }}
            >
              <div
                className="cover-scale origin-top-left"
                style={{ transform: `scale(${scale})` }}
              >
                <Cover data={data} template={template} />
              </div>
            </div>
            <button
              onClick={printCover}
              className="no-print mt-5 w-full rounded-xl bg-emerald-700 px-5 py-3.5 font-bold text-white shadow-sm transition hover:bg-emerald-800"
            >
              ⬇ এই cover-টা PDF download করো
            </button>
          </div>
        </div>

        <section className="no-print mx-auto mt-14 max-w-3xl">
          <h2 className="text-center text-xl font-bold sm:text-2xl">
            মাত্র ৩ ধাপে cover page তৈরি
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ["১. Template বেছে নাও", "Classic NU, Modern, Border আর Bangla — পছন্দমতো একটা।"],
              ["২. তথ্য বসাও", "College, course, নিজের আর শিক্ষকের তথ্য। একবার বসালে পরের বার auto-save থেকে আসবে।"],
              ["৩. PDF download করো", "A4 size-এ print-ready PDF, সরাসরি print বা জমা দেওয়ার জন্য।"],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-bold text-emerald-900">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-12 text-center text-xl font-bold sm:text-2xl">
            সাধারণ প্রশ্ন
          </h2>
          <div className="mt-5 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
              >
                <summary className="cursor-pointer list-none font-bold text-slate-800 marker:hidden">
                  {faq.q}
                </summary>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="no-print border-t border-slate-200 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-slate-500">
          <p>
            <b className="text-slate-700">NUCover</b> — NU ছাত্রদের জন্য ফ্রি cover
            page maker। Made by <b className="text-slate-700">MD Naimur Rahman</b>
          </p>
          <p className="mt-1 text-xs">
            এটি National University-এর অফিসিয়াল website নয়। তোমার তথ্য কোথাও
            পাঠানো হয় না, সব তোমার browser-এই থাকে।
          </p>
        </div>
      </footer>
    </div>
  );
}
