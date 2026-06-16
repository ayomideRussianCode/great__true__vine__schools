export default function Logo({ light = false }) {
  return (
    <div className="flex items-center gap-3">
      {/*
        Drop the school logo file into /public/images/logo.png
        then replace the placeholder div below with:
        <img src="/images/logo.png" alt="True Vine Primary School logo" className="w-12 h-12 object-contain" />
      */}
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center text-[10px] text-center leading-tight border-2 ${
          light ? 'bg-white/15 border-white/40 text-white/70' : 'bg-blue-50 border-blue-200 text-blue-400'
        }`}
      >
        LOGO
      </div>
      <div>
        <div className={`font-display font-bold text-lg leading-tight ${light ? 'text-white' : 'text-blue-800'}`}>
          Great True Vine
        </div>
        <div className={`text-[11px] uppercase tracking-wider ${light ? 'text-white/70' : 'text-blue-400'}`}>
          Primary School
        </div>
      </div>
    </div>
  )
}
