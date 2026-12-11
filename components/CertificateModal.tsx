"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { getLenis } from "@/lib/scroll";
import { EASE } from "@/lib/motion";
import { experience } from "@/data/experience";

const { certificate } = experience;

/** Lightbox sertifikat: gambar asli ditampilkan utuh (object-contain, rasio asli). */
export default function CertificateModal({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      getLenis()?.start();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog" aria-modal="true" aria-label="Sertifikat Praktik Kerja Lapangan"
        initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.96 }}
        transition={{ duration: 0.5, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-full max-w-full items-center justify-center"
      >
        <Image
          src={certificate.src} alt={certificate.alt} width={certificate.width} height={certificate.height}
          unoptimized priority sizes="100vw"
          className="h-auto max-h-[calc(100dvh-5.5rem)] w-auto max-w-full rounded-lg border border-line object-contain shadow-2xl sm:max-h-[calc(100dvh-4rem)]"
        />
        <motion.button
          ref={closeRef} onClick={onClose} aria-label="Tutup sertifikat"
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.3, delay: 0.15, ease: EASE }}
          whileHover={{ rotate: 90 }} whileTap={{ scale: 0.9 }}
          className="glass absolute -top-12 right-0 grid h-11 w-11 place-items-center rounded-full text-fg transition-colors duration-300 hover:bg-fg/10 sm:-right-14 sm:top-0"
        >
          <X size={20} aria-hidden />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
