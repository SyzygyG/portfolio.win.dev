import type { ProjectPreviewKind } from "@/types/portfolio";

type ProjectPreviewProps = {
  kind: ProjectPreviewKind;
  className?: string;
};

export function ProjectPreview({ kind, className }: ProjectPreviewProps) {
  const classes = ["project-preview", `project-preview--${kind}`, className]
    .filter(Boolean)
    .join(" ");

  if (kind === "hytec-tour") {
    return (
      <svg
        className={classes}
        viewBox="0 0 560 330"
        role="img"
        aria-label="Illustrated interface study of the Hytec Power virtual tour, not a screenshot"
        focusable="false"
      >
        <rect width="560" height="330" fill="var(--paper)" />
        <rect width="560" height="34" fill="var(--ink)" />
        <circle cx="18" cy="17" r="8" fill="var(--cyan)" />
        <path d="M14 17h8M18 13v8" stroke="var(--ink)" strokeWidth="1.5" />
        <text x="34" y="21" fill="var(--paper)" fontSize="11" fontWeight="700" letterSpacing="1.2">HYTEC POWER / VIRTUAL TOUR</text>
        <path d="M435 11h44M435 20h32" stroke="var(--paper)" strokeOpacity=".7" strokeWidth="2" />
        <rect x="497" y="8" width="48" height="18" fill="var(--yellow)" />
        <text x="521" y="20" fill="var(--ink)" fontSize="8" fontWeight="700" textAnchor="middle">GUIDE</text>

        <rect y="34" width="78" height="296" fill="var(--paper)" />
        <path d="M78 34v296" stroke="var(--ink)" strokeOpacity=".28" />
        <text x="13" y="57" fill="var(--muted)" fontSize="8" fontWeight="700" letterSpacing=".8">TOUR MAP</text>
        <rect x="11" y="69" width="56" height="43" fill="var(--cyan)" fillOpacity=".34" stroke="var(--ink)" strokeWidth="1.5" />
        <path d="M18 103l13-15 10 6 18-17M31 88l-2-8M41 94l4 11" fill="none" stroke="var(--blue)" strokeWidth="2" />
        <circle cx="44" cy="94" r="3" fill="var(--pink)" stroke="var(--ink)" />
        <rect x="15" y="126" width="48" height="5" fill="var(--ink)" fillOpacity=".75" />
        <rect x="15" y="138" width="37" height="4" fill="var(--ink)" fillOpacity=".27" />
        <rect x="15" y="154" width="48" height="5" fill="var(--ink)" fillOpacity=".75" />
        <rect x="15" y="166" width="42" height="4" fill="var(--ink)" fillOpacity=".27" />
        <rect x="15" y="182" width="48" height="5" fill="var(--ink)" fillOpacity=".75" />
        <rect x="15" y="194" width="31" height="4" fill="var(--ink)" fillOpacity=".27" />

        <rect x="78" y="34" width="482" height="296" fill="var(--paper)" />
        <rect x="78" y="34" width="482" height="36" fill="var(--cyan)" fillOpacity=".23" />
        <path d="M92 50h113" stroke="var(--ink)" strokeWidth="2" />
        <path d="M92 59h76" stroke="var(--ink)" strokeOpacity=".4" strokeWidth="1.5" />
        <rect x="468" y="43" width="75" height="19" fill="var(--paper)" stroke="var(--ink)" />
        <circle cx="480" cy="52.5" r="3" fill="var(--pink)" />
        <path d="M488 50h44M488 55h32" stroke="var(--ink)" strokeOpacity=".55" strokeWidth="1.5" />

        <rect x="89" y="78" width="451" height="223" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
        <path d="M90 78h449l-30 65H119z" fill="var(--cyan)" fillOpacity=".22" />
        <path d="M119 143h390v85H119z" fill="var(--paper)" />
        <path d="M119 228h390l31 72H90z" fill="var(--yellow)" fillOpacity=".23" />
        <path d="M119 143L90 78M509 143l30-65M119 228L90 300M509 228l31 72M119 143h390M119 228h390" fill="none" stroke="var(--ink)" strokeOpacity=".3" strokeWidth="1.2" />
        <path d="M132 80l40 63M195 80l21 63M260 80v63M326 80l-18 63M391 80l-37 63M455 80l-48 63" stroke="var(--ink)" strokeOpacity=".16" />
        <path d="M126 154h76v56h-76zM211 154h76v56h-76zM296 154h76v56h-76zM381 154h116v56H381z" fill="var(--cyan)" fillOpacity=".22" stroke="var(--ink)" strokeOpacity=".55" />
        <path d="M132 160h64v43h-64zM217 160h64v43h-64zM302 160h64v43h-64zM387 160h104v43h-104z" fill="var(--blue)" fillOpacity=".12" stroke="var(--ink)" strokeOpacity=".38" />
        <path d="M126 211h87M214 211h85M299 211h85M384 211h111" stroke="var(--ink)" strokeWidth="2" />
        <path d="M143 211v29m50-29v29m38-29v29m50-29v29m38-29v29m51-29v29m32-29v29m87-29v29" stroke="var(--ink)" strokeOpacity=".7" strokeWidth="1.5" />
        <path d="M100 284l80-36 87 18 77-23 111 24 69 33" fill="none" stroke="var(--ink)" strokeOpacity=".2" />
        <path d="M158 239l-3 52M232 245l-8 48M316 240l2 54M400 243l15 52M475 245l35 51" stroke="var(--ink)" strokeOpacity=".16" />
        <path d="M206 186l5-9 5 9-5 9zM330 181l5-9 5 9-5 9zM431 180l5-9 5 9-5 9z" fill="var(--pink)" stroke="var(--ink)" strokeWidth="1.2" />
        <rect x="99" y="277" width="124" height="17" fill="var(--paper)" stroke="var(--ink)" />
        <text x="107" y="289" fill="var(--ink)" fontSize="8" fontWeight="700" letterSpacing=".5">ROOM / MODEL VIEW</text>
        <circle cx="510" cy="280" r="14" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
        <path d="M504 280h12m-6-6v12" stroke="var(--blue)" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg
      className={classes}
      viewBox="0 0 560 330"
      role="img"
      aria-label="Illustrated interface study of the QCU Journals website, not a screenshot"
      focusable="false"
    >
      <rect width="560" height="330" fill="var(--paper)" />
      <rect width="560" height="64" fill="var(--blue)" />
      <circle cx="34" cy="32" r="20" fill="var(--paper)" />
      <path d="M25 41V24h18v17M28 28h12M28 32h12M28 36h7" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <path d="M62 25h120M62 39h83" stroke="var(--paper)" strokeWidth="5" />
      <rect x="426" y="21" width="48" height="18" fill="var(--paper)" fillOpacity=".18" stroke="var(--paper)" strokeOpacity=".65" />
      <path d="M486 25h54M486 34h42" stroke="var(--paper)" strokeWidth="2" />

      <rect y="64" width="560" height="28" fill="var(--paper)" />
      <path d="M18 80h48M86 80h52M157 80h42" stroke="var(--ink)" strokeOpacity=".72" strokeWidth="2" />
      <path d="M0 92h560" stroke="var(--ink)" strokeOpacity=".25" />

      <rect x="18" y="108" width="368" height="7" fill="var(--ink)" fillOpacity=".82" />
      <rect x="18" y="124" width="334" height="5" fill="var(--ink)" fillOpacity=".38" />
      <rect x="18" y="143" width="358" height="4" fill="var(--ink)" fillOpacity=".29" />
      <rect x="18" y="153" width="346" height="4" fill="var(--ink)" fillOpacity=".29" />
      <rect x="18" y="163" width="319" height="4" fill="var(--ink)" fillOpacity=".29" />
      <rect x="18" y="183" width="355" height="4" fill="var(--ink)" fillOpacity=".29" />
      <rect x="18" y="193" width="298" height="4" fill="var(--ink)" fillOpacity=".29" />

      <path d="M405 103v198" stroke="var(--ink)" strokeOpacity=".26" />
      <rect x="425" y="108" width="93" height="5" fill="var(--ink)" fillOpacity=".8" />
      <rect x="425" y="125" width="111" height="57" fill="var(--cyan)" fillOpacity=".18" stroke="var(--ink)" strokeOpacity=".25" />
      <path d="M442 165l19-25 16 11 19-24 19 38z" fill="var(--blue)" fillOpacity=".66" />
      <path d="M432 189h91M432 198h72" stroke="var(--ink)" strokeOpacity=".25" strokeWidth="3" />
      <rect x="425" y="218" width="103" height="5" fill="var(--ink)" fillOpacity=".7" />
      <path d="M430 237l14-9 14 9-14 9z" fill="var(--pink)" />
      <path d="M463 235h58M463 243h43" stroke="var(--ink)" strokeOpacity=".34" strokeWidth="3" />
      <path d="M430 261l14-9 14 9-14 9z" fill="var(--cyan-dark)" />
      <path d="M463 259h58M463 267h48" stroke="var(--ink)" strokeOpacity=".34" strokeWidth="3" />

      <circle cx="30" cy="218" r="3" fill="var(--pink)" />
      <rect x="42" y="215" width="137" height="4" fill="var(--ink)" fillOpacity=".7" />
      <circle cx="30" cy="232" r="3" fill="var(--pink)" />
      <rect x="42" y="229" width="189" height="4" fill="var(--ink)" fillOpacity=".52" />
      <circle cx="30" cy="246" r="3" fill="var(--pink)" />
      <rect x="42" y="243" width="161" height="4" fill="var(--ink)" fillOpacity=".52" />

      <path d="M18 278h368" stroke="var(--ink)" strokeOpacity=".25" />
      <rect x="18" y="290" width="169" height="24" fill="var(--paper)" stroke="var(--ink)" strokeOpacity=".4" />
      <rect x="198" y="290" width="188" height="24" fill="var(--paper)" stroke="var(--ink)" strokeOpacity=".4" />
      <path d="M27 298h108M27 305h142M207 298h100M207 305h162" stroke="var(--ink)" strokeOpacity=".46" strokeWidth="2" />
    </svg>
  );
}
