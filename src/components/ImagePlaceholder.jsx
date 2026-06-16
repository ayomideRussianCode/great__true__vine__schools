export default function ImagePlaceholder({ label = 'Image', hint, className = '', dashed = true }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-400 ${
        dashed ? 'border-2 border-dashed border-blue-200' : ''
      } rounded-xl ${className}`}
    >
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <span className="text-xs font-medium text-blue-500">{label}</span>
      {/* {hint && <span className="text-[11px] text-blue-400/70">{hint}</span>} */}
    </div>
  )
}
