"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { LabProject } from "@/app/api/lab/lab";
import styles from "./gallery.module.css";

type Props = Pick<LabProject, "id" | "title" | "category" | "image" | "video" | "demoUrl"> & { priority: boolean };

export default function Experiment({ id, title, category, image, video, demoUrl, priority }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <article className={styles.item}>
      <button className={styles.preview} aria-label={`Preview ${title}`} aria-haspopup="dialog"
        onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
        {video ? (
          <video src={video} autoPlay loop muted playsInline aria-hidden="true" />
        ) : image && (
          <Image src={image} alt="" fill priority={priority} sizes="(max-width: 700px) 90vw, 52vw" />
        )}
      </button>
      <h2><Link href={`/lab/${id}`}>{title}</Link></h2>
      <div className={styles.tags}>
        {category.split(" · ").map(tag => <span key={tag}>{tag}</span>)}
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-label={title} data-lenis-prevent
        onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <header><strong>{title}</strong><button onClick={() => dialog.current?.close()}>Close ×</button></header>
          {open && (video ? (
            <video src={video} controls autoPlay loop muted playsInline />
          ) : image && <Image src={image} alt={title} width={1500} height={1000} unoptimized />)}
          <footer>
            <Link href={`/lab/${id}`} onClick={() => dialog.current?.close()}>View experiment</Link>
            {demoUrl && <a href={demoUrl} target="_blank" rel="noopener noreferrer">Try it live</a>}
          </footer>
        </div>
      </dialog>
    </article>
  );
}
