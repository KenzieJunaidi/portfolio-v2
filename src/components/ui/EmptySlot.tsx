export default function EmptySlot({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full w-full ${className}`}>
        {/* Corner brackets (CSS so they stay crisp on any aspect ratio) */}
        <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t-2 border-l-2 border-white"
        />
        <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t-2 border-r-2 border-white"
        />
        <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-white"
        />
        <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-white"
        />

        {/* Centered dotted X */}
        <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full text-white"
        >
            <line
                x1="30"
                y1="33"
                x2="70"
                y2="67"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="0.1 5.5"
                vectorEffect="non-scaling-stroke"
            />
            <line
                x1="70"
                y1="33"
                x2="30"
                y2="67"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="0.1 5.5"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    </div>
  );
}