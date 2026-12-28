interface CitadelArtProps {
  className?: string;
}

/**
 * Minimalist editorial SVG visual representing rain threads, the ancient citadel
 * archway silhouette, and the Thạch Hãn river ripples. Theme-reactive via CSS vars.
 */
export function CitadelCoverArt({ className = '' }: CitadelArtProps) {
  return (
    <div
      className={`relative overflow-hidden border border-[var(--border)] bg-[var(--surface)] ${className}`}
      aria-label="Minh họa tối giản cổng Thành cổ, dòng sông Thạch Hãn và những làn mưa đỏ"
    >
      <svg
        viewBox="0 0 420 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full block"
      >
        <defs>
          <linearGradient id="citadelGlow" x1="210" y1="60" x2="210" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
            <stop offset="65%" stopColor="var(--accent)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="var(--canvas)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="riverShade" x1="0" y1="365" x2="0" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--canvas)" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Quiet archival grid hairlines */}
        <line x1="40" y1="0" x2="40" y2="520" stroke="var(--border)" strokeWidth="1" />
        <line x1="380" y1="0" x2="380" y2="520" stroke="var(--border)" strokeWidth="1" />
        <line x1="0" y1="90" x2="420" y2="90" stroke="var(--border)" strokeWidth="1" />

        {/* Glowing crimson sky halo behind citadel arch */}
        <circle cx="210" cy="235" r="145" fill="url(#citadelGlow)" />

        {/* Rain threads (subtle vertical drift animation) */}
        <g className="rain-drift" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="1.2">
          <line x1="68" y1="15" x2="54" y2="115" />
          <line x1="112" y1="60" x2="98" y2="175" />
          <line x1="154" y1="0" x2="140" y2="130" />
          <line x1="196" y1="40" x2="182" y2="160" />
          <line x1="242" y1="10" x2="228" y2="120" />
          <line x1="286" y1="55" x2="272" y2="185" />
          <line x1="332" y1="0" x2="318" y2="140" />
          <line x1="364" y1="75" x2="350" y2="210" />
          <line x1="94" y1="190" x2="80" y2="310" strokeOpacity="0.32" />
          <line x1="172" y1="175" x2="158" y2="295" strokeOpacity="0.28" />
          <line x1="264" y1="195" x2="250" y2="315" strokeOpacity="0.32" />
          <line x1="342" y1="220" x2="328" y2="345" strokeOpacity="0.25" />
        </g>

        {/* Minimalist musical staff lines hinting at the Red Rain symphony */}
        <g stroke="var(--muted)" strokeOpacity="0.22" strokeWidth="0.9">
          <path d="M24 316 Q130 296 210 314 T396 310" />
          <path d="M24 326 Q130 306 210 324 T396 320" />
          <path d="M24 336 Q130 316 210 334 T396 330" />
        </g>

        {/* Ancient Citadel wall & archway silhouette */}
        <path
          d="M72 365 L72 284 L126 284 L126 266 L156 266 L156 226 C156 184 264 184 264 226 L264 266 L294 266 L294 284 L348 284 L348 365 Z"
          fill="var(--canvas)"
          fillOpacity="0.88"
          stroke="var(--border-strong)"
          strokeWidth="1.2"
        />
        {/* Inner citadel arch */}
        <path
          d="M178 365 L178 294 C178 266 242 266 242 294 L242 365"
          fill="var(--accent)"
          fillOpacity="0.16"
          stroke="var(--accent)"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
        {/* Horizontal masonry lines */}
        <line x1="88" y1="308" x2="162" y2="308" stroke="var(--border)" strokeWidth="1" />
        <line x1="258" y1="308" x2="332" y2="308" stroke="var(--border)" strokeWidth="1" />
        <line x1="88" y1="336" x2="162" y2="336" stroke="var(--border)" strokeWidth="1" />
        <line x1="258" y1="336" x2="332" y2="336" stroke="var(--border)" strokeWidth="1" />

        {/* Single quiet crimson sun / memory emblem */}
        <circle cx="210" cy="228" r="14" fill="var(--accent)" fillOpacity="0.85" />

        {/* River Thạch Hãn reflection */}
        <rect x="0" y="365" width="420" height="155" fill="url(#riverShade)" />
        <line x1="0" y1="365" x2="420" y2="365" stroke="var(--border-strong)" strokeWidth="1" />
        <g stroke="var(--accent)" strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M120 390 Q210 384 300 390" />
          <path d="M148 412 Q210 407 272 412" strokeOpacity="0.32" />
          <path d="M170 434 Q210 430 250 434" strokeOpacity="0.24" />
        </g>
        <g stroke="var(--ink)" strokeOpacity="0.18" strokeWidth="1">
          <path d="M36 456 Q120 448 210 456 T384 452" />
          <path d="M58 478 Q145 470 230 478 T362 476" />
        </g>

        {/* Clean archival caption inside bottom frame */}
        <text
          x="210"
          y="498"
          textAnchor="middle"
          fill="var(--muted)"
          fontSize="10"
          fontFamily="var(--font-mono)"
          letterSpacing="2"
        >
          QUẢNG TRỊ · 1972-2025
        </text>
      </svg>
    </div>
  );
}

/**
 * Compact schematic diagram showing Literary Text -> Adaptation -> Cinema Language.
 */
export function AdaptationBridgeDiagram() {
  return (
    <div className="border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
      <svg
        viewBox="0 0 760 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Sơ đồ chuyển mã từ ngôn ngữ văn học sang ngôn ngữ điện ảnh"
      >
        {/* Left Node: Literature */}
        <rect x="8" y="20" width="210" height="110" rx="2" fill="var(--canvas)" stroke="var(--border-strong)" />
        <text x="28" y="52" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono)" letterSpacing="1.2">
          NGUYÊN TÁC · 332 TRANG
        </text>
        <text x="28" y="80" fill="var(--ink)" fontSize="18" fontFamily="var(--font-display)" fontWeight="600">
          Ngôn ngữ Văn học
        </text>
        <text x="28" y="106" fill="var(--muted)" fontSize="12" fontFamily="var(--font-sans)">
          Con chữ · Thư &amp; nhật ký · Nội tâm
        </text>

        {/* Center Bridge: Adaptation */}
        <line x1="226" y1="75" x2="278" y2="75" stroke="var(--accent)" strokeWidth="1.5" />
        <polygon points="278,70 288,75 278,80" fill="var(--accent)" />

        <rect x="294" y="34" width="172" height="82" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
        <text x="380" y="64" textAnchor="middle" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono)" letterSpacing="1.2">
          CHUYỂN MÃ
        </text>
        <text x="380" y="88" textAnchor="middle" fill="var(--ink)" fontSize="15" fontFamily="var(--font-display)" fontWeight="600">
          Diễn giải sáng tạo
        </text>
        <text x="380" y="106" textAnchor="middle" fill="var(--muted)" fontSize="11" fontFamily="var(--font-sans)">
          Giữ · Lược · Đổi · Thêm
        </text>

        <line x1="474" y1="75" x2="526" y2="75" stroke="var(--accent)" strokeWidth="1.5" />
        <polygon points="526,70 536,75 526,80" fill="var(--accent)" />

        {/* Right Node: Cinema */}
        <rect x="542" y="20" width="210" height="110" rx="2" fill="var(--canvas)" stroke="var(--border-strong)" />
        <text x="562" y="52" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono)" letterSpacing="1.2">
          CHUYỂN THỂ · 124 PHÚT
        </text>
        <text x="562" y="80" fill="var(--ink)" fontSize="18" fontFamily="var(--font-display)" fontWeight="600">
          Ngôn ngữ Điện ảnh
        </text>
        <text x="562" y="106" fill="var(--muted)" fontSize="12" fontFamily="var(--font-sans)">
          Hình ảnh · Âm thanh · Giao hưởng
        </text>
      </svg>
    </div>
  );
}
