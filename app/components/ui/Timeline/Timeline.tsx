"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import type { TimelineEntry } from "../../../data/timeline";
import TimelineItem from "./TimelineItem";
import styles from "./Timeline.module.css";

interface TimelineProps {
  title: string;
  subtitle: string;
  entries: TimelineEntry[];
}

export default function Timeline({ title, subtitle, entries }: TimelineProps) {
  const timelineRef = useRef<HTMLElement>(null);
  const timelineCentralLineRef = useRef<HTMLDivElement>(null);
  const timelineContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = timelineRef.current;
    const centralLine = timelineCentralLineRef.current;
    const container = timelineContainerRef.current;

    if (!root || !centralLine || !container) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        centralLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          scrollTrigger: {
            trigger: container,
            start: "top 60%",
            end: "bottom 0%",
            scrub: true,
          },
        },
      );
    }, root);

    const refreshTimeout = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      window.clearTimeout(refreshTimeout);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={timelineRef}
      id={`${title}Section`}
      className={styles.trajectorySection}
    >
      <header className={styles.sectionHeader}>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </header>
      <div ref={timelineContainerRef} className={styles.trajectoryContainer}>
        <div
          ref={timelineCentralLineRef}
          className={styles.timelineCentralLine}
        />
        {entries.map((item) => (
          <TimelineItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
