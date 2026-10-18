import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import styles from "./ProjectTV.module.css"; // Ou o seu CSS adaptado
import Image from "next/image";

interface ProjectTVProps {
  projeto: {
    nome: string;
    assets: string[];
  },
  currentScreen: number
}

export default function ProjectTV({ projeto, currentScreen }: ProjectTVProps) {

  if (!projeto || !projeto.assets) return null;
  const currentAsset = projeto.assets && projeto.assets[currentScreen];
  return (
    <div className={styles.tvWrapper}>
      <div className={styles.tvBezel}>
        <div className={styles.tvScreen}>
          <div className={styles.tvGlare}></div>
          {currentAsset ? (
            <ScreenAsset
              path={currentAsset}
              alt={`${projeto.nome} tela ${currentScreen + 1}`}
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
  );
}

// Subcomponente auxiliar para renderizar imagem ou vídeo
function ScreenAsset({ path, alt }: { path: string; alt: string }) {
  if (!path) return null;

  const extension = path.split(".").pop()?.toLowerCase() || "";
  const isImage = ["png", "jpg", "jpeg", "webp"].includes(extension);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={styles.assetWrapper}>
      {!loaded && <div className={styles.blackPlaceholder}></div>}
      {isImage ? (
        <Image
          src={path}
          alt={alt}
          width={1920}
          height={1080}
          className={styles.assetContent}
          onLoadingComplete={() => setLoaded(true)}
        />
      ) : (
        <video
          src={path}
          className={styles.assetContent}
          poster="/assets/Gabriel_foto.png" 
          autoPlay
          loop
          controls
          playsInline
        />
      )}
    </div>
  );
}
