export function GopuramEmblem({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle outer halo */}
      <circle cx="24" cy="24" r="22" stroke="#D8B86A" strokeWidth="1.2" strokeOpacity="0.55" />
      {/* Kalasam spire */}
      <path d="M24 6V10" stroke="#E8A64A" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="11.5" r="1.6" fill="#E8A64A" />
      {/* Tiered Dravidian Gopuram silhouette */}
      <path
        d="M17.5 16H30.5L29 13.5H19L17.5 16Z"
        stroke="#4A3B32"
        strokeWidth="1.35"
        strokeLinejoin="round"
        fill="#FFF5E6"
      />
      <path
        d="M14.5 22.5H33.5L31.5 17.5H16.5L14.5 22.5Z"
        stroke="#4A3B32"
        strokeWidth="1.35"
        strokeLinejoin="round"
        fill="#FFF5E6"
      />
      <path
        d="M11.5 30H36.5L34 24H14L11.5 30Z"
        stroke="#4A3B32"
        strokeWidth="1.35"
        strokeLinejoin="round"
        fill="#FFF5E6"
      />
      {/* Sanctum base & doorway arch */}
      <path
        d="M10 38H38V31.5H10V38Z"
        stroke="#4A3B32"
        strokeWidth="1.35"
        strokeLinejoin="round"
        fill="#FFFDF7"
      />
      <path
        d="M21 38V33.8C21 32.25 22.34 31 24 31C25.66 31 27 32.25 27 33.8V38"
        stroke="#E8A64A"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Base line */}
      <path d="M8 40.5H40" stroke="#D8B86A" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function TempleDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#D8B86A]/70" />
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L14.6 8.4L21 11L14.6 13.6L12 20L9.4 13.6L3 11L9.4 8.4L12 2Z"
          stroke="#D8B86A"
          strokeWidth="1.4"
          fill="#FFF5E6"
        />
        <circle cx="12" cy="11" r="2" fill="#E8A64A" />
      </svg>
      <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#D8B86A]/70" />
    </div>
  );
}
