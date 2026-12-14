"use client";

import { useState } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import styles from "./JourneySlider.module.css";

interface JourneyStep {
  image: string;
  title: string;
  description: string;
}

interface JourneySliderProps {
  journey: JourneyStep[];
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function JourneySlider({ journey }: JourneySliderProps) {
  const [current, setCurrent] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(() => new Set());
  const total = journey?.length ?? 0;

  if (!total) return null;

  const go = (index: number) => setCurrent((index + total) % total);

  return (
    <section
      className={styles.journeySlider}
      aria-roledescription="carousel"
      aria-label="Atuação na empresa"
    >
      <div className={styles.journeyCard}>
        <div className={styles.journeyInner}>
          <div className={styles.stage} aria-live="polite">
            {journey.map((step, i) => {
              const pos =
                i === current ? "active" : i < current ? "before" : "after";

              return (
                <article
                  key={`${step.title}-${i}`}
                  className={styles.slide}
                  data-pos={pos}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} de ${total}`}
                >
                  <figure
                    className={styles.media}
                    data-loaded={loadedImages.has(step.image)}
                  >
                    <div className={styles.skeleton} aria-hidden="true" />
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      loading="eager"
                      sizes="(min-width: 1600px) 650px, 100vw"
                      className={styles.image}
                      onLoad={() =>
                        setLoadedImages((images) => new Set(images).add(step.image))
                      }
                      onError={() =>
                        setLoadedImages((images) => new Set(images).add(step.image))
                      }
                    />
                  </figure>

                  <div className={styles.copy}>
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {total > 1 && (
            <nav className={styles.controls} aria-label="Navegação pelas etapas">
              <div className={styles.progress}>
                {journey.map((step, i) => (
                  <button
                    key={`${step.title}-dot-${i}`}
                    type="button"
                    className={styles.bar}
                    data-active={i === current}
                    onClick={() => go(i)}
                    aria-label={`Ir para ${step.title}`}
                    aria-current={i === current}
                  />
                ))}
              </div>

              <span className={styles.counter}>
                <b>{pad(current + 1)}</b> / {pad(total)}
              </span>

              <div className={styles.arrows}>
                <button
                  type="button"
                  onClick={() => go(current - 1)}
                  aria-label="Etapa anterior"
                >
                  <FaChevronLeft />
                </button>
                <button
                  type="button"
                  onClick={() => go(current + 1)}
                  aria-label="Próxima etapa"
                >
                  <FaChevronRight />
                </button>
              </div>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}