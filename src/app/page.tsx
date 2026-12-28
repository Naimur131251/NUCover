"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { colleges, departments } from "@/lib/colleges";
import { courseTitles } from "@/lib/courses";
import Cover, { coverTypes, type CoverData } from "@/components/cover";
import {
  borderById,
  borders,
  migrateOldTemplate,
  templateById,
  templates,
  type BorderStyleId,
  type TemplateDef,
} from "@/lib/templates";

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
  template: string;
  border?: BorderStyleId;
  bangla?: boolean;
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
    a: "যাবে। Template section-এ Bangla button-টা চালু করলেই যেকোনো template-এর সব label বাংলায় আসবে — উপস্থাপনায়, যার নিকট উপস্থাপিত, রোল নং, শিক্ষাবর্ষসহ। আবার click করলে English ফিরে আসবে।",
  },
  {
    q: "বন্ধুর cover-এর মতো হুবহু একই design কীভাবে পাবো?",
    a: "প্রতিটা template-এর আলাদা নাম আছে — বন্ধু নামটা বললেই gallery-তে search করে একই design বেছে নিতে পারবে। আরো সহজ: বন্ধুকে বলো \u2018এই design-এর link share করো\u2019 button চেপে link পাঠাতে; link খুললেই একই template, border আর Bangla setting নিজে থেকে বসে যাবে। Link-এ কারো নাম/roll থাকে না।",
  },
  {
    q: "কয়টা template আছে?",
    a: "১০০টা আলাদা নামের template আছে, প্রতিটার design আলাদা। Border card চাপলে popup-এ ১৬ রকম border design আসবে (None সহ), পছন্দেরটা বেছে নিলেই cover-এ বসবে।",
  },
];


function TemplateThumb({ tpl }: { tpl: TemplateDef }) {
  const P = tpl.palette;
  const line = (w: string, c = "#cbd5e1", h = 4) => (
    <div style={{ width: w, height: h, background: c }} className="rounded-full" />
  );
  return (
    <div className="relative aspect-[794/1123] w-full overflow-hidden rounded-md border border-slate-200 bg-white">
      {tpl.layout === "band" && (
        <div style={{ background: P.primary }} className="absolute inset-x-0 top-0 h-[19%]" />
      )}
      {tpl.layout === "stripe" && (
        <>
          <div style={{ background: P.primary }} className="absolute bottom-0 left-0 top-0 w-[9%]" />
          <div style={{ background: P.accent }} className="absolute bottom-0 left-[12%] top-0 w-[2.5%]" />
        </>
      )}
      {tpl.layout === "bottom-band" && (
        <div style={{ background: P.primary }} className="absolute inset-x-0 bottom-0 h-[8%]" />
      )}
      {tpl.layout === "corner" && (
        <>
          <div style={{ background: P.primary, clipPath: "polygon(0 0,100% 0,0 100%)" }} className="absolute left-0 top-0 h-[16%] w-[28%]" />
          <div style={{ background: P.accent, clipPath: "polygon(100% 0,100% 100%,0 100%)" }} className="absolute bottom-0 right-0 h-[16%] w-[28%] opacity-80" />
        </>
      )}
      {tpl.layout === "ribbon" && (
        <div style={{ background: P.primary }} className="absolute inset-x-0 top-[38%] h-[7%]" />
      )}
      <div
        className={`absolute inset-0 flex flex-col ${
          tpl.layout === "stripe" ? "items-start pl-[22%] pr-[8%]" : "items-center px-[10%]"
        } ${tpl.layout === "band" ? "pt-[5%]" : "pt-[9%]"}`}
      >
        <div
          style={{
            borderColor: tpl.layout === "band" ? "#fff" : P.primary,
            background: tpl.seal === "filled" && tpl.layout !== "band" ? P.primary : "transparent",
            borderRadius: tpl.seal === "square" ? 5 : "50%",
          }}
          className="h-[13%] aspect-square shrink-0 border-2"
        />
        <div className={`mt-[7%] flex w-full flex-col gap-[5px] ${tpl.layout === "stripe" || tpl.layout === "minimal" ? "items-start" : "items-center"}`}>
          {line("72%", tpl.layout === "band" ? "#ffffffaa" : P.primary, 5)}
          {line("52%")}
        </div>
        <div
          style={{ background: P.primary }}
          className={`mt-[16%] h-[6%] rounded-sm ${tpl.titleStyle === "pill" ? "w-[58%] rounded-full" : "w-[64%]"}`}
        />
        <div className="mt-[9%] flex w-full flex-col items-center gap-[5px]">
          {line("58%")}
          {line("44%")}
        </div>
        <div className="mt-auto mb-[13%] grid w-full grid-cols-2 gap-[8%]">
          <div className="flex flex-col gap-[5px]">{line("90%")}{line("75%")}{line("82%")}</div>
          <div className="flex flex-col gap-[5px]">{line("90%")}{line("70%")}{line("80%")}</div>
        </div>
      </div>
    </div>
  );
}

function BorderThumb({ id, color }: { id: BorderStyleId; color: string }) {
  const inner: React.CSSProperties = { position: "absolute", inset: 5 };
  switch (id) {
    case "none":
      return <div className="relative h-14 w-full rounded-md bg-slate-50" />;
    case "simple":
      inner.border = `2px solid ${color}`; break;
    case "double":
      inner.border = `3px double ${color}`; break;
    case "thin-double":
      inner.border = `1px solid ${color}`; inner.boxShadow = `inset 0 0 0 2px #fff, inset 0 0 0 3px ${color}`; break;
    case "thick":
      inner.border = `5px solid ${color}`; break;
    case "dashed":
      inner.border = `2px dashed ${color}`; break;
    case "dotted":
      inner.border = `3px dotted ${color}`; break;
    case "rounded":
      inner.border = `2px solid ${color}`; inner.borderRadius = 12; break;
    case "inset":
      inner.border = `2px solid ${color}`; inner.boxShadow = `inset 0 0 0 3px #fff, inset 0 0 0 4px ${color}`; break;
    case "triple":
      inner.border = `2px solid ${color}`; inner.boxShadow = `inset 0 0 0 3px #fff, inset 0 0 0 4px ${color}, inset 0 0 0 6px #fff, inset 0 0 0 7px ${color}`; break;
    case "side-bars":
      return (
        <div className="relative h-14 w-full rounded-md bg-white">
          <div style={{ background: color }} className="absolute bottom-1 left-1.5 top-1 w-[4px]" />
          <div style={{ background: color }} className="absolute bottom-1 right-1.5 top-1 w-[4px]" />
        </div>
      );
    case "top-bottom":
      return (
        <div className="relative h-14 w-full rounded-md bg-white">
          <div style={{ background: color }} className="absolute left-2 right-2 top-1.5 h-[3px]" />
          <div style={{ background: color }} className="absolute bottom-1.5 left-2 right-2 h-[3px]" />
        </div>
      );
    case "corner":
    case "corner-bold":
    case "diamond": {
      const w = id === "corner-bold" ? 4 : 2;
      const c = (s: React.CSSProperties) => (
        <div style={{ position: "absolute", width: 15, height: 15, ...s }} />
      );
      return (
        <div className="relative h-14 w-full rounded-md bg-white">
          {c({ left: 4, top: 4, borderLeft: `${w}px solid ${color}`, borderTop: `${w}px solid ${color}` })}
          {c({ right: 4, top: 4, borderRight: `${w}px solid ${color}`, borderTop: `${w}px solid ${color}` })}
          {c({ left: 4, bottom: 4, borderLeft: `${w}px solid ${color}`, borderBottom: `${w}px solid ${color}` })}
          {c({ right: 4, bottom: 4, borderRight: `${w}px solid ${color}`, borderBottom: `${w}px solid ${color}` })}
          {id === "diamond" && (
            <div style={{ background: color }} className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45" />
          )}
        </div>
      );
    }
    case "ribbon-frame":
      inner.border = `2px solid ${color}`;
      return (
        <div className="relative h-14 w-full rounded-md bg-white">
          <div style={inner} />
          <div style={{ background: color }} className="absolute left-1/2 top-0 h-2.5 w-8 -translate-x-1/2" />
        </div>
      );
    default:
      inner.border = `2px solid ${color}`;
  }
  return (
    <div className="relative h-14 w-full rounded-md bg-white">
      <div style={inner} />
    </div>
  );
}

export default function Home() {
  const [data, setData] = useState<CoverData>(sample);
  const [templateId, setTemplateId] = useState("classic-nu");
  const [borderId, setBorderId] = useState<BorderStyleId>("none");
  const [bangla, setBangla] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [borderOpen, setBorderOpen] = useState(false);
  const [pasteLink, setPasteLink] = useState("");
  const [gallerySearch, setGallerySearch] = useState("");
  const template = templateById(templateId);
  const border = borderById(borderId);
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
          template?: string;
          templateId?: string;
          borderId?: BorderStyleId;
          bangla?: boolean;
        };
        if (parsed.data) setData(normalizeData(parsed.data));
        if (parsed.templateId) {
          setTemplateId(templateById(parsed.templateId).id);
          if (parsed.borderId) setBorderId(borderById(parsed.borderId).id);
          setBangla(Boolean(parsed.bangla));
        } else if (parsed.template) {
          const migrated = migrateOldTemplate(parsed.template);
          if (migrated) {
            setTemplateId(migrated.templateId);
            setBorderId(migrated.borderId);
            setBangla(migrated.bangla);
          }
        }
      }
      const savedHistory = localStorage.getItem(HISTORY_KEY);
      if (savedHistory) {
        const parsed = JSON.parse(savedHistory) as HistoryItem[];
        if (Array.isArray(parsed)) {
          setHistory(
            parsed.map((item) => {
              const migrated = migrateOldTemplate(item.template);
              return {
                ...item,
                data: normalizeData(item.data),
                template: migrated ? migrated.templateId : templateById(item.template).id,
                border: item.border ?? migrated?.borderId ?? "none",
                bangla: item.bangla ?? migrated?.bangla ?? false,
              };
            }),
          );
        }
      }
      // Share link (?t=template&b=border&bn=1&type=assignment) থাকলে সেই design বসবে।
      // Link-এ কোনো ব্যক্তিগত তথ্য থাকে না, শুধু design-এর পছন্দ।
      const params = new URLSearchParams(window.location.search);
      const sharedTemplate = params.get("t");
      if (sharedTemplate && templates.some((x) => x.id === sharedTemplate)) {
        setTemplateId(sharedTemplate);
        setBorderId(borderById(params.get("b")).id);
        setBangla(params.get("bn") === "1");
        const sharedType = params.get("type");
        if (sharedType && coverTypes.some((x) => x.value === sharedType)) {
          setData((d) => ({ ...d, coverType: sharedType }));
        }
        setMessage(
          `বন্ধুর পাঠানো design বসে গেছে: ${templateById(sharedTemplate).name} template। এখন শুধু নিজের তথ্য বসাও।`,
        );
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
      localStorage.setItem(CURRENT_KEY, JSON.stringify({ data, templateId, borderId, bangla }));
    } catch {
      // logo বড় হলে logo ছাড়া save করার চেষ্টা
      try {
        localStorage.setItem(
          CURRENT_KEY,
          JSON.stringify({ data: { ...data, logo: null }, templateId, borderId, bangla }),
        );
      } catch {
        // browser storage বন্ধ থাকলে চুপচাপ বাদ
      }
    }
  }, [data, templateId, borderId, bangla, loaded]);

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
    const snapshot = JSON.stringify({ data, templateId, borderId, bangla });
    const isDuplicate = history.some(
      (item) =>
        JSON.stringify({
          data: item.data,
          templateId: item.template,
          borderId: item.border ?? "none",
          bangla: item.bangla ?? false,
        }) === snapshot,
    );
    if (isDuplicate) {
      if (showMessage) setMessage("এই cover-টা আগেই history-তে save করা আছে।");
      return;
    }
    const item: HistoryItem = {
      id: `${Date.now()}`,
      savedAt: new Date().toISOString(),
      template: templateId,
      border: borderId,
      bangla,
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
    setTemplateId(templateById(item.template).id);
    setBorderId(borderById(item.border).id);
    setBangla(Boolean(item.bangla));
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


  const shareDesignLink = async () => {
    const params = new URLSearchParams({
      t: templateId,
      b: borderId,
      bn: bangla ? "1" : "0",
      type: data.coverType,
    });
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setMessage(
        `Design-এর link copy হলো ✅ বন্ধু link খুললেই ${template.name} template, ${border.name} border${bangla ? ", Bangla label" : ""} পেয়ে যাবে। Link-এ তোমার নাম/roll নেই।`,
      );
    } catch {
      setMessage(`Link-টা copy করে বন্ধুকে পাঠাও: ${url}`);
    }
  };

  const applySharedLink = () => {
    try {
      const url = new URL(pasteLink.trim());
      const params = url.searchParams;
      const sharedTemplate = params.get("t");
      if (!sharedTemplate || !templates.some((x) => x.id === sharedTemplate)) {
        setMessage("এই link-এ কোনো design পাওয়া গেল না। বন্ধুর পাঠানো পুরো link-টা বসাও।");
        return;
      }
      setTemplateId(sharedTemplate);
      setBorderId(borderById(params.get("b")).id);
      setBangla(params.get("bn") === "1");
      const sharedType = params.get("type");
      if (sharedType && coverTypes.some((x) => x.value === sharedType)) {
        setData((d) => ({ ...d, coverType: sharedType }));
      }
      setShareOpen(false);
      setPasteLink("");
      setMessage(
        `বন্ধুর design বসে গেছে: ${templateById(sharedTemplate).name} template। এখন শুধু নিজের তথ্য বসাও।`,
      );
    } catch {
      setMessage("Link-টা ঠিকমতো বসাও, তারপর আবার চেষ্টা করো।");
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


  const filteredTemplates = useMemo(() => {
    const q = gallerySearch.trim().toLowerCase();
    if (!q) return templates;
    return templates.filter(
      (tpl) =>
        tpl.name.toLowerCase().includes(q) ||
        tpl.hint.includes(gallerySearch.trim()),
    );
  }, [gallerySearch]);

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
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-emerald-900">
                  ১. Template বেছে নাও
                </h2>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                  এখন: {template.name}
                </span>
              </div>
              <p className="mb-4 text-sm text-slate-500">
                মোট {templates.length}টা আলাদা নামের design আছে। বন্ধুকে নামটা
                বললেই সে search করে একই design পেয়ে যাবে।
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  {
                    name: template.name,
                    hint: "সব design দেখতে click করো",
                    active: true,
                    onClick: () => setGalleryOpen(true),
                  },
                  {
                    name: "Border",
                    hint: "চারপাশে frame",
                    active: borderId !== "none",
                    onClick: () => setBorderOpen(true),
                  },
                  {
                    name: "Bangla",
                    hint: "সব label বাংলায়",
                    active: bangla,
                    onClick: () => setBangla((v) => !v),
                  },
                  {
                    name: "🔗 Share",
                    hint: "বন্ধুকে design পাঠাও",
                    active: false,
                    onClick: () => setShareOpen(true),
                  },
                ].map((card) => (
                  <button
                    key={card.name}
                    onClick={card.onClick}
                    aria-pressed={card.active}
                    className={`rounded-xl border-2 p-4 text-left transition ${
                      card.active
                        ? "border-emerald-700 bg-emerald-50"
                        : "border-slate-200 bg-white hover:border-emerald-300"
                    }`}
                  >
                    <span className="block break-words font-bold leading-snug" title={card.name}>{card.name}</span>
                    <span className="mt-1 block text-sm text-slate-500">
                      {card.hint}
                    </span>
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
                <input className={inputCls} value={data.courseTitle} onChange={set("courseTitle")} placeholder="তালিকা থেকে বেছে নাও, বা নিজে লেখো" list="course-titles" />
                <datalist id="course-titles">
                  {courseTitles.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                <span className="mt-1.5 block text-xs text-slate-500">
                  {courseTitles.length}টা পরিচিত course তালিকায় আছে। তোমারটা না থাকলে নিজে লিখে দাও।
                </span>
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
                <input className={inputCls} value={data.session} onChange={set("session")} placeholder="তালিকা থেকে বেছে নাও, বা নিজে লেখো" list="sessions" />
                <datalist id="sessions">
                  {Array.from({ length: 16 }, (_, i) => 2015 + i).map((y) => (
                    <option key={y} value={`${y}-${String(y + 1).slice(2)}`} />
                  ))}
                </datalist>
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
                        className={`${inputCls} max-w-[150px]`}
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
                    const tpl = templateById(item.template);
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
                            {type?.en} · {tpl.name} template · {borderById(item.border).name} border{item.bangla ? " · বাংলা" : ""} ·{" "}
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
                <Cover data={data} template={template} border={border} bangla={bangla} />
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
              ["১. Template বেছে নাও", "১০০টা নামের design থেকে পছন্দমতো একটা, সাথে Border আর Bangla card নিজের মতো সাজাও।"],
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


      {borderOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 sm:items-center sm:p-6"
          onClick={() => setBorderOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Border design"
        >
          <div
            className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-slate-200 p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-emerald-900">
                  🖼 Border design ({borders.length}টা)
                </h2>
                <button
                  onClick={() => setBorderOpen(false)}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold text-slate-700"
                >
                  ✕ বন্ধ করো
                </button>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                পছন্দের border-এ click করলেই cover-এ বসে যাবে। Border না
                চাইলে <b>None</b> বেছে নাও। এখন বেছে নেওয়া: <b>{border.name}</b>
              </p>
            </div>
            <div className="overflow-y-auto p-5">
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {borders.map((b) => (
                  <button
                    key={b.id}
                    title={`${b.name} — ${b.hint}`}
                    onClick={() => {
                      setBorderId(b.id);
                      setBorderOpen(false);
                    }}
                    className={`rounded-xl border-2 p-2 text-left transition ${
                      borderId === b.id
                        ? "border-emerald-700 bg-emerald-50"
                        : "border-slate-200 bg-white hover:border-emerald-300"
                    }`}
                  >
                    <BorderThumb id={b.id} color={template.palette.primary} />
                    <span className="mt-2 block truncate text-[13px] font-bold">
                      {b.name}
                    </span>
                    <span className="block truncate text-[11px] text-slate-500">
                      {b.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {shareOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 sm:items-center sm:p-6"
          onClick={() => setShareOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Design share"
        >
          <div
            className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-emerald-900">
                🔗 Design share
              </h2>
              <button
                onClick={() => setShareOpen(false)}
                className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold text-slate-700"
              >
                ✕ বন্ধ করো
              </button>
            </div>

            <button
              onClick={async () => {
                await shareDesignLink();
                setShareOpen(false);
              }}
              className="mt-5 w-full rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-4 text-left transition hover:border-emerald-500"
            >
              <span className="block font-bold text-emerald-950">
                ১. এই design-এর link share করো
              </span>
              <span className="mt-1 block text-sm text-slate-600">
                এখনকার {template.name} template-এর link copy হবে। বন্ধু
                খুললেই হুবহু এই design পেয়ে যাবে। Link-এ তোমার নাম/roll
                থাকে না।
              </span>
            </button>

            <div className="mt-4 rounded-2xl border-2 border-slate-200 p-4">
              <p className="font-bold text-emerald-950">
                ২. Share link-এর cover ব্যবহার করো
              </p>
              <p className="mt-1 text-sm text-slate-600">
                বন্ধুর পাঠানো link-টা এখানে বসাও, তার design-টাই তোমার
                cover-এ বসে যাবে।
              </p>
              <input
                value={pasteLink}
                onChange={(e) => setPasteLink(e.target.value)}
                placeholder="বন্ধুর পাঠানো link বসাও"
                className={`${inputCls} mt-3`}
              />
              <button
                onClick={applySharedLink}
                className="mt-3 w-full rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white transition hover:bg-emerald-800"
              >
                এই design-টা ব্যবহার করো
              </button>
            </div>
          </div>
        </div>
      )}

      {galleryOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 sm:items-center sm:p-6"
          onClick={() => setGalleryOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Template gallery"
        >
          <div
            className="flex max-h-[92vh] w-full max-w-5xl flex-col rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-slate-200 p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-emerald-900">
                  🎨 সব Template ({templates.length}টা)
                </h2>
                <button
                  onClick={() => setGalleryOpen(false)}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold text-slate-700"
                >
                  ✕ বন্ধ করো
                </button>
              </div>
              <input
                autoFocus
                value={gallerySearch}
                onChange={(e) => setGallerySearch(e.target.value)}
                placeholder="Template-এর নাম লিখে search করো — যেমন: Royal Blue"
                className={`${inputCls} mt-4`}
              />
              <p className="mt-2 text-sm text-slate-500">
                {filteredTemplates.length}টা design পাওয়া গেছে। পছন্দেরটায়
                click করলেই cover-এ বসে যাবে।
              </p>
            </div>
            <div className="overflow-y-auto p-5">
              {filteredTemplates.length === 0 ? (
                <p className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
                  এই নামে কোনো template নেই। নামটা ঠিক করে আবার লিখো।
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {filteredTemplates.map((tpl) => (
                    <button
                      key={tpl.id}
                      onClick={() => {
                        setTemplateId(tpl.id);
                        setGalleryOpen(false);
                        setMessage(`${tpl.name} template বসে গেছে ✅`);
                      }}
                      className={`rounded-2xl border-2 p-2.5 text-left transition ${
                        templateId === tpl.id
                          ? "border-emerald-700 bg-emerald-50"
                          : "border-slate-200 bg-white hover:border-emerald-300"
                      }`}
                    >
                      <TemplateThumb tpl={tpl} />
                      <span className="mt-2 block text-[13px] font-bold leading-tight">
                        {tpl.name}
                        {templateId === tpl.id ? " ✓" : ""}
                      </span>
                      <span className="block text-[11px] text-slate-500">{tpl.hint}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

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
