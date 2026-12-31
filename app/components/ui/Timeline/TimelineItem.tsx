"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  FaChevronLeft,
  FaChevronRight,
  FaGlobe,
  FaLinkedin,
} from "react-icons/fa6";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import type { TimelineEntry } from "../../../data/timeline";
import styles from "./TimelineItem.module.css";
import JourneySlider from "./JourneySlider";

interface TimelineItemProps {
  item: TimelineEntry;
}

export default function TimelineItem({ item }: TimelineItemProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const itemRef = useRef<HTMLElement>(null);
  const dataRef = useRef<HTMLDivElement>(null);
  const currentStep = item.journey[currentSlide];

  useEffect(() => {
    const root = itemRef.current;
    const period = dataRef.current;

    if (!root || !period) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(period, {
        width: 0,
        opacity: 0,
        scrollTrigger: {
          trigger: period,
          start: "top 80%",
          end: "top 50%",
          scrub: 0.6,
        },
      });
    }, root);

    const refreshTimeout = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);

    return () => {
      window.clearTimeout(refreshTimeout);
      ctx.revert();
    };
  }, []);

  const handlePrev = () => {
    setCurrentSlide((previous) =>
      previous > 0 ? previous - 1 : item.journey.length - 1,
    );
  };

  const handleNext = () => {
    setCurrentSlide((previous) =>
      previous < item.journey.length - 1 ? previous + 1 : 0,
    );
  };

  if (!currentStep) {
    return null;
  }

  return (
    <article ref={itemRef} className={styles.timelineItem}>
      <div className={styles.timelineItemInstitution}>
        <div className={styles.timelineItemTitle}>
          <figure className={styles.logoContainer}>
            <Image
              src={item.logo}
              alt={item.institution}
              width={120}
              height={120}
              className={styles.logoIcon}
            />
          </figure>
          <span>
            <h3>{item.title}</h3>
            <nav aria-label={`Links de ${item.institution}`}>
              {item.website ? (
                <a
                  href={item.website}
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label={`Site de ${item.institution}`}
                >
                  <FaGlobe />
                </a>
              ) : null}
              {item.linkedin ? (
                <a
                  href={item.linkedin}
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label={`LinkedIn de ${item.institution}`}
                >
                  <FaLinkedin />
                </a>
              ) : null}
            </nav>
          </span>
        </div>
        <p>{item.impactStatement}</p>
        {item.skills?.length ? (
          <div className={styles.skillsTimeline}>
            {item.skills.map((skill) => (
              <span key={skill} className={styles.technology}>
                {skill}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div ref={dataRef} className={styles.timelineItemPeriod}>
        <span className={styles.perziodBullet} />
        <span className={styles.periodDate}>
          {item.isCurrent && !item.endDate ? `${"Desde " + item.startDate}` : `${item.startDate} - ${item.endDate}`}
        </span>
      </div>

      <JourneySlider journey={item.journey} />
    </article>
  );
}
