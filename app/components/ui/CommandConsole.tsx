import { FaAngleDoubleLeft, FaAngleLeft, FaAngleRight, FaAngleDoubleRight } from "react-icons/fa";
import styles from "./CommandConsole.module.css";

interface CommandConsoleProps {
  currentScreen: number;
  totalScreens: number;
  onPrevProject: () => void;
  onNextProject: () => void;
  onPrevScreen: () => void;
  onNextScreen: () => void;
}

export default function CommandConsole({
  currentScreen,
  totalScreens,
  onPrevProject,
  onNextProject,
  onPrevScreen,
  onNextScreen,
}: CommandConsoleProps) {

  return (
    <div className={styles.commandConsole}>
      {/* Salto de Projeto Anterior (<< PROJ) */}
      <button onClick={onPrevProject} className={styles.cmdBtn} aria-label="Projeto Anterior">
        <FaAngleDoubleLeft /> <span className={styles.cmdLabel}>PROJ</span>
      </button>

      {/* Slide / Tela Anterior (<) */}
      <button onClick={onPrevScreen} className={styles.cmdBtn} aria-label="Slide Anterior">
        <FaAngleLeft />
      </button>

      {/* Visor de Status da Consola */}
      <div className={styles.consoleStatus}>
        <span className={styles.screenIndicator}>{currentScreen + 1}</span>
        <span className={styles.separator}>|</span>
        <span className={styles.projectNumber}>{totalScreens}</span>
      </div>

      {/* Slide / Tela Seguinte (>) */}
      <button onClick={onNextScreen} className={styles.cmdBtn} aria-label="Slide Seguinte">
        <FaAngleRight />
      </button>

      {/* Salto de Projeto Seguinte (PROJ >>) */}
      <button onClick={onNextProject} className={styles.cmdBtn} aria-label="Projeto Seguinte">
        <span className={styles.cmdLabel}>PROJ</span> <FaAngleDoubleRight />
      </button>
    </div>
  );
}