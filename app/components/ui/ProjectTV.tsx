"use client";

import { useState, useEffect, useRef } from "react";
import { FaExpand } from "react-icons/fa6";
import styles from "./ProjectTV.module.css";
import Image from "next/image";
import ProjectModal from "./ProjectModal";

interface ProjectTVProps {
  projeto: {
    nome: string;
    assets: string[];
  };
  currentScreen: number;
  onPrevScreen: () => void;
  onNextScreen: () => void;
}

export default function ProjectTV({
  projeto,
  currentScreen,
  onPrevScreen,
  onNextScreen,
}: ProjectTVProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!projeto || !projeto.assets) return null;
  const currentAsset = projeto.assets[currentScreen];

  return (
    <>
      <div className={styles.tvWrapper}>
        <div className={styles.tvBezel}>
          <div className={styles.tvScreen}>
            <div className={`${styles.tvGlare} ${styles.tvOn}`}></div>

            {currentAsset && (
              <button
                type="button"
                className={styles.fullscreenBtn}
                onClick={() => setIsModalOpen(true)}
                aria-label="Expandir imagem"
              >
                <FaExpand />
              </button>
            )}

            {currentAsset ? (
              <ScreenAsset
                key={currentAsset}
                path={currentAsset}
                alt={`${projeto.nome} tela ${currentScreen + 1}`}
                isModalOpen={isModalOpen}
              />
            ) : (
              <div className={styles.noSignalContainer}>
                <span className={styles.noSignalText}>{"// NO_SIGNAL"}</span>
                <span className={styles.noSignalSub}>ASSET NOT FOUND [{currentScreen + 1}]</span>
              </div>
            )}
          </div>
          <div className={styles.tvLogo}></div>
        </div>
        <div className={styles.tvNeck}></div>
        <div className={styles.tvStand}></div>
      </div>

      {/* Modal Lightbox Dedicado */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        projeto={projeto}
        currentScreen={currentScreen}
        onPrevScreen={onPrevScreen}
        onNextScreen={onNextScreen}
      >
      </ProjectModal>
    </>
  );
}

function ScreenAsset({
  path,
  alt,
  isModalOpen,
}: {
  path: string;
  alt: string;
  isModalOpen: boolean;
}) {
  const extension = path.split(".").pop()?.toLowerCase() || "";
  const isImage = ["png", "jpg", "jpeg", "webp"].includes(extension);
  const [loaded, setLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isImage && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isImage, isModalOpen]);

  if (!path) return null;

  return (
    <div className={styles.assetWrapper}>
      {!loaded && <div className={styles.blackPlaceholder}></div>}
      {isImage ? (
        <Image
          src={path}
          alt={alt}
          width={1920}
          height={1080}
          className={`${styles.assetContent} ${loaded ? styles.assetVisible : styles.assetHidden} ${styles.fadeIn}`}
          onLoad={() => setLoaded(true)}
        />
      ) : (
        <video
          ref={videoRef}
          src={path}
          className={`${styles.assetContent} ${loaded ? styles.assetVisible : styles.assetHidden} ${styles.fadeIn}`}
          poster="/assets/Gabriel_foto.png"
          autoPlay
          loop
          controls
          playsInline
          preload="auto"
          onCanPlay={() => setLoaded(true)}
        />
      )}
    </div>
  );
}