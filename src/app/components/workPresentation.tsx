"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

import { StaticImageData } from "next/image";

import type { IWork } from "../data/type";
import AnimatedGallery from "./AnimatedGallery";

function WorkImage({ image, index, language }: { language?: string; image: string | StaticImageData; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVideoVisible = useInView(ref, { margin: "100px" });
  const isVideo = typeof image === "string" && image.endsWith(".mp4");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isVideoVisible) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isVideoVisible]);

  return (
    <motion.div
      ref={ref}
      className="work-image w-full min-w-0 max-w-[1600px] overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
    >
      {isVideo ? (
        <video
          ref={videoRef}
          src={image as string}
          preload="none"
          loop
          muted
          playsInline
          className="w-full h-auto"
        />
      ) : (
        <Image
          width={1200}
          height={800}
          src={image}
          alt={`${language === "nl" ? "Projectbeeld" : "Work image"} ${index + 1}`}
          className="w-full h-auto"
          loading={index === 0 ? "eager" : "lazy"}
        />
      )}
    </motion.div>
  );
}

function WorkPresentation({ work }: { work: IWork }) {
  return (
    <section
      className="pb-12 md:pb-20"
    >
      <div className="flex flex-col gap-8 md:gap-16 items-center">
        {work.image.map((image, index) =>
          typeof image === "object" && "type" in image ? (
            <AnimatedGallery key={index} block={image} />
          ) : (
            <WorkImage language={work.language} key={index} image={image} index={index} />
          )
        )}
      </div>
    </section>
  );
}

export default WorkPresentation;
