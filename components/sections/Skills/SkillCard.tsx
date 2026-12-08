"use client";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SkillCard({
  name,
  icon: Icon,
  category,
}: {
  name: string;
  icon: LucideIcon;
  category: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-indigo-500/10 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-700"
      )}
    >
      <div className="flex flex-col items-center space-y-3 text-center">
        <div className="text-indigo-500 dark:text-indigo-400">
          <Icon size={28} />
        </div>
        <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">
          {name}
        </h4>
        <p className="text-[11px] text-gray-500 dark:text-gray-400">
          {category}
        </p>
      </div>
    </motion.div>
  );
}
