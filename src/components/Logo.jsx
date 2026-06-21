export default function Logo({ light = false }) {
  return (
    <div className="flex items-center gap-3">
      <div>
        <img src="/images/great-true-vine.png" alt="True Vine Primary School logo" className="w-12 h-12 object-contain" />
      </div>
      <div>
        <div
          className={`font-display font-bold text-lg leading-tight ${light ? "text-white" : "text-blue-800"}`}
        >
          Great True Vine
        </div>
        <div
          className={`text-[11px] uppercase tracking-wider ${light ? "text-white/70" : "text-blue-400"}`}
        >
           Schools
        </div>
      </div>
    </div>
  );
}
