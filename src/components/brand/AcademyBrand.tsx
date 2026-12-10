import './academy-brand.css';

// Original vector adaptation of the selected second logo concept.
export default function AcademyBrand({ footer = false }: { footer?: boolean }) {
  return <span className={`ea-academy-brand${footer ? ' ea-academy-brand-footer' : ''}`} aria-label="Efforts Academy">
    <svg className="ea-brand-emblem" viewBox="0 0 58 58" aria-hidden="true" focusable="false">
      <path d="M29 4C14 4 4 15 4 30c0 13 9 23 23 25" fill="none" stroke="#2479dc" strokeWidth="3.5" strokeLinecap="round"/>
      <path d="M7 37c6 12 17 15 29 10 10-4 17-13 18-26-5 8-11 13-21 17-10 4-18 4-26-1Z" fill="#12366e"/>
      <path d="M10 35c8 11 24 12 36-3 3-4 5-8 6-13-8 10-18 14-27 14-6 0-11-1-15 2Z" fill="#2581e7"/>
      <circle cx="18" cy="24" r="5.7" fill="#1260c9"/><circle cx="36" cy="16" r="6.6" fill="#2479dc"/>
      <path d="M9 30c7 3 14 4 21-1-4 7-6 12-7 19l-7-3c0-5-2-10-7-15Z" fill="#1260c9"/>
      <path d="M23 24c11 5 20 1 27-7-3 12-10 19-19 23-1-7-3-12-8-16Z" fill="#2479dc"/>
      <path d="m34 2 1.5 3.7 4 .4-3 2.5.9 3.9L34 10.4l-3.4 2.1.9-3.9-3-2.5 4-.4Z" fill="#edb53d"/>
      <path d="m46 2 1 2.8 3 .2-2.3 1.9.7 2.9L46 8.2l-2.5 1.6.7-2.9-2.2-1.9 2.9-.2Z" fill="#edb53d"/>
    </svg>
    <span className="ea-brand-divider" aria-hidden="true"/>
    <span className="ea-brand-type" aria-hidden="true"><span className="ea-brand-word">Effor<span className="ea-brand-capped">t<svg className="ea-brand-cap" viewBox="0 0 48 30" focusable="false"><path d="M10 12v8c7 5 19 5 26 0v-8" fill="#16376f"/><path d="M2 11 24 2l22 9-22 10Z" fill="#0d2b60" stroke="#d9a73e" strokeWidth="1.2"/><path d="m24 3 22 8-22 6L2 11Z" fill="#2b5aab"/><g className="ea-brand-tassel"><path d="M24 11 43 13v10" fill="none" stroke="#e8b646" strokeWidth="1.8" strokeLinecap="round"/><path d="m43 21-3 7h6Z" fill="#e8b646"/></g></svg></span>s <span className="ea-brand-academy">Academy</span></span><span className="ea-brand-sub">COACHING · STANDARDS 1–10</span></span>
  </span>;
}
