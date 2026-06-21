import ImagePlaceholder from './ImagePlaceholder.jsx'

export default function Gallery() {
  return (
    <section id="gallery" className="py-22 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-wine-500 mb-2.5">
            School Life
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-blue-800">
            Gallery
          </h2>
          <p className="text-gray-500 mt-2.5">
            A glimpse into life at Great True Vine — replace the placeholders with
             actual photos.
          </p>
        </div>

        {/* Each ImagePlaceholder below maps to /public/images/gallery-1.jpg, gallery-2.jpg, etc. */}
        <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[420px]">
          <ImagePlaceholder label="Photo 1" className="row-span-2 h-full" />
          {/* hint="Portrait layout" */}
          <ImagePlaceholder label="Photo 2" className="h-full" />
          <ImagePlaceholder label="Photo 3" className="h-full" />
          <ImagePlaceholder
            label="Photo 4 — Wide landscape shot"
            className="col-span-2 h-full"
          />
        </div>

        <div className="text-center mt-7">
          <a
            href="#"
            className="inline-block bg-wine-500 hover:bg-wine-700 text-white font-semibold text-sm px-7 py-3 rounded transition-colors"
          >
            View Full Gallery
          </a>
        </div>
      </div>
    </section>
  );
}
