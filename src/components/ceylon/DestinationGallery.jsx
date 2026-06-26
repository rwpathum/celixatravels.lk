import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

export default function DestinationGallery({ destination }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const images = useMemo(() => {
    const gallery = destination.gallery_images || [];
    if (gallery.length > 0) {
      return gallery.slice(0, 4);
    }
    return [destination.image].slice(0, 4);
  }, [destination]);

  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = () =>
    setLightboxIndex((i) => (i + 1) % images.length);
  const prevImage = () =>
    setLightboxIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 lg:gap-4">
        {images.map((img, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            onClick={() => setLightboxIndex(i)}
            className="group relative overflow-hidden aspect-square rounded-lg border border-[#D4AF37]/10 hover:border-[#D4AF37]/40 transition-all duration-500"
          >
            <img
              src={img}
              alt={`${destination.name} gallery ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-[#0B0B0B]/0 group-hover:bg-[#0B0B0B]/40 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <ZoomIn size={24} className="text-[#D4AF37]" />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#0B0B0B]/98 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 text-[#D4AF37] hover:text-foreground transition-colors z-10"
              onClick={closeLightbox}
              aria-label="Close gallery"
            >
              <X size={32} />
            </button>
            <button
              className="absolute left-4 md:left-6 text-[#D4AF37] hover:text-foreground transition-colors z-10"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={40} />
            </button>
            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              src={images[lightboxIndex]}
              alt="Gallery view"
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute right-4 md:right-6 text-[#D4AF37] hover:text-foreground transition-colors z-10"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={40} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}