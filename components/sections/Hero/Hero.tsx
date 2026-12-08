"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import GradientText from "../../shared/GradientText";
import ParticleBackground from "./ParticleBackground";
import Typewriter from "./Typewriter";
import MagneticButton from "./MagneticButton";
import { useLang } from "@/contexts/language/LanguageContext";

export default function Hero() {
  const { t } = useLang();
  const router = useRouter();

  const typewriterTexts = [t("hero", "title"), t("hero", "description")];
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] text-center overflow-hidden">
      <ParticleBackground />

      <motion.div
        className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-60 md:h-60 rounded-full mx-auto mb-10 group shadow-[0_0_60px_-15px_rgba(99,102,241,0.55)]"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring" }}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 p-0.5">
          <div className="relative h-full w-full rounded-full overflow-hidden bg-white dark:bg-gray-900 p-0.5">
            <Image
              src="/avatar.jpg"
              alt="Nguyen Van Hieu"
              fill
              priority
              sizes="(max-width: 640px) 192px, (max-width: 768px) 224px, 240px"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold">
          {t("hero", "greeting")} <GradientText text={t("hero", "name")} />
        </h1>
        <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto min-h-[1.75rem]">
          <Typewriter texts={typewriterTexts} />
        </p>
      </motion.div>

      <MagneticButton
        className="mt-10 px-6 py-3 bg-indigo-600 text-white rounded-full font-medium shadow-md hover:bg-indigo-500 transition cursor-pointer"
        onClick={() => router.push("/projects")}
      >
        {t("hero", "cta")}
      </MagneticButton>
    </section>
  );
}
