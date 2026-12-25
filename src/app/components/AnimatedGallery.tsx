"use client";

import Image from "next/image";
import { useRef } from "react";
import { useInView } from "framer-motion";
import type { AnimatedGalleryBlock } from "../data/type";
import styles from "./AnimatedGallery.module.css";

export default function AnimatedGallery({ block }: { block: AnimatedGalleryBlock }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "100px" });

  return (
    <figure id={block.id} className={styles.gallery} aria-label={block.label}>
      <div ref={ref} className={styles.frame} data-variant={block.variant} data-paused={!visible}>
        {block.columns.map((pair, column) => (
          <div className={styles.track} key={column} style={{ animationDuration: `${block.durationSeconds ?? 12}s` }}>
            {[0, 1].map(copy => (
              <div className={styles.group} key={copy} aria-hidden={copy === 1}>
                {pair.map((image, row) => (
                  <Image key={image.src} src={image} unoptimized
                    alt={copy ? "" : `${block.label} · ${row * block.columns.length + column + 1}`} />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </figure>
  );
}
