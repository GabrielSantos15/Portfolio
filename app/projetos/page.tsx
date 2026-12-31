"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Header from "../components/ui/Header";
import ProjectTV from "../components/ui/ProjectTV";
import { projects, Project } from "../data/projects";
import styles from "./Projetos.module.css";
import Image from "next/image";
import Button from "../components/ui/Button";
import DataWave from "../components/ui/DataWave";
import CommandConsole from "../components/ui/CommandConsole";
import { FaGithub } from "react-icons/fa6";

export default function ProjetosPage() {
  const searchParams = useSearchParams();
  const projetoIdParam = searchParams.get("projeto");

  // Define o projeto inicial com base na URL
  const projetoInicial =
    projects.find((p) => p.id.toString() === projetoIdParam) || projects[0];

  const [projectIndex, setProjectIndex] = useState(0);
  const projetoAtivo = projects[projectIndex];
  const [currentScreen, setCurrentScreen] = useState(0);

  const handlePrevProject = () => {
    setProjectIndex((prev) =>
      prev === 0 ? projects.length - 1 : prev - 1
    );
    setCurrentScreen(0);
  };

  const handleNextProject = () => {
    setProjectIndex((prev) =>
      prev === projects.length - 1 ? 0 : prev + 1
    );
    setCurrentScreen(0);
  };

  const handlePrevScreen = () => {
    setCurrentScreen((prev) =>
      prev === 0 ? projetoAtivo.assets.length - 1 : prev - 1
    );
  };

  const handleNextScreen = () => {
    setCurrentScreen((prev) =>
      prev === projetoAtivo.assets.length - 1 ? 0 : prev + 1
    );
  };


  // projectCardBtnncroniza o estado caso o parâmetro de busca mude
  useEffect(() => {
    if (projetoIdParam) {
      const encontradoIndex = projects.findIndex(
        (p) => p.id.toString() === projetoIdParam
      );
      if (encontradoIndex !== -1) setProjectIndex(encontradoIndex);
    }
  }, [projetoIdParam]);


  useEffect(() => {
    setCurrentScreen(0)
  }, [projetoAtivo])

  return (
    <main className={styles.mainContainer}>
      <Header />

      <div className={styles.contentLayout}>
        <div className={styles.tvSection}>
          <aside className={styles.projectInfo}>
            <div className={styles.projectHeaderMeta}>
              <DataWave></DataWave>
              <p>PROJETO_{projetoAtivo.id}</p>
            </div>
            <h2 className={styles.projectTitle}>{projetoAtivo.nome}</h2>
            <p className={styles.projectDescription}>
              {projetoAtivo.descricao}
            </p>
            <ul className={styles.techStackList} aria-label="Tecnologias utilizadas">
              {projetoAtivo.tecnologias.map((tec, index) => (
                <li key={index} className={styles.techBadge}>
                  {tec}
                </li>
              ))}
            </ul>
            <div className={styles.buttonsContainer}>
              {projetoAtivo.linkProjeto && (
                <Button
                  href={projetoAtivo.linkProjeto}
                  text="Ver Projeto"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              )}
              {projetoAtivo.linkRepositorio && (
                <Button
                  href={projetoAtivo.linkRepositorio}
                  text="Ver Código"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              )}
            </div>
          </aside>
          <section aria-label="Visualizador do Projeto">
            <ProjectTV projeto={projetoAtivo} currentScreen={currentScreen} onPrevScreen={handlePrevScreen}
              onNextScreen={handleNextScreen} />
          </section>
          <div className={styles.commandContainer}>
            <CommandConsole
              currentScreen={currentScreen}
              totalScreens={projetoAtivo.assets.length}
              onPrevProject={handlePrevProject}
              onNextProject={handleNextProject}
              onPrevScreen={handlePrevScreen}
              onNextScreen={handleNextScreen}
            />
          </div>
        </div>

      
        <div className={styles.projectsGrid}>
          {projects.map((projeto, index) => {
            const isActive = index === projectIndex;
            return (
              <button
                key={projeto.id}
                onClick={() => setProjectIndex(index)}
                className={`${styles.projectCardBtn} ${isActive ? styles.active : ""}`}
              >
                <figure className={styles.projetoImageWrapper}>
                  <Image
                    src={projeto.assets[0]}
                    alt={`Projeto ${projeto.nome}`}
                    width={600}
                    height={400}
                    className={styles.projetoImage}
                  />
                </figure>

                <div className={styles.textContainerProjeto}>
                  <h4 className={styles.numberProjeto}>0{projeto.id}</h4>
                  <h3>{projeto.nome}</h3>
                </div>
              </button>
            );
          })}

          <button
            key={"viewmore"}
            onClick={() => window.open("https://github.com/GabrielSantos15", "_blank")}
            className={`${styles.projectCardBtn} ${styles.viewMoreCard}`}
          >
          <FaGithub></FaGithub>
            <h4>Ver mais</h4>
          </button>
        </div>

      </div>
    </main>
  );
}