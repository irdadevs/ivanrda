import styles from "../styles/page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="page-title">
          <div className={styles.copy}>
            <p className={styles.kicker}>Portfolio profesional</p>
            <h1 id="page-title">Sitio en construcción</h1>
            <p className={styles.description}>
              Estoy preparando una nueva experiencia para presentar mis
              proyectos, mi forma de trabajar y los servicios que puedo aportar.
            </p>
            <div className={styles.status} aria-label="Estado del sitio">
              <span className={styles.statusDot} aria-hidden="true" />
              Disponible próximamente
            </div>
          </div>

          <div className={styles.visual} aria-hidden="true">
            <svg
              className={styles.mark}
              viewBox="0 0 420 420"
              role="img"
              focusable="false">
              <path
                className={styles.ring}
                d="M210 39c94.4 0 171 76.6 171 171s-76.6 171-171 171S39 304.4 39 210 115.6 39 210 39Z"
              />
              <path
                className={styles.arc}
                d="M114 250c23 42 69 69 119 62 56-8 99-52 107-106"
              />
              <path
                className={styles.panel}
                d="M108 147c0-16.6 13.4-30 30-30h145c16.6 0 30 13.4 30 30v103c0 16.6-13.4 30-30 30H138c-16.6 0-30-13.4-30-30V147Z"
              />
              <path
                className={styles.line}
                d="M147 166h95M147 202h126M147 238h68"
              />
              <path
                className={styles.spark}
                d="M292 92v47M268 116h48M108 292v32M92 308h32"
              />
            </svg>
          </div>
        </section>
      </main>
    </div>
  );
}
