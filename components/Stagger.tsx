"use client";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

const parent = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const child = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} variants={parent} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>{children}</motion.div>;
}
export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} variants={child}>{children}</motion.div>;
}
