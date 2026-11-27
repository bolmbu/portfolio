"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Play, X, Maximize2 } from "lucide-react";
import Image from "next/image";

type MediaProps = { title: string; image: string; video?: string; certificate?: boolean };

export default function ProjectMedia({ title, image, video, certificate = false }: MediaProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className={certificate ? "certificate-trigger" : "media-trigger"}>
        {certificate ? (
          <>
            <Maximize2 size={16} aria-hidden="true" /> ดูใบรับรอง
          </>
        ) : (
          <>
            <Play size={16} fill="currentColor" aria-hidden="true" /> ดูวิดีโอสาธิต
          </>
        )}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content
          className={certificate ? "dialog-content certificate-dialog" : "dialog-content"}
        >
          <div className="dialog-header">
            <div>
              <Dialog.Title>{title}</Dialog.Title>
              <Dialog.Description>
                {certificate ? "ใบรับรองการอบรม" : "วิดีโอสาธิตต้นแบบและขั้นตอนการใช้งาน"}
              </Dialog.Description>
            </div>
            <Dialog.Close className="icon-button" aria-label="ปิดหน้าต่าง">
              <X aria-hidden="true" size={22} />
            </Dialog.Close>
          </div>
          {video ? (
            <video
              className="dialog-video"
              controls
              autoPlay
              playsInline
              preload="metadata"
              poster={image}
            >
              <source src={video} type="video/mp4" />
              เบราว์เซอร์ของคุณไม่รองรับวิดีโอ
            </video>
          ) : (
            <Image
              src={image}
              alt={title}
              width={1320}
              height={1020}
              sizes="90vw"
              className="dialog-image"
            />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
