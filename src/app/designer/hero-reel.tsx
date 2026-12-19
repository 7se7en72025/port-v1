"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { DesignProject } from "./design-projects";
import styles from "./showcase.module.css";

const frameClasses = [styles.reelWide, styles.reelOasis, styles.reelApogee];

export function HeroReel({ projects }: { projects: DesignProject[] }) {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 160, damping: 24 });
  const springY = useSpring(y, { stiffness: 160, damping: 24 });

  return (
    <div
      className={styles.heroReel}
      aria-hidden="true"
      onPointerMove={(event) => {
        if (reducedMotion || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 26);
        y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 18);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <div className={styles.reelGrid} />
      <motion.div className={styles.reelStack} style={{ x: springX, y: springY }}>
        {projects.map((project, index) => (
          <div key={project.slug} className={`${styles.reelFrame} ${frameClasses[index]}`}>
            <Image
              src={project.screens[0].src}
              alt=""
              width={project.screens[0].width}
              height={project.screens[0].height}
              sizes={index === 0 ? "(max-width: 48rem) 80vw, 660px" : "(max-width: 48rem) 29vw, 230px"}
              fetchPriority={index === 0 ? "high" : undefined}
            />
          </div>
        ))}
      </motion.div>
      <span className={styles.reelCaption}>Oasis ’25 <span>/</span> APOGEE ’26</span>
    </div>
  );
}
