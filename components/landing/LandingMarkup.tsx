export function LandingMarkup() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="scatterText" x="-20%" y="-30%" width="140%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="5" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G">
              <animate attributeName="scale" values="120;0;0;120" keyTimes="0;0.25;0.85;1" dur="10s"
                       repeatCount="indefinite" calcMode="spline"
                       keySplines="0.25 0.1 0.25 1;0.5 0 0.5 1;0.5 0 0.5 1"/>
            </feDisplacementMap>
          </filter>
        </defs>
      </svg>

      <header className="site-header wrap">
        <a href="#inicio" aria-label="Ir al inicio">
          <img src="/logo.png" width={180} height={64} alt="Latam Sistem S.A.S." />
        </a>
        <nav className="nav" aria-label="Principal">
          <a className="nav-link" href="#inicio">Inicio</a>
          <a className="nav-link" href="#innovacion">Innovación</a>
          <a className="nav-link" href="#soluciones">Soluciones</a>
          <a className="nav-link" href="#resultados">Resultados</a>
          <a className="btn btn-dark" href="#contacto">Contáctanos</a>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="hero-bg" data-parallax-bg aria-hidden="true"></div>
          <div className="hero-bg-overlay" aria-hidden="true"></div>
          <div className="wrap hero-inner">
          <div className="hero-copy" data-parallax-copy>
            <div className="eyebrow"><i></i>INNOVACIÓN · SOLUCIONES · RESULTADOS</div>
            <div className="hero-heading">
              <div className="scatter"><h1>Innovación que se convierte en resultados.</h1></div>
              <div className="iridescent-bar title-iridescent-bar" aria-hidden="true"></div>
            </div>
            <p className="hero-lead">Soluciones tecnológicas a la medida de tu empresa, pensadas para crecer contigo en toda Latinoamérica.</p>
            <div className="hero-actions">
              <a className="btn btn-cyan" href="#contacto">Solicita una propuesta</a>
              <a className="btn btn-outline" href="#pilares">Conoce más</a>
            </div>
          </div>
          </div>
        </section>

        <section id="pilares" className="pillars">
          <div id="innovacion" className="wrap pillars-intro">
            <div className="pillars-intro-copy">
              <div className="kicker">LO QUE NOS MUEVE</div>
              <h2 className="section-title">Tres compromisos en cada proyecto</h2>
              <div className="iridescent-bar pillars-intro-bar" aria-hidden="true"></div>
            </div>
            <p className="section-lead">Acompañamos a organizaciones en Latinoamérica con un modelo claro: entender el negocio, construir la solución correcta y medir el impacto. Así convertimos la tecnología en ventaja competitiva real.</p>
          </div>

          <div className="wrap cards">
            <article className="card">
              <div className="card-head">
                <p className="card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="4"/></svg>
                </p>
                <div className="num">01</div>
              </div>
              <h3>Innovación</h3>
              <p>Identificamos oportunidades con metodologías ágiles, arquitecturas modernas y foco en lo que aporta valor desde el primer sprint.</p>
              <ul className="card-list">
                <li>Diagnóstico digital y hoja de ruta</li>
                <li>Automatización de procesos clave</li>
                <li>Cloud, datos e integraciones</li>
              </ul>
            </article>
            <article className="card">
              <div className="card-head">
                <p className="card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M4 7h16v10H4z"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M9 12h6"/></svg>
                </p>
                <div className="num">02</div>
              </div>
              <h3>Soluciones</h3>
              <p>Diseñamos e implementamos software a la medida, con equipos que hablan tu idioma de negocio y documentación lista para escalar.</p>
              <ul className="card-list">
                <li>Desarrollo de aplicaciones y portales</li>
                <li>Integración ERP, CRM y APIs</li>
                <li>Consultoría TI y soporte evolutivo</li>
              </ul>
            </article>
            <article className="card">
              <div className="card-head">
                <p className="card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M4 19h16"/><path d="M7 15l3-3 3 2 5-6"/><circle cx="7" cy="15" r="1" fill="currentColor" stroke="none"/><circle cx="10" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="13" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="18" cy="8" r="1" fill="currentColor" stroke="none"/></svg>
                </p>
                <div className="num">03</div>
              </div>
              <h3>Resultados</h3>
              <p>Definimos indicadores desde el inicio y hacemos seguimiento para que cada entrega se note en eficiencia, tiempo y experiencia.</p>
              <ul className="card-list">
                <li>KPIs y tableros de control</li>
                <li>Reducción de tiempos operativos</li>
                <li>Mejor experiencia para usuarios y clientes</li>
              </ul>
            </article>
          </div>

          <div className="wrap">
            <div id="soluciones" className="pillars-services-head">
              <p className="kicker">PORTAFOLIO</p>
              <h3 className="pillars-services-title">Líneas de servicio</h3>
              <p className="section-lead">Soluciones que combinamos según tu etapa: desde el primer sistema hasta la operación en la nube con datos y seguridad.</p>
            </div>
            <div className="service-grid">
              <a className="service-card" href="#contacto">
                <div className="service-card-top">
                  <span className="service-card-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M8 9l-3 3 3 3"/><path d="M16 9l3 3-3 3"/><path d="M13 6l-2 12"/></svg>
                  </span>
                  <span className="service-card-arrow" aria-hidden="true">→</span>
                </div>
                <h4>Software a la medida</h4>
                <p>Portales, apps internas y plataformas pensadas para tus procesos reales.</p>
                <span className="service-card-line" aria-hidden="true"></span>
              </a>
              <a className="service-card" href="#contacto">
                <div className="service-card-top">
                  <span className="service-card-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M4 19h16"/><path d="M7 16V8"/><path d="M12 16V5"/><path d="M17 16v-6"/></svg>
                  </span>
                  <span className="service-card-arrow" aria-hidden="true">→</span>
                </div>
                <h4>Business intelligence</h4>
                <p>Tableros y reportes para decidir con datos actualizados y confiables.</p>
                <span className="service-card-line" aria-hidden="true"></span>
              </a>
              <a className="service-card" href="#contacto">
                <div className="service-card-top">
                  <span className="service-card-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M7 18h10"/><path d="M8 18V9l4-4 4 4v9"/><path d="M12 5V3"/></svg>
                  </span>
                  <span className="service-card-arrow" aria-hidden="true">→</span>
                </div>
                <h4>Migración a la nube</h4>
                <p>Traslado ordenado de cargas, correo y aplicaciones con mínima interrupción.</p>
                <span className="service-card-line" aria-hidden="true"></span>
              </a>
              <a className="service-card" href="#contacto">
                <div className="service-card-top">
                  <span className="service-card-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M12 3l7 4v6c0 4-3 7-7 8-4-1-7-4-7-8V7z"/><path d="M9 12l2 2 4-4"/></svg>
                  </span>
                  <span className="service-card-arrow" aria-hidden="true">→</span>
                </div>
                <h4>Ciberseguridad y backups</h4>
                <p>Copias, permisos y buenas prácticas para proteger tu información crítica.</p>
                <span className="service-card-line" aria-hidden="true"></span>
              </a>
              <a className="service-card" href="#contacto">
                <div className="service-card-top">
                  <span className="service-card-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5"/></svg>
                  </span>
                  <span className="service-card-arrow" aria-hidden="true">→</span>
                </div>
                <h4>Capacitación de equipos</h4>
                <p>Talleres y acompañamiento para que tu gente use bien las nuevas herramientas.</p>
                <span className="service-card-line" aria-hidden="true"></span>
              </a>
              <a className="service-card" href="#contacto">
                <div className="service-card-top">
                  <span className="service-card-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M4 7h16v10H4z"/><path d="M9 12h6"/><path d="M12 9v6"/></svg>
                  </span>
                  <span className="service-card-arrow" aria-hidden="true">→</span>
                </div>
                <h4>Outsourcing tecnológico</h4>
                <p>Talento y soporte recurrente para escalar sin ampliar plantilla de inmediato.</p>
                <span className="service-card-line" aria-hidden="true"></span>
              </a>
            </div>
          </div>

          <div className="wrap">
            <div id="resultados" className="pillars-stats-head">
              <p className="kicker">EN CIFRAS</p>
              <h3 className="pillars-stats-title">Confianza que se construye proyecto a proyecto</h3>
            </div>
            <div className="pillars-stats" aria-label="Indicadores de experiencia">
              <article className="stat-card">
                <div className="iridescent-bar" aria-hidden="true"></div>
                <span className="stat-value">15+</span>
                <span className="stat-label">Años de experiencia combinada del equipo</span>
              </article>
              <article className="stat-card">
                <div className="iridescent-bar" aria-hidden="true"></div>
                <span className="stat-value">100%</span>
                <span className="stat-label">Proyectos con alcance y plazos acordados</span>
              </article>
              <article className="stat-card">
                <div className="iridescent-bar" aria-hidden="true"></div>
                <span className="stat-value">360°</span>
                <span className="stat-label">Diseño, desarrollo y soporte en un solo flujo</span>
              </article>
              <article className="stat-card">
                <div className="iridescent-bar" aria-hidden="true"></div>
                <span className="stat-value">LatAm</span>
                <span className="stat-label">Cobertura regional con enfoque local</span>
              </article>
            </div>
          </div>

          <div className="wrap pillars-cta">
            <div>
              <h3>¿Listo para el siguiente paso?</h3>
              <p>Cuéntanos tu reto y te proponemos un plan con alcance, tiempos y una ruta clara para empezar.</p>
            </div>
            <a className="btn btn-dark" href="#contacto">Agenda una conversación</a>
          </div>
        </section>

        <section id="contacto" className="contact">
          <div className="contact-bg" data-contact-parallax-bg aria-hidden="true"></div>
          <div className="contact-bg-overlay" aria-hidden="true"></div>
          <div className="wrap contact-inner">
            <div className="contact-copy" data-contact-parallax-copy>
              <h2 className="section-title" style={{ marginTop: 0 }}>Hablemos de tu próximo proyecto</h2>
              <p>Escríbenos o llámanos y te respondemos con una propuesta clara, plazos y alcance.</p>
            </div>
            <div className="contact-info">
              <a className="contact-phone" href="tel:+573001234567">+57 300 123 4567</a>
              <a className="btn btn-cyan" style={{ alignSelf: "flex-start" }} href="tel:+573001234567">Solicita una propuesta</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="iridescent-bar footer-iridescent-bar" aria-hidden="true"></div>
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <a href="#inicio" className="footer-logo-link" aria-label="Ir al inicio">
              <img className="footer-logo" src="/logo.png" width={180} height={64} alt="Latam Sistem S.A.S." />
            </a>
            <p className="footer-desc">Tecnología y consultoría para empresas que buscan crecer en Latinoamérica con soluciones seguras, escalables y a la medida.</p>
            <span className="footer-tagline">INNOVACIÓN · SOLUCIONES · RESULTADOS</span>
          </div>
        <nav className="footer-nav" aria-label="Pie de página">
            <p className="footer-heading">Navegación</p>
            <ul className="footer-links">
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#innovacion">Innovación</a></li>
              <li><a href="#soluciones">Soluciones</a></li>
              <li><a href="#resultados">Resultados</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </nav>
          <div className="footer-contact">
            <p className="footer-heading">Contacto</p>
            <div className="footer-contact-list">
              <div>
                <span className="footer-contact-label">Teléfono</span>
                <a className="footer-contact-value" href="tel:+573001234567">+57 300 123 4567</a>
              </div>
              <div>
                <span className="footer-contact-label">WhatsApp</span>
                <a className="footer-contact-value" href="https://wa.me/573001234567" target="_blank" rel="noopener noreferrer">Escríbenos ahora</a>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap footer-rule" aria-hidden="true"></div>
        <div className="wrap footer-bottom">
          <span className="brand">© 2026 LATAM SISTEM S.A.S.<span className="footer-heart" aria-hidden="true">♥</span></span>
          <span>Todos los derechos reservados · Colombia</span>
        </div>
      </footer>

      <a
        className="wa-float"
        href="https://wa.me/573001234567?text=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </>
  );
}
