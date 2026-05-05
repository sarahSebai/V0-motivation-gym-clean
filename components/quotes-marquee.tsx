"use client"

export function QuotesMarquee() {
  const quotes = [
    "EVERYBODY WANNA BE A BODYBUILDER BUT DON'T NOBODY WANNA LIFT NO HEAVY ASS WEIGHT",
    "★",
    "THE WORST THING I CAN BE IS THE SAME AS EVERYBODY ELSE",
    "★",
    "PAIN IS TEMPORARY, GLORY IS FOREVER",
    "★",
    "THE IRON NEVER LIES TO YOU",
    "★",
    "ONE MORE REP",
    "★",
  ]

  return (
    <div className="bg-primary py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...quotes, ...quotes].map((quote, index) => (
          <span key={index} className="text-primary-foreground text-sm md:text-base tracking-wider mx-8">
            {quote}
          </span>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  )
}
