"use client";

import {
    FaRegEnvelope,
    FaGithub,
    FaRegCalendarCheck,
    FaInstagram,
    FaLinkedin,
    FaCode,
    FaArrowDown,
} from "react-icons/fa6";
import { useEffect, useLayoutEffect, useRef } from "react";
import { useTheme } from "next-themes";
import styles from "./Hero.module.css";
import { FaMapMarkerAlt } from "react-icons/fa";

const LIGHT_COLOR = "rgb(167, 4, 4)";
const DARK_COLOR = "rgb(179, 7, 7)";

const TRAIL_PARTICLES = 2;
const EXPLOSION_PARTICLES = 20;
const MAX_PARTICLES = 300;

/* ------------------------------------------------------------------ *
 *  FÍSICA — tudo em UNIDADES POR SEGUNDO (independe de FPS)
 *  Os valores abaixo equivalem ao comportamento original a 60 FPS
 *  numa tela de referência (diagonal ~1650px, ex.: 1440x810).
 * ------------------------------------------------------------------ */
const REFERENCE_DIAGONAL = 1650;
const MIN_SCALE = 0.55;
const MAX_SCALE = 1.6;

const GRAVITY = 220;          // px/s²  (0.08 px/frame² * 60²)
const SWAY_AMPLITUDE = 120;    // px/s   (1.5 px/frame * 60)
const AIR_DRAG_PER_FRAME = 0.98;   // aplicado como pow(0.98, dt*60)
const SIZE_DECAY_PER_FRAME = 0.985; // aplicado como pow(0.985, dt*60)
const MIN_SIZE = 5;           // px de referência (multiplicado por scale)
const MAX_DT = 0.05;          // segundos — evita "saltos" ao voltar de outra aba
const POINTER_THROTTLE_MS = 16;
const POINTER_INFLUENCE = 0.1;

type Point = {
    x: number;
    y: number;
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);

class Particle {
    position: Point;
    vel: Point; // px/s
    size: number;
    angle: number;
    spin: number;      // rad/s
    swayPhase: number;
    swaySpeed: number; // rad/s

    constructor({ position, vel, size }: { position: Point; vel: Point; size: number }) {
        this.position = { ...position };
        this.vel = { ...vel };
        this.size = size;

        this.angle = Math.random() * Math.PI * 2;
        this.spin = (Math.random() - 0.5) * 9;   // era 0.15 rad/frame
        this.swayPhase = Math.random() * Math.PI * 2;
        this.swaySpeed = rand(1.2, 4.2);         // era 0.02–0.07 rad/frame
    }

    update(dt: number, scale: number) {
        const frames = dt * 60; // "quantos frames de 60fps cabem neste dt"

        // Atrito no ar e gravidade
        this.vel.x *= Math.pow(AIR_DRAG_PER_FRAME, frames);
        this.vel.y += GRAVITY * scale * dt;

        // Movimento + balanço do vento
        this.position.x +=
            (this.vel.x + Math.sin(this.swayPhase) * SWAY_AMPLITUDE * scale) * dt;
        this.position.y += this.vel.y * dt;

        // Rotação e fase do balanço
        this.angle += this.spin * dt;
        this.swayPhase += this.swaySpeed * dt;

        // Encolhe com o tempo
        this.size *= Math.pow(SIZE_DECAY_PER_FRAME, frames);

        return this.size > MIN_SIZE * scale;
    }

    draw(ctx: CanvasRenderingContext2D, color: string) {
        ctx.save();
        ctx.translate(this.position.x, this.position.y);
        ctx.rotate(this.angle);

        ctx.beginPath();
        ctx.moveTo(0, -this.size);

        // Lado direito (mais gordinho)
        ctx.bezierCurveTo(
            this.size, -this.size * 0.5,
            this.size, this.size,
            0, this.size
        );

        // Lado esquerdo (mais achatado)
        ctx.bezierCurveTo(
            -this.size * 0.5, this.size * 0.5,
            -this.size * 0.5, -this.size * 0.5,
            0, -this.size
        );

        ctx.fillStyle = color;
        ctx.fill();
        ctx.restore();
    }
}

function getPointFromEvent(canvas: HTMLCanvasElement, event: Event): Point {
    const rect = canvas.getBoundingClientRect();
    const touchEvent = event as unknown as TouchEvent;
    const pointerEvent = event as unknown as PointerEvent;

    const source = touchEvent.touches?.[0] ?? pointerEvent;

    return {
        x: source.clientX - rect.left,
        y: source.clientY - rect.top,
    };
}

function getScale() {
    const diagonal = Math.hypot(window.innerWidth, window.innerHeight);
    return Math.min(MAX_SCALE, Math.max(MIN_SCALE, diagonal / REFERENCE_DIAGONAL));
}

export default function Hero() {
    const { resolvedTheme } = useTheme();

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const colorRef = useRef<string>(DARK_COLOR);

    useEffect(() => {
        colorRef.current = resolvedTheme === "dark" ? DARK_COLOR : LIGHT_COLOR;
    }, [resolvedTheme]);

    useLayoutEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const particles: Particle[] = [];
        let lastPointerPos: Point | null = null;
        let lastEventTime = 0;
        let animationId = 0;
        let lastFrameTime = performance.now();

        // Tamanho em pixels CSS + fator de densidade (retina)
        let width = 0;
        let height = 0;
        let dpr = 1;
        let scale = 1;

        const setupCanvas = () => {
            const parent = canvas.parentElement;
            if (!parent) return;

            const rect = parent.getBoundingClientRect();
            width = rect.width;
            height = rect.height;

            dpr = Math.min(window.devicePixelRatio || 1, 2);
            scale = getScale();

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        setupCanvas();

        const handleResize = () => setupCanvas();

        const handlePointerMove = (event: Event) => {
            const now = performance.now();
            if (now - lastEventTime < POINTER_THROTTLE_MS) return;

            const elapsed = Math.max((now - lastEventTime) / 1000, 0.008);
            lastEventTime = now;

            const { x, y } = getPointFromEvent(canvas, event);

            if (lastPointerPos) {
                const dx = x - lastPointerPos.x;
                const dy = y - lastPointerPos.y;

                if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
                    // Velocidade do ponteiro em px/s (independe da taxa de eventos)
                    const maxV = 1500 * scale;
                    const pvx = Math.max(-maxV, Math.min(maxV, (dx / elapsed) * POINTER_INFLUENCE));
                    const pvy = Math.max(-maxV, Math.min(maxV, (dy / elapsed) * POINTER_INFLUENCE));

                    for (let i = 0; i < TRAIL_PARTICLES; i++) {
                        const angle = Math.random() * Math.PI * 2;
                        const speed = (Math.random() * 2 + 1) * 60 * scale;

                        particles.push(
                            new Particle({
                                position: { x, y },
                                vel: {
                                    x: Math.cos(angle) * speed + pvx,
                                    y: Math.sin(angle) * speed + pvy,
                                },
                                size: (Math.random() * 25 + 10) * scale,
                            })
                        );
                    }
                }
            }

            lastPointerPos = { x, y };
        };

        const handlePointerLeave = () => {
            lastPointerPos = null; // evita rajada quando o mouse volta
        };

        const handlePointerDown = (event: Event) => {
            const { x, y } = getPointFromEvent(canvas, event);

            for (let i = 0; i < EXPLOSION_PARTICLES; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = (Math.random() * 4 + 2) * 60 * scale;

                particles.push(
                    new Particle({
                        position: { x, y },
                        vel: {
                            x: Math.cos(angle) * speed,
                            y: Math.sin(angle) * speed,
                        },
                        size: (Math.random() * 25 + 8) * scale,
                    })
                );
            }

            if (navigator.vibrate) navigator.vibrate(10);
        };

        function animate(now: number) {
            // dt em segundos, limitado para não "teleportar" após aba em segundo plano
            const dt = Math.min((now - lastFrameTime) / 1000, MAX_DT);
            lastFrameTime = now;

            ctx!.clearRect(0, 0, width, height);

            const color = colorRef.current;

            ctx!.shadowColor = color;
            ctx!.shadowBlur = 10 * scale * dpr; // shadowBlur ignora a transformação

            for (let i = particles.length - 1; i >= 0; i--) {
                const particle = particles[i];

                if (!particle.update(dt, scale)) {
                    particles.splice(i, 1);
                    continue;
                }

                particle.draw(ctx!, color);
            }

            if (particles.length > MAX_PARTICLES) {
                particles.splice(0, particles.length - MAX_PARTICLES);
            }

            animationId = requestAnimationFrame(animate);
        }

        animationId = requestAnimationFrame(animate);

        canvas.addEventListener("pointermove", handlePointerMove);
        canvas.addEventListener("pointerleave", handlePointerLeave);
        canvas.addEventListener("pointerdown", handlePointerDown);
        window.addEventListener("resize", handleResize);

        return () => {
            cancelAnimationFrame(animationId);
            canvas.removeEventListener("pointermove", handlePointerMove);
            canvas.removeEventListener("pointerleave", handlePointerLeave);
            canvas.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("resize", handleResize);
        };
    }, []);
    

    const isWorkana = process.env.NEXT_PUBLIC_PORTFOLIO_VARIANT === "workana";

    return (
        <section className={styles.homeSection} id="homeSection">
            <div className={styles.heroContent}>
                <div></div>
                <article className={styles.titleWrapper}>
                    <div className={styles.homeTitle}>
                        <h1>port</h1>
                        <h1>folio</h1>
                    </div>
                    <h2>Software Developer</h2>
                </article>
                <div className={styles.heroDecorations}>
                    <ul className={styles.roleList}>
                        <li>[01] FULL-STACK WEB & MOBILE</li>
                        <li>[02] BUSINESS INTELLIGENCE & DATA</li>
                        <li>[03] UI/UX PROTOTYPING</li>
                    </ul>

                    <div className={styles.visualElement}>
                        <div className={styles.barcode}></div>
                        <p>GABRIEL-V2.0.26</p>
                    </div>
                </div>
            </div>

            <footer className={styles.homeFooter}>
                <div className={`${styles.statItem} ${styles.locationItem}`}>
                    <span className={styles.iconBox}>
                        <FaMapMarkerAlt />
                    </span>
                    <span className={styles.itemContent}>
                        <dd className={styles.locationTitle}>
                            Boituva, <span>SP</span>
                        </dd>
                        <dt>Disponível para mudança</dt>
                    </span>
                </div>

                <div className={styles.statItem}>
                    <span className={styles.iconBox}>
                        <FaCode />
                    </span>
                    <span className={styles.itemContent}>
                        <dd>15+</dd>
                        <dt>Tecnologias</dt>
                    </span>
                </div>

                <div className={styles.statItem}>
                    <span className={styles.iconBox}>
                        <FaRegCalendarCheck />
                    </span>
                    <span>
                        <dd>1+</dd>
                        <dt>Anos de Carreira</dt>
                    </span>
                </div>

                {!isWorkana ? (
                    <>
                        <div className={styles.contatoItem}>
                            <a href="mailto:gabriel.santos.tech256@gmail.com">
                                <span className={styles.iconContato}>
                                    <FaRegEnvelope />
                                </span>
                                <h4>Contato</h4>
                            </a>
                        </div>

                        <div className={styles.redesSociais}>
                            <a
                                href="https://github.com/GabrielSantos15"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaGithub />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/gabrielsantos1509/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaLinkedin />
                            </a>
                            <a
                                href="https://www.instagram.com/gabrieldos5689/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaInstagram />
                            </a>
                        </div>
                    </>
                ) : (
                    <>
                        <div className={styles.contatoItem}>
                            <a href="#projetos">
                                <span className={styles.iconContato}>
                                    <FaArrowDown />
                                </span>
                                <h4>Projetos</h4>
                            </a>
                        </div>

                        <div
                            className={styles.redesSociais}
                            style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                        >
                            <span
                                style={{
                                    fontFamily: "var(--font-heading)",
                                    fontSize: "0.8rem",
                                    letterSpacing: "2px",
                                    opacity: 0.8,
                                }}
                            >
                                WORKANA FREELANCER
                            </span>
                        </div>
                    </>
                )}
            </footer>

            <canvas ref={canvasRef} />
        </section>
    );
}