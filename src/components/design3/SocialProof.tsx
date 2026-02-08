
const LOGOS = [
'ACME Corp',
'GlobalTech',
'TradeMax',
'PacificGoods',
'NexGen',
'Vertex',
'OmniSource',
'PrimeTrade',
'BlueHorizon',
'StellarMfg',
'CoreSystems',
'ApexGroup'];

export function SocialProof() {
  return (
    <section className="w-full bg-navy-light py-10 border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 mb-6">
        <p className="text-center text-gray-500 text-xs font-bold tracking-[0.2em] uppercase">
          Trusted by leading global brands
        </p>
      </div>

      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex items-center space-x-16 px-8">
          {LOGOS.map((logo, i) =>
          <span
            key={`l1-${i}`}
            className="text-2xl font-bold text-gray-600 hover:text-teal transition-colors cursor-default">

              {logo}
            </span>
          )}
          {/* Duplicate for seamless loop */}
          {LOGOS.map((logo, i) =>
          <span
            key={`l2-${i}`}
            className="text-2xl font-bold text-gray-600 hover:text-teal transition-colors cursor-default">

              {logo}
            </span>
          )}
          {LOGOS.map((logo, i) =>
          <span
            key={`l3-${i}`}
            className="text-2xl font-bold text-gray-600 hover:text-teal transition-colors cursor-default">

              {logo}
            </span>
          )}
        </div>
      </div>
    </section>);

}