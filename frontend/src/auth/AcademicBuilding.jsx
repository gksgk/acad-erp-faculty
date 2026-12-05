export default function AcademicBuilding() {
  return (
    <svg
      className="academic-building"
      viewBox="0 0 240 180"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Flag */}
      <path d="M120 38V12" />
      <path d="M120 12h28l-7 8 7 8h-28" />

      {/* Roof */}
      <path d="M40 76l80-38 80 38Z" />
      <path d="M52 84h136" />

      {/* Columns */}
      <path d="M60 84v64M76 84v64" />
      <path d="M104 84v64M120 84v64" />
      <path d="M148 84v64M164 84v64" />

      {/* Side wings */}
      <path d="M44 100H20v48h24" />
      <path d="M196 100h24v48h-24" />

      {/* Windows */}
      <path d="M30 112v10M30 132v6" />
      <path d="M210 112v10M210 132v6" />

      {/* Steps */}
      <path d="M44 148h152v10H44Z" />
      <path d="M32 158h176v10H32Z" />
      <path d="M12 168h216" />
    </svg>
  );
}