"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const GithubIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .297C5.37.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.334-5.466-5.93 0-1.31.47-2.38 1.235-3.22-.135-.303-.54-1.524.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.04.138 3 .404 2.28-1.552 3.285-1.23 3.285-1.23.645 1.652.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export default function GithubLink() {
  return (
    <motion.a
      href="https://github.com/IgYaHiko/Tanya-confess"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Contribute on GitHub"
      title="Contribute on GitHub"
      className="
        fixed top-[76px] right-[88px]
        md:top-[64px] md:right-[100px]
        z-40
        flex items-center justify-center gap-2
        rounded-full
        border border-accent/25
        bg-background/30 backdrop-blur-md
        p-2.5 md:px-4 md:py-2.5
        text-accent/80
        hover:text-accent
        hover:border-accent/60
        hover:bg-white/5
        transition-colors duration-300
        cursor-pointer
      "
    >
      <GithubIcon />

      <span className="hidden md:inline text-xs font-body">
        Contribute
      </span>

      <ArrowUpRight
        size={12}
        className="hidden md:block opacity-60"
      />
    </motion.a>
  );
}