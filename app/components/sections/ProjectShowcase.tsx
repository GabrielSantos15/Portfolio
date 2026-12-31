import { projects } from "../../data/projects";
import styles from "./ProjectShowcase.module.css";
import ProjectsContainer from "../ui/ProjectsContainer";

export default function ProjectShowcase() {
    const keyProjects  = projects.filter((p) => p.destaque)

    return (
        <section id="projetosSection" className={styles.section}>
            <header className={styles.sectionHeader}>
                <h2>Projetos</h2>
                <p>
                    Ideias que viraram código, telas que ganham vida e experiências que
                    funcionam de verdade
                </p>
            </header>

            <ProjectsContainer projects={keyProjects}></ProjectsContainer>
        </section>
    );
};