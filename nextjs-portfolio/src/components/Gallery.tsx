"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function Gallery({ shots }: { shots: { src: string; caption: string }[] }) {
  const [open, setOpen] = useState(shots[0]);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        {shots.map((s) => (
          <figure key={s.src} className={shots.length === 1 ? "sm:col-span-2" : ""}>
            <button
              type="button"
              className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-900/10 dark:border-white/10"
              onClick={() => {
                setOpen(s);
                dialog.current?.showModal();
              }}
            >
              <Image src={s.src} alt={s.caption} width={1440} height={900} className="h-auto max-h-96 w-full object-contain transition hover:scale-[1.02]" />
            </button>
            <figcaption className="mt-2 text-sm text-slate-600 dark:text-slate-400">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        onClick={() => dialog.current?.close()}
        className="m-auto max-h-[92vh] max-w-[94vw] cursor-zoom-out rounded-xl bg-transparent backdrop:bg-black/85"
      >
        {open && <Image src={open.src} alt={open.caption} width={2400} height={1500} className="h-auto max-h-[90vh] w-auto" />}
      </dialog>
    </>
  );
}
