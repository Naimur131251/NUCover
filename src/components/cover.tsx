import type {
  BorderDef,
  FontId,
  TemplateDef,
} from "@/lib/templates";

export type TemplateId = string;

export interface CoverData {
  coverType: string;
  assignmentTitle: string;
  courseTitle: string;
  courseCode: string;
  college: string;
  department: string;
  program: string;
  year: string;
  session: string;
  studentName: string;
  roll: string;
  reg: string;
  teacherName: string;
  teacherDesignation: string;
  teacherDepartment: string;
  submissionDate: string;
  logo: string | null;
  groupEnabled: boolean;
  groupMembers: { name: string; roll: string }[];
}

export const coverTypes = [
  { value: "assignment", en: "Assignment", bn: "অ্যাসাইনমেন্ট" },
  { value: "incourse", en: "In-course Assignment", bn: "ইন-কোর্স অ্যাসাইনমেন্ট" },
  { value: "term-paper", en: "Term Paper", bn: "টার্ম পেপার" },
  { value: "practical", en: "Practical / Lab Report", bn: "ব্যবহারিক / ল্যাব রিপোর্ট" },
];

const labels = {
  en: {
    courseTitle: "Course Title",
    courseCode: "Course Code",
    submittedBy: "Submitted By",
    submittedTo: "Submitted To",
    name: "Name",
    roll: "Roll No.",
    reg: "Reg. No.",
    session: "Session",
    department: "Department",
    year: "Year",
    designation: "Designation",
    date: "Date of Submission",
    members: "Group Members",
  },
  bn: {
    courseTitle: "কোর্সের নাম",
    courseCode: "কোর্স কোড",
    submittedBy: "উপস্থাপনায়",
    submittedTo: "যার নিকট উপস্থাপিত",
    name: "নাম",
    roll: "রোল নং",
    reg: "রেজিস্ট্রেশন নং",
    session: "শিক্ষাবর্ষ",
    department: "বিভাগ",
    year: "বর্ষ",
    designation: "পদবি",
    date: "জমা দেওয়ার তারিখ",
    members: "দলের সদস্য",
  },
};

const SERIF = "var(--font-noto-serif), Georgia, 'Times New Roman', serif";
const SANS = "var(--font-hind), system-ui, 'Segoe UI', sans-serif";

function fonts(font: FontId): { body: string; heading: string } {
  switch (font) {
    case "sans":
      return { body: SANS, heading: SANS };
    case "mixed":
      return { body: SANS, heading: SERIF };
    case "elegant":
      return { body: SERIF, heading: "Georgia, var(--font-noto-serif), serif" };
    default:
      return { body: SERIF, heading: SERIF };
  }
}

function formatDate(value: string, bangla: boolean) {
  if (!value) return "—";
  const d = new Date(`${value}T00:00:00`);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(bangla ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function Cover({
  data,
  template,
  border,
  bangla,
  showDate = true,
  showSignature = true,
}: {
  data: CoverData;
  template: TemplateDef;
  border: BorderDef;
  bangla: boolean;
  showDate?: boolean;
  showSignature?: boolean;
}) {
  const P = template.palette;
  const F = fonts(template.font);
  const L = bangla ? labels.bn : labels.en;
  const type = coverTypes.find((t) => t.value === data.coverType) ?? coverTypes[0];
  const typeLabel = bangla ? type.bn : type.en;
  const dept = data.department || "—";
  const teacherDept = data.teacherDepartment || dept;
  const deptLine = bangla ? `${dept} বিভাগ` : `Department of ${dept}`;

  const byRows: [string, string][] = [
    [L.name, data.studentName],
    [L.roll, data.roll],
    [L.reg, data.reg],
    [L.department, dept],
    [L.year, [data.program, data.year].filter(Boolean).join(", ")],
    [L.session, data.session],
  ];
  const toRows: [string, string][] = [
    [L.name, data.teacherName],
    [L.designation, data.teacherDesignation],
    [L.department, teacherDept],
    ["", data.college],
  ];
  const members = data.groupEnabled
    ? [
        { name: data.studentName, roll: data.roll },
        ...(data.groupMembers ?? []).filter((m) => m.name.trim() || m.roll.trim()),
      ]
    : [];

  // ---------------------------------------------------------- small pieces
  const seal = (size = 104, onDark = false) => {
    if (data.logo) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={data.logo}
          alt="College logo"
          style={{ width: size, height: size }}
          className="rounded-full object-contain"
        />
      );
    }
    const fg = onDark ? "#fff" : P.primary;
    const base: React.CSSProperties = {
      width: size,
      height: size,
      color: template.seal === "filled" && !onDark ? "#fff" : fg,
      background:
        template.seal === "filled"
          ? onDark
            ? "rgba(255,255,255,0.18)"
            : P.primary
          : "transparent",
      border:
        template.seal === "double"
          ? `6px double ${fg}`
          : template.seal === "filled"
            ? `2px solid ${onDark ? "rgba(255,255,255,0.7)" : P.primary}`
            : `3px solid ${fg}`,
      borderRadius: template.seal === "square" ? 22 : "50%",
    };
    return (
      <div style={base} className="flex shrink-0 flex-col items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          style={{ width: size * 0.36, height: size * 0.36 }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <path d="M12 6c-1.8-1.5-4-2-7-2v14c3 0 5.2.5 7 2 1.8-1.5 4-2 7-2V4c-3 0-5.2.5-7 2Z" />
          <path d="M12 6v14" />
        </svg>
        <span
          style={{ fontSize: size * 0.15, letterSpacing: "0.25em" }}
          className="mt-0.5 font-bold"
        >
          NU
        </span>
      </div>
    );
  };

  const deco = (() => {
    switch (template.deco) {
      case "diamonds":
        return (
          <p style={{ color: P.accent }} className="text-[15px] tracking-[0.6em]">
            ◆ ◆ ◆
          </p>
        );
      case "dots":
        return (
          <p style={{ color: P.accent }} className="text-[13px] tracking-[0.5em]">
            ● ● ● ● ●
          </p>
        );
      case "stars":
        return (
          <p style={{ color: P.accent }} className="text-[15px] tracking-[0.6em]">
            ★ ★ ★
          </p>
        );
      case "rules":
        return (
          <div className="flex w-[220px] flex-col items-center gap-[5px]">
            <div style={{ background: P.primary }} className="h-[3px] w-full" />
            <div style={{ background: P.accent }} className="h-[1.5px] w-2/3" />
          </div>
        );
      default:
        return null;
    }
  })();

  const titleBlock = (align: "center" | "left" = "center") => {
    const style = template.layout === "badge" ? "pill" : template.titleStyle;
    const title =
      style === "pill" ? (
        <span
          style={{ background: P.primary, fontFamily: F.heading }}
          className="inline-block rounded-full px-10 py-3 text-[30px] font-bold uppercase tracking-wide text-white"
        >
          {typeLabel}
        </span>
      ) : style === "boxed" ? (
        <span
          style={{ borderColor: P.primary, color: P.primary, fontFamily: F.heading }}
          className="inline-block border-[3px] px-9 py-2.5 text-[32px] font-bold uppercase tracking-wide"
        >
          {typeLabel}
        </span>
      ) : style === "smallcaps" ? (
        <span
          style={{ color: P.primary, fontFamily: F.heading }}
          className="text-[20px] font-bold uppercase tracking-[0.35em]"
        >
          {typeLabel}
        </span>
      ) : style === "plain" ? (
        <span
          style={{ color: P.primary, fontFamily: F.heading }}
          className="text-[40px] font-bold uppercase tracking-wide"
        >
          {typeLabel}
        </span>
      ) : (
        <span
          style={{ borderColor: P.primary, fontFamily: F.heading }}
          className="inline-block border-b-4 pb-2 text-[38px] font-bold uppercase tracking-wide"
        >
          {typeLabel}
        </span>
      );
    return (
      <div className={align === "center" ? "text-center" : "text-left"}>
        {title}
        {data.assignmentTitle && (
          <p
            style={{ fontFamily: F.heading }}
            className={`mt-5 max-w-[600px] break-words text-[25px] font-semibold leading-snug ${
              align === "center" ? "mx-auto" : ""
            }`}
          >
            {data.assignmentTitle}
          </p>
        )}
        {deco && (
          <div className={`mt-5 flex ${align === "center" ? "justify-center" : ""}`}>
            {deco}
          </div>
        )}
      </div>
    );
  };

  const course = (align: "center" | "left" = "center") => (
    <div
      style={
        template.infoStyle === "cards" || template.layout === "badge"
          ? { background: P.soft }
          : { borderColor: P.primary }
      }
      className={`w-full max-w-[560px] space-y-2 px-6 py-4 ${
        template.infoStyle === "cards" || template.layout === "badge"
          ? "rounded-2xl"
          : "border-y-2"
      } ${align === "center" ? "mx-auto text-center" : "text-left"}`}
    >
      <p className="text-[19px]">
        <span className="font-bold">{L.courseTitle}:</span> {data.courseTitle || "—"}
      </p>
      <p className="text-[19px]">
        <span className="font-bold">{L.courseCode}:</span> {data.courseCode || "—"}
      </p>
    </div>
  );

  const rowLine = ([k, v]: [string, string], i: number) => {
    if (!k)
      return (
        <p key={i} className="break-words pl-[128px] text-[17px] leading-snug">
          {v || "—"}
        </p>
      );
    if (template.infoStyle === "dotted")
      return (
        <div key={i} className="flex items-baseline gap-2 text-[17px] leading-snug">
          <span className="shrink-0 font-semibold">{k}</span>
          <span className="min-w-4 flex-1 border-b border-dotted border-slate-400" />
          <span className="min-w-0 break-words text-right">{v || "—"}</span>
        </div>
      );
    if (template.infoStyle === "table")
      return (
        <div
          key={i}
          style={{ borderColor: `${P.primary}33` }}
          className="flex gap-2 border-b py-[5px] text-[16.5px] leading-snug last:border-b-0"
        >
          <span className="w-[118px] shrink-0 font-semibold">{k}</span>
          <span className="shrink-0">:</span>
          <span className="min-w-0 break-words">{v || "—"}</span>
        </div>
      );
    return (
      <div key={i} className="flex gap-2 text-[17px] leading-snug">
        <span className="w-[118px] shrink-0 font-semibold">{k}</span>
        <span className="shrink-0">:</span>
        <span className="min-w-0 break-words">{v || "—"}</span>
      </div>
    );
  };

  const infoBox = (heading: string, content: React.ReactNode) => {
    const head = (
      <h3
        style={{ borderColor: P.primary, color: P.primary, fontFamily: F.heading }}
        className="mb-3 inline-block border-b-2 pb-1 text-[20px] font-bold"
      >
        {heading}
      </h3>
    );
    if (template.infoStyle === "cards" || template.layout === "table-card")
      return (
        <div
          style={{ background: P.soft, borderColor: `${P.primary}26` }}
          className="h-full rounded-2xl border p-5"
        >
          {head}
          {content}
        </div>
      );
    return (
      <div>
        {head}
        {content}
      </div>
    );
  };

  const byContent = data.groupEnabled ? (
    <div className="space-y-2">
      <ol className="space-y-1.5">
        {members.map((m, i) => (
          <li key={i} className="break-words text-[17px] leading-snug">
            <span className="font-semibold">{i + 1}.</span> {m.name || "—"}
            {m.roll && (
              <span className="text-slate-600">
                {" "}
                ({L.roll}: {m.roll})
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="space-y-2 pt-2">
        {rowLine([L.department, dept], 90)}
        {rowLine([L.year, [data.program, data.year].filter(Boolean).join(", ")], 91)}
        {rowLine([L.session, data.session], 92)}
      </div>
    </div>
  ) : (
    <div className={template.infoStyle === "table" ? "" : "space-y-2"}>
      {byRows.map(rowLine)}
    </div>
  );

  const submitted = (
    <div className="grid grid-cols-2 gap-8">
      {infoBox(data.groupEnabled ? L.members : L.submittedBy, byContent)}
      {infoBox(
        L.submittedTo,
        <div className={template.infoStyle === "table" ? "" : "space-y-2"}>
          {toRows.map(rowLine)}
        </div>,
      )}
    </div>
  );

  const dateLine = (align: "center" | "left" = "center") =>
    showDate ? (
      <p className={`text-[17px] ${align === "center" ? "text-center" : ""}`}>
        <span className="font-bold">{L.date}:</span>{" "}
        {formatDate(data.submissionDate, bangla)}
      </p>
    ) : null;

  const centerHeader = (sealSize = 104) => (
    <div className="flex flex-col items-center text-center">
      {seal(sealSize)}
      <h1
        style={{ fontFamily: F.heading }}
        className="mt-6 break-words text-[36px] font-bold leading-tight"
      >
        {data.college || "College Name"}
      </h1>
      <p className="mt-2 text-[22px]">{deptLine}</p>
    </div>
  );

  // ---------------------------------------------------------- border overlay
  const borderOverlay = (() => {
    const c = P.primary;
    const a = P.accent;
    const abs = "pointer-events-none absolute z-10";
    switch (border.id) {
      case "none":
        return null;
      case "simple":
        return <div className={abs} style={{ inset: 30, border: `2.5px solid ${c}` }} />;
      case "double":
        return (
          <>
            <div className={abs} style={{ inset: 28, border: `3px solid ${c}` }} />
            <div className={abs} style={{ inset: 38, border: `1px solid ${c}` }} />
          </>
        );
      case "thin-double":
        return (
          <>
            <div className={abs} style={{ inset: 30, border: `1px solid ${c}` }} />
            <div className={abs} style={{ inset: 36, border: `1px solid ${a}` }} />
          </>
        );
      case "thick":
        return <div className={abs} style={{ inset: 26, border: `9px solid ${c}` }} />;
      case "dashed":
        return <div className={abs} style={{ inset: 30, border: `3px dashed ${c}` }} />;
      case "dotted":
        return <div className={abs} style={{ inset: 30, border: `4px dotted ${c}` }} />;
      case "rounded":
        return (
          <div
            className={abs}
            style={{ inset: 28, border: `3px solid ${c}`, borderRadius: 36 }}
          />
        );
      case "inset":
        return (
          <div
            className={abs}
            style={{
              inset: 24,
              border: `2px solid ${c}`,
              boxShadow: `inset 0 0 0 6px #fff, inset 0 0 0 8px ${a}`,
            }}
          />
        );
      case "triple":
        return (
          <>
            <div className={abs} style={{ inset: 24, border: `2px solid ${c}` }} />
            <div className={abs} style={{ inset: 32, border: `1px solid ${a}` }} />
            <div className={abs} style={{ inset: 38, border: `2px solid ${c}` }} />
          </>
        );
      case "side-bars":
        return (
          <>
            <div className={abs} style={{ left: 22, top: 40, bottom: 40, width: 7, background: c }} />
            <div className={abs} style={{ right: 22, top: 40, bottom: 40, width: 7, background: c }} />
            <div className={abs} style={{ left: 36, top: 40, bottom: 40, width: 2, background: a }} />
            <div className={abs} style={{ right: 36, top: 40, bottom: 40, width: 2, background: a }} />
          </>
        );
      case "top-bottom":
        return (
          <>
            <div className={abs} style={{ left: 44, right: 44, top: 30, height: 5, background: c }} />
            <div className={abs} style={{ left: 44, right: 44, top: 42, height: 1.5, background: a }} />
            <div className={abs} style={{ left: 44, right: 44, bottom: 30, height: 5, background: c }} />
            <div className={abs} style={{ left: 44, right: 44, bottom: 42, height: 1.5, background: a }} />
          </>
        );
      case "corner":
      case "corner-bold": {
        const w = border.id === "corner-bold" ? 7 : 3.5;
        const len = border.id === "corner-bold" ? 92 : 76;
        const off = 28;
        const corner = (style: React.CSSProperties) => (
          <div className={abs} style={{ width: len, height: len, ...style }} />
        );
        return (
          <>
            {corner({ left: off, top: off, borderLeft: `${w}px solid ${c}`, borderTop: `${w}px solid ${c}` })}
            {corner({ right: off, top: off, borderRight: `${w}px solid ${c}`, borderTop: `${w}px solid ${c}` })}
            {corner({ left: off, bottom: off, borderLeft: `${w}px solid ${c}`, borderBottom: `${w}px solid ${c}` })}
            {corner({ right: off, bottom: off, borderRight: `${w}px solid ${c}`, borderBottom: `${w}px solid ${c}` })}
            <div className={abs} style={{ inset: 40, border: `1px solid ${a}66` }} />
          </>
        );
      }
      case "diamond": {
        const d = (style: React.CSSProperties) => (
          <div
            className={abs}
            style={{
              width: 17,
              height: 17,
              background: c,
              transform: "rotate(45deg)",
              ...style,
            }}
          />
        );
        return (
          <>
            <div className={abs} style={{ inset: 32, border: `2px solid ${c}` }} />
            {d({ left: 24, top: 24 })}
            {d({ right: 24, top: 24 })}
            {d({ left: 24, bottom: 24 })}
            {d({ right: 24, bottom: 24 })}
          </>
        );
      }
      case "ribbon-frame":
        return (
          <>
            <div className={abs} style={{ inset: 28, border: `2px solid ${c}` }} />
            <div
              className={abs}
              style={{
                left: "50%",
                top: 18,
                transform: "translateX(-50%)",
                background: c,
                color: "#fff",
                padding: "3px 26px",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.2em",
              }}
            >
              NU
            </div>
            <div
              className={abs}
              style={{
                left: "50%",
                bottom: 18,
                transform: "translateX(-50%)",
                width: 130,
                height: 5,
                background: a,
              }}
            />
          </>
        );
      default:
        return null;
    }
  })();

  // ---------------------------------------------------------- layouts
  const pad = border.id === "none" ? "px-[64px] py-[56px]" : "px-[72px] py-[64px]";

  let body: React.ReactNode;
  switch (template.layout) {
    case "band":
      body = (
        <div className="flex h-full flex-col">
          <div
            style={{ background: P.primary }}
            className="flex items-center gap-6 px-[64px] py-[42px] text-white"
          >
            {seal(104, true)}
            <div className="min-w-0">
              <h1
                style={{ fontFamily: F.heading }}
                className="mt-1 break-words text-[33px] font-bold leading-tight"
              >
                {data.college || "College Name"}
              </h1>
              <p className="mt-1 text-[20px] text-white/85">{deptLine}</p>
            </div>
          </div>
          <div style={{ background: P.accent }} className="h-[6px] w-full" />
          <div className="flex flex-1 flex-col px-[64px] py-[48px]">
            {titleBlock("left")}
            <div className="mt-9">{course("left")}</div>
            <div className="mt-auto">{submitted}</div>
            <div className="mt-11">{dateLine("left")}</div>
          </div>
        </div>
      );
      break;

    case "stripe":
      body = (
        <div className="relative flex h-full flex-col py-[56px] pl-[104px] pr-[64px]">
          <div style={{ background: P.primary }} className="absolute bottom-0 left-0 top-0 w-[26px]" />
          <div style={{ background: P.accent }} className="absolute bottom-0 left-[34px] top-0 w-[6px]" />
          <div className="flex items-start justify-between gap-6">
            <div className="min-w-0">
              <h1
                style={{ fontFamily: F.heading }}
                className="break-words text-[34px] font-bold leading-tight"
              >
                {data.college || "College Name"}
              </h1>
              <p className="mt-2 text-[21px]">{deptLine}</p>
            </div>
            {seal(92)}
          </div>
          <div className="mt-[58px]">{titleBlock("left")}</div>
          <div className="mt-9">{course("left")}</div>
          <div className="mt-auto">{submitted}</div>
          <div className="mt-11">{dateLine("left")}</div>
        </div>
      );
      break;

    case "minimal":
      body = (
        <div className={`flex h-full flex-col ${pad}`}>
          <div className="flex items-center gap-5">
            {seal(72)}
            <div className="min-w-0">
              <h1
                style={{ fontFamily: F.heading }}
                className="break-words text-[27px] font-bold leading-tight"
              >
                {data.college || "College Name"}
              </h1>
              <p className="text-[17px] text-slate-600">
                {deptLine}
              </p>
            </div>
          </div>
          <div style={{ background: P.primary }} className="mt-7 h-[3px] w-full" />
          <div style={{ background: P.accent }} className="mt-[5px] h-[1.5px] w-1/3" />
          <div className="mt-[64px]">{titleBlock("left")}</div>
          <div className="mt-9">{course("left")}</div>
          <div className="mt-auto">{submitted}</div>
          <div className="mt-11">{dateLine("left")}</div>
        </div>
      );
      break;

    case "split":
      body = (
        <div className={`flex h-full flex-col ${pad}`}>
          <div className="flex items-center justify-between gap-6">
            {seal(96)}
            <div className="min-w-0 text-right">
              <h1
                style={{ fontFamily: F.heading }}
                className="break-words text-[31px] font-bold leading-tight"
              >
                {data.college || "College Name"}
              </h1>
              <p className="mt-1.5 text-[20px]">{deptLine}</p>
            </div>
          </div>
          <div style={{ background: P.soft }} className="mt-9 h-[10px] w-full rounded-full" />
          <div className="mt-[54px]">{titleBlock("center")}</div>
          <div className="mt-9">{course("center")}</div>
          <div className="mt-auto">{submitted}</div>
          <div className="mt-11">{dateLine("center")}</div>
        </div>
      );
      break;

    case "ribbon":
      body = (
        <div className="flex h-full flex-col py-[56px]">
          <div className="px-[64px]">{centerHeader(96)}</div>
          <div
            style={{ background: P.primary }}
            className="mt-[52px] px-[64px] py-4 text-center text-white"
          >
            <span
              style={{ fontFamily: F.heading }}
              className="text-[34px] font-bold uppercase tracking-[0.14em]"
            >
              {typeLabel}
            </span>
          </div>
          <div style={{ background: P.accent }} className="h-[5px] w-full" />
          <div className="flex flex-1 flex-col px-[64px] pt-9">
            {data.assignmentTitle && (
              <p
                style={{ fontFamily: F.heading }}
                className="mx-auto max-w-[600px] break-words text-center text-[25px] font-semibold leading-snug"
              >
                {data.assignmentTitle}
              </p>
            )}
            {deco && <div className="mt-5 flex justify-center">{deco}</div>}
            <div className="mt-8">{course("center")}</div>
            <div className="mt-auto">{submitted}</div>
            <div className="mt-11">{dateLine("center")}</div>
          </div>
        </div>
      );
      break;

    case "bottom-band":
      body = (
        <div className="flex h-full flex-col">
          <div className="flex flex-1 flex-col px-[64px] pt-[54px]">
            {centerHeader(96)}
            <div className="mt-[50px]">{titleBlock("center")}</div>
            <div className="mt-9">{course("center")}</div>
            <div className="mt-auto pb-10">{submitted}</div>
          </div>
          <div
            style={{ background: P.primary }}
            className="flex items-center justify-between px-[64px] py-5 text-white"
          >
            <span className="text-[16px] font-semibold">
              {deptLine}
            </span>
            {showDate && (
              <span className="text-[16.5px]">
                <b>{L.date}:</b> {formatDate(data.submissionDate, bangla)}
              </span>
            )}
          </div>
        </div>
      );
      break;

    case "corner":
      body = (
        <div className={`relative flex h-full flex-col items-center ${pad}`}>
          <div
            style={{ background: P.primary, clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
            className="absolute left-0 top-0 h-[120px] w-[120px]"
          />
          <div
            style={{ background: P.accent, clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
            className="absolute bottom-0 right-0 h-[120px] w-[120px] opacity-80"
          />
          {centerHeader(100)}
          <div className="mt-[56px] w-full">{titleBlock("center")}</div>
          <div className="mt-9 w-full">{course("center")}</div>
          <div className="mt-auto w-full">{submitted}</div>
          <div className="mt-11">{dateLine("center")}</div>
        </div>
      );
      break;

    case "table-card":
      body = (
        <div className={`flex h-full flex-col ${pad}`}>
          <div className="flex items-center justify-center gap-5 text-center">
            {seal(84)}
            <div className="min-w-0 text-left">
              <h1
                style={{ fontFamily: F.heading }}
                className="break-words text-[30px] font-bold leading-tight"
              >
                {data.college || "College Name"}
              </h1>
              <p className="mt-1 text-[19px]">{deptLine}</p>
            </div>
          </div>
          <div className="mt-[46px]">{titleBlock("center")}</div>
          <div
            style={{ borderColor: `${P.primary}40` }}
            className="mt-9 rounded-2xl border-2 p-6"
          >
            {course("center")}
            <div className="mt-7">{submitted}</div>
          </div>
          <div className="mt-auto pt-10">{dateLine("center")}</div>
        </div>
      );
      break;

    case "badge":
      body = (
        <div className={`flex h-full flex-col items-center ${pad}`}>
          {centerHeader(108)}
          <div className="mt-[58px] w-full">{titleBlock("center")}</div>
          <div className="mt-9 w-full">{course("center")}</div>
          <div className="mt-auto w-full">{submitted}</div>
          <div className="mt-11">{dateLine("center")}</div>
        </div>
      );
      break;

    case "aesthetic": {
      const leaf = (style: React.CSSProperties, flip = false) => (
        <svg
          viewBox="0 0 120 160"
          style={style}
          className="pointer-events-none absolute"
          fill="none"
          stroke={P.accent}
          strokeWidth="1.6"
        >
          <g transform={flip ? "translate(120,0) scale(-1,1)" : undefined}>
            <path d="M108 4 C84 44, 62 84, 40 150" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                d={`M${100 - i * 11} ${22 + i * 22} q-26 -4 -34 -26 q24 0 34 26 Z`}
              />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <path
                key={`r${i}`}
                d={`M${92 - i * 11} ${38 + i * 24} q24 -8 38 6 q-20 12 -38 -6 Z`}
              />
            ))}
          </g>
        </svg>
      );
      const heartDivider = (
        <div className="flex items-center justify-center gap-3">
          <div style={{ background: P.accent }} className="h-px w-[150px]" />
          <span style={{ color: P.primary }} className="text-[15px]">♥</span>
          <div style={{ background: P.accent }} className="h-px w-[150px]" />
        </div>
      );
      const lineRow = (k: string, v: string) => (
        <div className="flex items-end gap-3 text-[17px]">
          <span className="w-[170px] shrink-0 font-semibold uppercase tracking-wide">{k}</span>
          <span>:</span>
          <span
            style={{ borderColor: P.accent }}
            className="min-w-0 flex-1 break-words border-b pb-0.5"
          >
            {v || " "}
          </span>
        </div>
      );
      const card = (heading: string, rows: [string, string][], extra?: React.ReactNode) => (
        <div
          style={{ borderColor: P.accent, background: "#fffdfb" }}
          className="overflow-hidden rounded-[26px] border-2"
        >
          <div
            style={{ background: P.soft, color: P.primary }}
            className="py-3 text-center text-[17px] font-bold uppercase tracking-[0.18em]"
          >
            {heading} <span className="text-[13px]">🍃</span>
          </div>
          <div className="space-y-3.5 px-6 py-5">
            {rows.map(([k, v], i) => (
              <div key={i} className="flex items-end gap-2.5 text-[16px]">
                <span className="w-[104px] shrink-0 font-semibold uppercase">{k}</span>
                <span>:</span>
                <span
                  style={{ borderColor: P.accent }}
                  className="min-w-0 flex-1 break-words border-b pb-0.5"
                >
                  {v || " "}
                </span>
              </div>
            ))}
            {extra}
          </div>
        </div>
      );
      body = (
        <div className="relative flex h-full flex-col" style={{ background: "#fff9f6" }}>
          <div
            style={{ background: P.soft, borderRadius: "0 0 46% 54% / 0 0 70% 60%" }}
            className="absolute -left-10 -top-14 h-[190px] w-[300px]"
          />
          <div
            style={{ background: P.soft, borderRadius: "54% 0 0 46% / 60% 0 0 70%" }}
            className="absolute -bottom-14 -right-10 h-[220px] w-[320px]"
          />
          {leaf({ right: 6, top: 0, width: 110, height: 150 })}
          {leaf({ left: -6, top: 470, width: 80, height: 110 }, true)}
          <div className="relative flex flex-1 flex-col px-[64px] py-[52px]">
            <div className="flex items-center justify-center gap-6">
              {seal(112)}
              <div className="min-w-0 text-center">
                <h1
                  style={{ fontFamily: F.heading }}
                  className="break-words text-[34px] font-bold uppercase leading-tight tracking-wide"
                >
                  {data.college || "College Name"}
                </h1>
                <p
                  style={{ color: P.primary }}
                  className="mt-2 text-[15px] font-semibold uppercase tracking-[0.22em]"
                >
                  {deptLine}
                </p>
              </div>
            </div>
            <div className="mt-6">{heartDivider}</div>
            <h2
              style={{ color: P.primary, fontFamily: F.heading }}
              className="mt-5 text-center text-[52px] font-bold uppercase tracking-[0.08em]"
            >
              {typeLabel}
            </h2>
            {data.assignmentTitle && (
              <p className="mx-auto mt-2 max-w-[560px] break-words text-center text-[21px] font-semibold">
                {data.assignmentTitle}
              </p>
            )}
            <div className="mt-4">{heartDivider}</div>

            <div className="mx-auto mt-9 w-full max-w-[580px] space-y-4">
              {lineRow(L.courseTitle, data.courseTitle)}
              {lineRow(L.courseCode, data.courseCode)}
            </div>

            <div className="mt-auto grid grid-cols-2 gap-6">
              {data.groupEnabled
                ? card(L.members, [], (
                    <ol className="space-y-2">
                      {members.map((m, i) => (
                        <li key={i} className="break-words text-[16px]">
                          <b>{i + 1}.</b> {m.name || "—"}
                          {m.roll ? ` (${L.roll}: ${m.roll})` : ""}
                        </li>
                      ))}
                      <li className="pt-1 text-[15px]">{deptLine}</li>
                      <li className="text-[15px]">
                        {[data.program, data.year].filter(Boolean).join(", ")}
                        {data.session ? ` · ${L.session}: ${data.session}` : ""}
                      </li>
                    </ol>
                  ))
                : card(L.submittedBy, byRows)}
              {card(L.submittedTo, toRows.slice(0, 3), (
                <div className="pt-2 text-center">
                  <p className="break-words text-[16px] font-semibold uppercase">
                    {data.college || "—"}
                  </p>
                  <p style={{ color: P.primary }} className="mt-1 text-[14px]">♥</p>
                </div>
              ))}
            </div>

            <div className="mt-11 flex items-end justify-between gap-8">
              {showDate ? (
              <div className="w-[300px]">
                <p className="text-[16px] font-bold uppercase tracking-wide">{L.date}:</p>
                <p
                  style={{ borderColor: P.accent }}
                  className="mt-2 border-b pb-1 text-[17px]"
                >
                  {formatDate(data.submissionDate, bangla)}
                </p>
              </div>
              ) : (
                <div className="w-[300px]" />
              )}
              {showSignature ? (
              <div className="w-[250px] text-center">
                <div
                  style={{ borderColor: P.primary }}
                  className="border-t-2 border-dashed pt-2"
                >
                  <p className="text-[15px] font-bold uppercase tracking-[0.14em]">
                    {bangla ? "শিক্ষকের স্বাক্ষর" : "Signature of Teacher"}
                  </p>
                  <p style={{ color: P.primary }} className="mt-1 text-[14px]">♥</p>
                </div>
              </div>
              ) : (
                <div className="w-[250px]" />
              )}
            </div>
          </div>
          <div
            style={{ borderColor: P.accent }}
            className="pointer-events-none absolute inset-[22px] border-2"
          />
        </div>
      );
      break;
    }

    default: // center
      body = (
        <div className={`flex h-full flex-col items-center ${pad}`}>
          {centerHeader(104)}
          <div className="mt-[60px] w-full">{titleBlock("center")}</div>
          <div className="mt-10 w-full">{course("center")}</div>
          <div className="mt-auto w-full">{submitted}</div>
          <div className="mt-12">{dateLine("center")}</div>
        </div>
      );
  }

  return (
    <div
      style={{ color: P.ink, fontFamily: F.body }}
      className="cover-page relative h-[1123px] w-[794px] shrink-0 overflow-hidden bg-white shadow-2xl"
    >
      {body}
      {showSignature && template.layout !== "aesthetic" && (
        <div className="absolute bottom-[46px] right-[64px] w-[220px] text-center">
          <div
            style={{ borderColor: P.primary }}
            className="border-t-2 border-dashed pt-2"
          >
            <p className="text-[14px] font-bold uppercase tracking-[0.12em]">
              {bangla ? "শিক্ষকের স্বাক্ষর" : "Signature of Teacher"}
            </p>
          </div>
        </div>
      )}
      {borderOverlay}
    </div>
  );
}
