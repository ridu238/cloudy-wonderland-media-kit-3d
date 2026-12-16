"use client";

/**
 * CloudyProgressBar
 * Bar kemajuan bergaya awan pastel + bintang emas (Cloudy Princess).
 * - variant="preloader": versi besar pada skrin memuatkan penuh
 * - variant="hud": versi kompak sentiasa dipaparkan di bahagian atas web (kemajuan 9 dunia)
 */
export default function CloudyProgressBar({
  percent = 0,
  label = "Memuatkan...",
  variant = "hud",
  onClick,
  title,
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  // Pastikan awan comel tidak terpotong di hujung kiri/kanan bar, tetapi 0% kekal kosong
  const fillWidth = clamped === 0 ? 0 : Math.max(6, clamped);
  const cloudPos = Math.max(5, Math.min(96, clamped));

  const isHud = variant === "hud";
  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      type={onClick ? "button" : undefined}
      className={`cloudy-pbar cloudy-pbar--${variant}`}
      onClick={onClick}
      title={title}
      aria-label={`${label} ${clamped}%`}
    >
      {/* Sparkles dekoratif di sekeliling bar (mengikut tema pastel awan) */}
      <svg className="cloudy-pbar__spark cloudy-pbar__spark--tl" viewBox="0 0 28 28" aria-hidden="true">
        <path
          d="M11 2 L13 9 L20 11 L13 13 L11 20 L9 13 L2 11 L9 9 Z"
          fill="#8be0ff"
        />
        <path
          d="M22 3 L23 6 L26 7 L23 8 L22 11 L21 8 L18 7 L21 6 Z"
          fill="#d8b4fe"
        />
      </svg>
      <svg className="cloudy-pbar__spark cloudy-pbar__spark--br" viewBox="0 0 28 28" aria-hidden="true">
        <path
          d="M16 4 L18 11 L25 13 L18 15 L16 22 L14 15 L7 13 L14 11 Z"
          fill="#f9a8d4"
        />
        <path
          d="M6 17 L7 20 L10 21 L7 22 L6 25 L5 22 L2 21 L5 20 Z"
          fill="#8be0ff"
        />
      </svg>

      {/* Baris atas: Label & Peratus */}
      <div className="cloudy-pbar__meta">
        <span className="cloudy-pbar__label">{label}</span>
        <span className="cloudy-pbar__pct">
          {clamped}%
          <svg width="11" height="11" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M8 1 L9.8 6.2 L15 8 L9.8 9.8 L8 15 L6.2 9.8 L1 8 L6.2 6.2 Z"
              fill="#f5d076"
            />
          </svg>
        </span>
      </div>

      {/* Trek kaca pastel + isian gradien merah jambu -> lavender -> biru langit */}
      <div
        className="cloudy-pbar__track"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="cloudy-pbar__fill" style={{ width: `${fillWidth}%` }}>
          <span className="cloudy-pbar__gloss" aria-hidden="true" />
          <span className="cloudy-pbar__trail" aria-hidden="true" />
        </div>

        {/* Ikon awan comel berbintang emas yang meluncur mengikut kemajuan */}
        <span
          className="cloudy-pbar__cloud"
          style={{ left: `${cloudPos}%` }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 64 42"
            width={isHud ? 34 : 52}
            height={isHud ? 22 : 34}
            fill="none"
          >
            <defs>
              <linearGradient id={`cpCloudFill-${variant}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#fde8f5" />
                <stop offset="100%" stopColor="#dff1ff" />
              </linearGradient>
              <linearGradient id={`cpStarFill-${variant}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff4b8" />
                <stop offset="100%" stopColor="#f0b95b" />
              </linearGradient>
            </defs>
            {/* Badan awan gebu */}
            <path
              d="M17 34 H47 C53.5 34 58 29.6 58 24 C58 19.2 54.5 15.2 49.8 14.4 C48.2 8.8 42.8 5 36.4 5 C31.4 5 27 7.6 24.6 11.6 C23.4 11.1 22 10.8 20.5 10.8 C15 10.8 10.6 14.9 10.2 20.2 C6.6 21.3 4 24.5 4 28.2 C4 31.6 7 34 11 34 Z"
              fill={`url(#cpCloudFill-${variant})`}
              stroke="#b79ee6"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Pipi merah jambu lembut */}
            <ellipse cx="22" cy="27" rx="5.5" ry="2.4" fill="#fbcfe8" opacity="0.7" />
            {/* Bintang emas comel di bahagian atas kanan awan */}
            <path
              d="M46 7.5 L48.2 12.1 L53.2 12.8 L49.6 16.3 L50.5 21.2 L46 18.8 L41.5 21.2 L42.4 16.3 L38.8 12.8 L43.8 12.1 Z"
              fill={`url(#cpStarFill-${variant})`}
              stroke="#d99a3a"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Wrapper>
  );
}
