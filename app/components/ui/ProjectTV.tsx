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
  const [animateOn, setAnimateOn] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setAnimateOn(true);
    const timeout = setTimeout(() => setAnimateOn(false), 600);
    return () => clearTimeout(timeout);
  }, [projeto]);

  if (!projeto || !projeto.assets) return null;
  const currentAsset = projeto.assets[currentScreen];

  return (
    <>
      <div className={styles.tvWrapper}>
        <div className={styles.tvBezel}>
          <div className={styles.tvScreen}>
            <div className={`${styles.tvGlare} ${animateOn ? styles.tvOn : ""}`}></div>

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
                path={currentAsset}
                alt={`${projeto.nome} tela ${currentScreen + 1}`}
                isModalOpen={isModalOpen}
              />
            ) : (
              <div className={styles.noSignalContainer}>
                <span className={styles.noSignalText}>// NO_SIGNAL</span>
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

// Subcomponente ScreenAsset (mantém igual ao que você já tinha)
function ScreenAsset({ path, alt, isModalOpen }: { path: string; alt: string, isModalOpen: boolean }) {
  if (!path) return null;

  const extension = path.split(".").pop()?.toLowerCase() || "";
  const isImage = ["png", "jpg", "jpeg", "webp"].includes(extension);
  const [loaded, setLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [animateFade, setAnimateFade] = useState(false);

  useEffect(() => {
    setAnimateFade(true);
    const timeout = setTimeout(() => setAnimateFade(false), 500);
    return () => clearTimeout(timeout);
  }, [path]);

  useEffect(() => {
    if (!isImage) {
      if (videoRef.current && !isImage) {
        videoRef.current.pause();
      } else {
        videoRef.current?.play().catch(() => {
          // Ignora erros caso o browser bloqueie o autoplay automático
        });
      }
    }
  }, [isModalOpen]);

  useEffect(() => {
    setLoaded(false);
  }, [path]);

  return (
    <div className={styles.assetWrapper}>
      {!loaded && <div className={styles.blackPlaceholder}></div>}
      {isImage ? (
        <Image
          src={path}
          alt={alt}
          width={1920}
          height={1080}
          className={`${styles.assetContent} ${loaded ? styles.assetVisible : styles.assetHidden} ${animateFade ? styles.fadeIn : ""
            }`}
          onLoadingComplete={() => setLoaded(true)}
        />
      ) : (
        <video
          ref={videoRef}
          src={path}
          className={`${styles.assetContent} ${loaded ? styles.assetVisible : styles.assetHidden} ${animateFade ? styles.fadeIn : ""
            }`}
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