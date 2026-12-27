"use client";

import { useEffect, useRef, useState } from "react";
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
};

const templates: { id: TemplateId; name: string; hint: string }[] = [
  { id: "classic", name: "Classic NU", hint: "সাধারণ, সব জায়গায় চলবে" },
  { id: "modern", name: "Modern", hint: "রঙিন header" },
  { id: "border", name: "Border", hint: "চারপাশে frame" },
  { id: "bangla", name: "Bangla", hint: "সব label বাংলায়" },
];

const departments = [
  "Bangla", "English", "Mathematics", "Physics", "Chemistry", "Botany",
  "Zoology", "Economics", "Political Science", "History",
  "Islamic History and Culture", "Philosophy", "Sociology", "Psychology",
  "Geography and Environment", "Accounting", "Management", "Finance and Banking",
  "Marketing", "Islamic Studies", "Arabic", "Sanskrit", "Home Economics",
  "Social Work", "Statistics", "Computer Science", "BBA", "CSE",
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

export default function Home() {
  const [data, setData] = useState<CoverData>(sample);
  const [template, setTemplate] = useState<TemplateId>("classic");
  const [tab, setTab] = useState<"form" | "preview">("form");
  const [scale, setScale] = useState(0.6);
  const previewRef = useRef<HTMLDivElement>(null);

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
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-lg font-bold text-white">
              N
            </div>
            <div>
              <p className="text-lg font-bold leading-none">NUCover</p>
              <p className="mt-1 text-xs text-slate-500">
                NU Assignment Cover Page Maker
              </p>
            </div>
          </div>
          <button
            onClick={() => window.print()}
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
                  <input className={inputCls} value={data.college} onChange={set("college")} placeholder="যেমন: Padma Government College, Rajshahi" />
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

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => window.print()}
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
              onClick={() => window.print()}
              className="no-print mt-5 w-full rounded-xl bg-emerald-700 px-5 py-3.5 font-bold text-white shadow-sm transition hover:bg-emerald-800"
            >
              ⬇ এই cover-টা PDF download করো
            </button>
          </div>
        </div>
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
