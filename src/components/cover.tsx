export type TemplateId = "classic" | "modern" | "border" | "bangla";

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
    university: "National University, Bangladesh",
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
    university: "জাতীয় বিশ্ববিদ্যালয়, বাংলাদেশ",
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

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2 text-[17px] leading-snug">
      <span className="w-[118px] shrink-0 font-semibold">{label}</span>
      <span className="shrink-0">:</span>
      <span className="min-w-0 break-words">{value || "—"}</span>
    </div>
  );
}

function Seal({ logo, modern = false }: { logo: string | null; modern?: boolean }) {
  if (logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logo}
        alt="College logo"
        className="h-[104px] w-[104px] rounded-full object-contain"
      />
    );
  }
  return (
    <div
      className={`flex h-[104px] w-[104px] flex-col items-center justify-center rounded-full border-[3px] ${
        modern ? "border-white/90 text-white" : "border-emerald-800 text-emerald-800"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 6c-1.8-1.5-4-2-7-2v14c3 0 5.2.5 7 2 1.8-1.5 4-2 7-2V4c-3 0-5.2.5-7 2Z" />
        <path d="M12 6v14" />
      </svg>
      <span className="mt-0.5 text-[15px] font-bold tracking-[0.25em]">NU</span>
    </div>
  );
}

export default function Cover({
  data,
  template,
}: {
  data: CoverData;
  template: TemplateId;
}) {
  const bangla = template === "bangla";
  const modern = template === "modern";
  const L = bangla ? labels.bn : labels.en;
  const type = coverTypes.find((t) => t.value === data.coverType) ?? coverTypes[0];
  const typeLabel = bangla ? type.bn : type.en;
  const dept = data.department || "—";
  const teacherDept = data.teacherDepartment || dept;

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

  const submitted = (
    <div className="grid grid-cols-2 gap-10">
      <div>
        <h3
          className={`mb-3 inline-block border-b-2 pb-1 text-[20px] font-bold ${
            modern ? "border-emerald-700 text-emerald-800" : "border-slate-900"
          }`}
        >
          {data.groupEnabled ? L.members : L.submittedBy}
        </h3>
        {data.groupEnabled ? (
          <div className="space-y-2">
            <ol className="space-y-1.5">
              {members.map((m, i) => (
                <li key={i} className="break-words text-[17px] leading-snug">
                  <span className="font-semibold">{i + 1}.</span>{" "}
                  {m.name || "—"}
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
              <Row label={L.department} value={dept} />
              <Row
                label={L.year}
                value={[data.program, data.year].filter(Boolean).join(", ")}
              />
              <Row label={L.session} value={data.session} />
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {byRows.map(([k, v]) => (
              <Row key={k} label={k} value={v} />
            ))}
          </div>
        )}
      </div>
      <div>
        <h3
          className={`mb-3 inline-block border-b-2 pb-1 text-[20px] font-bold ${
            modern ? "border-emerald-700 text-emerald-800" : "border-slate-900"
          }`}
        >
          {L.submittedTo}
        </h3>
        <div className="space-y-2">
          {toRows.map(([k, v], i) =>
            k ? (
              <Row key={k} label={k} value={v} />
            ) : (
              <p key={i} className="break-words pl-[128px] text-[17px] leading-snug">
                {v || "—"}
              </p>
            ),
          )}
        </div>
      </div>
    </div>
  );

  const course = (
    <div
      className={`mx-auto w-full max-w-[560px] space-y-2 px-6 py-4 text-center ${
        modern
          ? "rounded-2xl bg-emerald-50"
          : "border-y-2 border-slate-900"
      }`}
    >
      <p className="text-[19px]">
        <span className="font-bold">{L.courseTitle}:</span>{" "}
        {data.courseTitle || "—"}
      </p>
      <p className="text-[19px]">
        <span className="font-bold">{L.courseCode}:</span>{" "}
        {data.courseCode || "—"}
      </p>
    </div>
  );

  if (modern) {
    return (
      <div className="cover-page relative h-[1123px] w-[794px] shrink-0 overflow-hidden bg-white font-serif text-slate-900 shadow-2xl">
        <div className="flex items-center gap-6 bg-emerald-800 px-[64px] py-[44px] text-white">
          <Seal logo={data.logo} modern />
          <div className="min-w-0">
            <p className="text-[17px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
              {L.university}
            </p>
            <h1 className="mt-1 break-words text-[34px] font-bold leading-tight">
              {data.college || "College Name"}
            </h1>
            <p className="mt-1 text-[20px] text-emerald-100">
              {bangla ? dept : `Department of ${dept}`}
            </p>
          </div>
        </div>
        <div className="flex h-[calc(1123px-192px)] flex-col px-[64px] py-[52px]">
          <p className="text-[15px] font-bold uppercase tracking-[0.3em] text-emerald-700">
            {typeLabel}
          </p>
          {data.assignmentTitle && (
            <h2 className="mt-3 break-words text-[32px] font-bold leading-snug">
              {data.assignmentTitle}
            </h2>
          )}
          <div className="mt-10 [&>div]:mx-0 [&>div]:text-left">{course}</div>
          <div className="mt-auto">{submitted}</div>
          <p className="mt-12 text-[17px]">
            <span className="font-bold">{L.date}:</span>{" "}
            {formatDate(data.submissionDate, bangla)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="cover-page relative h-[1123px] w-[794px] shrink-0 overflow-hidden bg-white font-serif text-slate-900 shadow-2xl">
      {template === "border" && (
        <>
          <div className="pointer-events-none absolute inset-[28px] border-[3px] border-emerald-800" />
          <div className="pointer-events-none absolute inset-[38px] border border-emerald-800" />
        </>
      )}
      <div
        className={`flex h-full flex-col items-center text-center ${
          template === "border" ? "px-[76px] py-[72px]" : "px-[64px] py-[56px]"
        }`}
      >
        <Seal logo={data.logo} />
        <p className="mt-5 text-[19px] font-semibold uppercase tracking-[0.14em] text-emerald-800">
          {L.university}
        </p>
        <h1 className="mt-2 break-words text-[36px] font-bold leading-tight">
          {data.college || "College Name"}
        </h1>
        <p className="mt-2 text-[22px]">
          {bangla ? `${dept} বিভাগ` : `Department of ${dept}`}
        </p>

        <div className="mt-[64px]">
          <h2 className="inline-block border-b-4 border-emerald-800 pb-2 text-[38px] font-bold uppercase tracking-wide">
            {typeLabel}
          </h2>
          {data.assignmentTitle && (
            <p className="mx-auto mt-5 max-w-[580px] break-words text-[25px] font-semibold leading-snug">
              {data.assignmentTitle}
            </p>
          )}
        </div>

        <div className="mt-10 w-full">{course}</div>

        <div className="mt-auto w-full text-left">{submitted}</div>

        <p className="mt-12 text-[17px]">
          <span className="font-bold">{L.date}:</span>{" "}
          {formatDate(data.submissionDate, bangla)}
        </p>
      </div>
    </div>
  );
}
