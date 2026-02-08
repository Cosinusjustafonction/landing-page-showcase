const categories = [
{
  name: 'Electronics',
  desc: 'PCBs, Components, Gadgets'
},
{
  name: 'Textiles',
  desc: 'Fabrics, Apparel, Home'
},
{
  name: 'Home Goods',
  desc: 'Furniture, Decor, Kitchen'
},
{
  name: 'Industrial',
  desc: 'Machinery, Parts, Tools'
},
{
  name: 'Consumer',
  desc: 'Toys, Sports, Accessories'
},
{
  name: 'Packaging',
  desc: 'Boxes, Labels, Materials'
}];

// Duplicate for infinite scroll
const allCategories = [...categories, ...categories, ...categories];
export function ProductCarousel() {
  return (
    <section className="py-24 overflow-hidden bg-navy-800/30">
      <div className="container mx-auto px-4 mb-12">
        <h2 className="text-3xl font-bold text-white text-center">
          Product Categories We Source
        </h2>
      </div>

      <div className="relative w-full">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-navy-900 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-navy-900 to-transparent z-10" />

        {/* Scrolling Track */}
        <div className="flex overflow-hidden group">
          <div className="flex gap-6 animate-scroll group-hover:[animation-play-state:paused] py-4 px-4">
            {allCategories.map((cat, idx) =>
            <div
              key={`${cat.name}-${idx}`}
              className="flex-shrink-0 w-72 h-96 glass-panel rounded-xl overflow-hidden relative group/card cursor-pointer hover:-translate-y-2 transition-transform duration-300">

                {/* Placeholder Image Gradient */}
                <div
                className={`absolute inset-0 bg-gradient-to-br from-navy-800 to-teal-900 opacity-50 group-hover/card:opacity-70 transition-opacity`} />


                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-gray-300">{cat.desc}</p>

                  <div className="mt-4 w-8 h-8 rounded-full bg-electric/20 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity transform translate-y-4 group-hover/card:translate-y-0 duration-300">
                    <span className="text-electric text-xl">→</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}