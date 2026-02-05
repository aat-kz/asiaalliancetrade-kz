import { useState } from "react";
import { Download, Eye, X, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CertificateCardProps {
  title: string;
  description: string;
  previewImage: string;
  downloadHref: string;
}

export const CertificateCard = ({ title, description, previewImage, downloadHref }: CertificateCardProps) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <>
      <div className="card-steel overflow-hidden">
        {/* Preview Image */}
        <div
          className="relative aspect-[3/4] mb-4 rounded-lg overflow-hidden cursor-pointer group bg-muted"
          onClick={() => setIsPreviewOpen(true)}
        >
          <img
            src={previewImage}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-steel-dark/0 group-hover:bg-steel-dark/40 transition-colors duration-300 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300">
              <ZoomIn className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
        </div>

        {/* Info */}
        <h3 className="text-lg font-semibold text-steel-dark mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => setIsPreviewOpen(true)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium border border-border rounded-md hover:bg-accent transition-colors"
          >
            <Eye className="w-4 h-4" />
            Просмотр
          </button>
          <a
            href={downloadHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            <Download className="w-4 h-4" />
            Скачать
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {isPreviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-steel-dark/90 p-4"
            onClick={() => setIsPreviewOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute -top-12 right-0 flex gap-2">
                <a
                  href={downloadHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary/80 hover:bg-primary flex items-center justify-center transition-colors"
                >
                  <Download className="w-5 h-5 text-primary-foreground" />
                </a>
                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary/40 flex items-center justify-center transition-colors"
                >
                  <X className="w-6 h-6 text-primary-foreground" />
                </button>
              </div>
              <img
                src={previewImage}
                alt={title}
                className="w-full h-full object-contain rounded-lg shadow-2xl"
              />
              <p className="text-center text-primary-foreground mt-4 font-medium">
                {title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
