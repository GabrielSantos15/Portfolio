"use client";

import { useEffect, useRef } from "react";
import { FaXmark, FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import Image from "next/image";
import styles from "./ProjectModal.module.css";
import DataWave from "./DataWave";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  projeto: {
    nome: string;
    assets: string[];
  };
  currentScreen: number;
  onPrevScreen: () => void;
  onNextScreen: () => void;
}

export default function ProjectModal({
  isOpen,
  onClose,
  projeto,
  currentScreen,
  onPrevScreen,
  onNextScreen,
}: ProjectModalProps) {
  const touchStart = useRef({ x: 0, y: 0 });
  // Suporte a teclas do teclado (ESC fecha, Setas navegam)
  useEffect(() => {
    if (!isOpen) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrevScreen();
      if (e.key === "ArrowRight") onNextScreen();
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onPrevScreen, onNextScreen]);
  
  if (!isOpen) return null;
  
  
  
  
  // Scroll para passar as telas no mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];

    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    // Não interferir nos controles de vídeo ou botões
    if (
      (e.target as HTMLElement).closest("button, video")
    ) {
      return;
    }

    const touch = e.changedTouches[0];

    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;

    // Ignorar movimentos pequenos ou predominantemente verticais
    if (Math.abs(deltaX) < 50) return;
    if (Math.abs(deltaX) < Math.abs(deltaY) * 1.3) return;

    if (deltaX < 0) {
      onNextScreen();
    } else {
      onPrevScreen();
    }
  };

  const currentAsset = projeto.assets[currentScreen];
  const extension = currentAsset?.split(".").pop()?.toLowerCase() || "";
  const isImage = ["png", "jpg", "jpeg", "webp"].includes(extension);

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <DataWave />
          <span className={styles.modalTitle}>
            {"// "}
            {projeto.nome} — TELA {currentScreen + 1} / {projeto.assets.length}
          </span>
          <button className={styles.closeModalBtn} onClick={onClose} aria-label="Fechar">
            <FaXmark />
          </button>
        </div>

        {/* Corpo com a Imagem/Vídeo e Botões Laterais */}
        <div className={styles.modalBody}>
          {projeto.assets.length > 1 && (
            <button className={`${styles.modalNavBtn} ${styles.prevBtn}`} onClick={onPrevScreen}>
              <FaChevronLeft />
            </button>
          )}

          <div
            className={styles.modalAssetWrapper}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {isImage ? (
              <Image
                src={currentAsset}
                alt={`${projeto.nome} tela ampliada`}
                width={1920}
                height={1080}
                className={styles.modalAsset}
                priority
              />
            ) : (
              <video
                src={currentAsset}
                className={styles.modalAsset}
                autoPlay
                loop
                controls
                playsInline
              />
            )}
          </div>

          {projeto.assets.length > 1 && (
            <button className={`${styles.modalNavBtn} ${styles.nextBtn}`} onClick={onNextScreen}>
              <FaChevronRight />
            </button>
          )}
        </div>

        {/* Rodapé Informativo */}
        <div className={styles.modalFooter}>
          <span>Use as setas ◄ ► do teclado para navegar e ESC para fechar.</span>
        </div>
      </div>
    </div>
  );
}