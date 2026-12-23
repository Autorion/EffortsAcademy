import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import "./PagePaintTransition.css";

export default function PagePaintTransition() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  const sequence = useRef(0);
  const [stroke, setStroke] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    if (window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px), (pointer: coarse)").matches) {
      setStroke(null);
      return;
    }

    setStroke(++sequence.current);
  }, [pathname]);

  if (stroke === null) return null;

  return (
    <div className="page-paint-overlay" aria-hidden="true">
      <svg
        key={stroke}
        className="page-paint-stroke"
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
        focusable="false"
        onAnimationEnd={() => setStroke(null)}
      >
        {/* Uneven edges and fine streaks suggest a wide paintbrush. */}
        <path
          fill="#f6d77b"
          d="M30 -12H1130L1155 10 1142 28 1195 45 1150 60 1180 83 1148 102 1200 124 1155 144 1184 171 1144 190 1192 217 1159 240 1185 265 1145 290 1197 310 1150 335 1188 356 1147 382 1194 402 1154 426 1181 452 1148 480 1195 500 1150 525 1188 551 1147 574 1170 612H28L50 585 14 560 49 535 6 510 38 486 16 460 48 435 4 412 35 386 10 360 49 334 12 308 37 282 1 257 48 232 10 205 37 178 6 151 48 125 15 99 42 73 9 49 39 25Z"
        />
        <path
          fill="#155bc8"
          d="M45 -12H1090L1118 14 1100 32 1162 48 1115 64 1148 85 1100 105 1168 128 1120 145 1155 171 1106 195 1160 219 1122 241 1157 267 1102 292 1170 313 1117 337 1156 358 1105 384 1163 404 1118 429 1151 454 1102 481 1165 503 1110 528 1159 553 1110 577 1135 612H43L61 587 31 560 67 534 25 510 56 487 34 460 66 435 22 412 53 386 29 360 67 334 30 308 55 282 19 257 66 232 28 205 55 178 24 151 66 125 33 99 60 73 27 49 57 25Z"
        />
        <g stroke="#fff" strokeOpacity=".22" strokeWidth="2" strokeLinecap="round">
          <path d="M38 85H155M49 176H245M30 310H176M45 462H209M60 559H145" />
          <path d="M995 45H1150M1020 146H1135M970 264H1150M1005 403H1155M980 526H1140" />
        </g>
      </svg>
    </div>
  );
}
