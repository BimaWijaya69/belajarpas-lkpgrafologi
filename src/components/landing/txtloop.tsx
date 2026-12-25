"use client";

import TextLoop from "@/components/TextLoop";

export function Textloop() {
  return (
    <section
      aria-label="Highlight BelajarPas"
      className="relative z-0 w-full overflow-x-clip py-8 md:py-12"
    >
      <div className="relative mx-auto flex h-44 w-full items-center justify-center md:h-56">
        <TextLoop
          text="Belajar ✦ Pas"
          shape="wave"
          speed={90}
          direction="forward"
          separator="✦"
          curviness={45}
          tilt={0}
          fontSize={34}
          fontWeight={800}
          letterSpacing={2}
          uppercase
          ribbon
          ribbonColor="#fde047"
          ribbonWidth={60}
          edgeFade={0}
          cross={false}
          crossAngle={16}
          draggable={false}
          scrollBoost={0}
          outline={false}
          pauseOnHover
          outlineWidth={1.5}
        />
      </div>
    </section>
  );
}
