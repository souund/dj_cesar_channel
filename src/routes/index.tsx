import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import cesar1 from "@/assets/cesar1.jpg";
import cesar2 from "@/assets/cesar2.jpg";
import cesar3 from "@/assets/cesar3.jpg";

export const Route = createFileRoute("/")({
  component: EPK,
});

/* ─────────── data ─────────── */
const FORMATOS = [
  {
    n: "01",
    name: "DJ SET",
    desc: "La ejecución central del set con control estético de cabina y criterio musical completo. Para venues con infraestructura técnica propia.",
    specs: ["Cesar Channel en controles", "Cabina visual frontal", "Sesión adaptable al formato"],
  },
  {
    n: "02",
    name: "DJ SET + AUDIO",
    desc: "Solución completa para espacios que requieren refuerzo sonoro profesional además del set.",
    specs: ["Performance + cabina", "Sistema de audio profesional", "Configuración según venue y aforo"],
  },
  {
    n: "03",
    name: "DJ SET + AUDIO + ILUMINACIÓN",
    desc: "Propuesta escénica inmersiva donde sonido e iluminación transforman la percepción del espacio y sostienen la atmósfera durante toda la noche.",
    specs: ["Audio profesional", "Iluminación para pista y ambiente", "Montaje coordinado con la identidad del evento"],
  },
  {
    n: "04",
    name: "PRODUCCIÓN INTEGRAL + HOST",
    desc: "Dirección de ambiente, producción técnica, presencia de host y acompañamiento del protocolo clave para eventos que necesitan conducción y ritmo.",
    specs: ["Audio + iluminación + cabina", "Host y apoyo de protocolo", "Coordinación general del bloque musical"],
  },
];

const ARCHIVO = [
  { m: "Ene", y: "2026", name: "Boda · Hacienda Santa Fe", sub: "Producción integral · 6h · CDMX", tags: ["Bodas", "300 pax", "Audio + Luz"] },
  { m: "Dic", y: "2025", name: "Fin de Año Corporativo", sub: "Centro de Convenciones Banamex", tags: ["Corporativo", "Host"] },
  { m: "Nov", y: "2025", name: "Bottega Veneta · MX", sub: "Palacio de Hierro Polanco", tags: ["Marca", "Exclusivo"] },
  { m: "Oct", y: "2025", name: "Rooftop · Torre Reforma", sub: "Terraza privada · 5h", tags: ["Privado", "Terraza"] },
  { m: "Sep", y: "2025", name: "Sesión Residencia · Toronto", sub: "Drake One Fifty · 4h", tags: ["Internacional", "Club"] },
];

const GALLERY = [
  { src: cesar1, alt: "Performance en vivo", cap: "Performance · CDMX", cls: "tall" as const, n: "01 / 05" },
  { src: cesar2, alt: "Cabina / controles", cap: "Cabina · Pioneer DDJ", cls: "wide" as const, n: "02 / 05" },
  { src: cesar3, alt: "Retrato editorial", cap: "Retrato oficial · 2026", cls: "" as const, n: "03 / 05" },
  { src: cesar1, alt: "Atmósfera", cap: "Atmósfera · Roma Norte", cls: "tall" as const, n: "04 / 05" },
  { src: cesar2, alt: "Detalle técnico", cap: "Detalle técnico", cls: "wide" as const, n: "05 / 05" },
];

/* ─────────── tiny hooks / parts ─────────── */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("on"), io.unobserve(e.target))),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useStuckNav() {
  useEffect(() => {
    const onScroll = () => {
      const nav = document.getElementById("nav");
      if (nav) nav.classList.toggle("stuck", window.scrollY > 70);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

function EQStrip() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const w = ref.current;
    if (!w) return;
    w.innerHTML = "";
    const n = Math.min(110, Math.floor(window.innerWidth / 11));
    for (let i = 0; i < n; i++) {
      const b = document.createElement("div");
      b.className = "eq-bar";
      b.style.setProperty("--dur", (0.45 + Math.random() * 1.2) + "s");
      b.style.setProperty("--del", Math.random() * 1.6 + "s");
      b.style.setProperty("--f", (0.04 + Math.random() * 0.1).toFixed(2));
      b.style.setProperty("--t", (0.3 + Math.random() * 0.7).toFixed(2));
      if (i % 3 === 0) b.style.setProperty("--c", "rgba(200,168,75,.3)");
      else if (i % 5 === 0) b.style.setProperty("--c", "rgba(240,236,227,.06)");
      w.appendChild(b);
    }
  }, []);
  return <section className="eq-section" aria-hidden><div className="eq-wrap" ref={ref} /></section>;
}

/* Real tactile Pioneer-style PLAY button */
function PioneerPlay() {
  const [pressed, setPressed] = useState(false);
  const [bpm, setBpm] = useState(128.0);
  useEffect(() => {
    if (!pressed) return;
    const id = setInterval(() => setBpm((b) => +(b + (Math.random() - 0.5) * 0.4).toFixed(1)), 700);
    return () => clearInterval(id);
  }, [pressed]);
  return (
    <div className="play-block">
      <button
        className={`play-btn ${pressed ? "pressed" : ""}`}
        onClick={() => setPressed((p) => !p)}
        aria-label={pressed ? "Pausar demo" : "Reproducir demo"}
      >
        <span className="play-led" />
        <span className="play-icon">
          {pressed ? (
            <svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
          ) : (
            <svg viewBox="0 0 24 24"><polygon points="7,5 19,12 7,19" /></svg>
          )}
        </span>
      </button>
      <div className="play-info">
        <div className="play-info-track">
          DEMO · CESAR CHANNEL
          <span className="bpm">{bpm.toFixed(1)} BPM</span>
        </div>
        <div className="play-info-sub">{pressed ? "Transmisión activa" : "Presiona para iniciar"}</div>
        <div className="play-wave">
          {Array.from({ length: 32 }).map((_, i) => (
            <span
              key={i}
              className="play-wave-bar"
              style={{
                height: `${pressed ? 20 + Math.random() * 80 : 14 + (i % 5) * 4}%`,
                animationDelay: `${(i * 30) % 400}ms`,
                animationDuration: `${200 + (i * 17) % 250}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* Gallery item with 3D tilt on mouse */
function GalleryItem({ item, idx }: { item: typeof GALLERY[number]; idx: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translateZ(0)`;
    const img = el.querySelector("img") as HTMLImageElement | null;
    if (img) img.style.transform = `scale(1.08) translate(${-x * 14}px, ${-y * 14}px)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    const img = el.querySelector("img") as HTMLImageElement | null;
    if (img) img.style.transform = "";
  };
  return (
    <div ref={ref} className={`gallery-item ${item.cls}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      <img src={item.src} alt={item.alt} loading="lazy" width={item.cls === "wide" ? 600 : item.cls === "tall" ? 380 : 480} height={item.cls === "wide" ? 380 : item.cls === "tall" ? 600 : 520} />
      <div className="gallery-cap">
        <span className="gallery-cap-l">PLATE · <b>{item.cap}</b></span>
        <span className="gallery-cap-n">{item.n}</span>
      </div>
      {idx === 0 && <div style={{ position: "absolute", top: 14, left: 14, zIndex: 3, fontFamily: "var(--mono)", fontSize: 9, letterSpacing: ".3em", color: "var(--gold)", textTransform: "uppercase" }}>· Cover ·</div>}
    </div>
  );
}

function ConsoleSignal() {
  return (
    <div className="console-signal" aria-hidden>
      {Array.from({ length: 24 }).map((_, i) => (
        <span
          key={i}
          className="console-signal-bar"
          style={{
            // @ts-expect-error CSS custom prop
            "--sd": `${0.45 + Math.random() * 0.6}s`,
            "--sdel": `${(i * 0.04).toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ─────────── PAGE ─────────── */
function EPK() {
  useReveal();
  useStuckNav();

  return (
    <main>
      {/* doc corners — press kit feel */}
      <div className="doc-corner tl">EPK · 2026</div>
      <div className="doc-corner tr">Ref · CC/MX-2026</div>
      <div className="doc-corner bl">Pg · 01 / 01</div>
      <div className="doc-corner br">Press Kit · v.2.6</div>

      {/* NAV */}
      <nav id="nav" className="nav">
        <a href="#hero" className="nav-logo">Cesar Channel</a>
        <div className="nav-right">
          <a href="#ficha" className="nav-link">Ficha</a>
          <a href="#formatos" className="nav-link">Formatos</a>
          <a href="#archivo" className="nav-link">Archivo</a>
          <a href="#booking" className="nav-link">Booking</a>
          <a href="https://instagram.com/cesarchannel" target="_blank" rel="noreferrer" className="nav-link" style={{ color: "var(--gold)" }}>IG</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="hero">
        <img src={cesar1} alt="DJ Cesar Channel en cabina" className="hero-bg" width={1600} height={1920} fetchPriority="high" />
        <div className="beams">
          <div className="beam" style={{ left: "20%", height: "75vh", ["--bd" as never]: "7s", ["--bdel" as never]: "0s", ["--ra" as never]: "-25deg", ["--rb" as never]: "-12deg" } as never} />
          <div className="beam" style={{ left: "35%", height: "90vh", ["--bd" as never]: "9s", ["--bdel" as never]: ".8s", ["--ra" as never]: "-8deg", ["--rb" as never]: "5deg" } as never} />
          <div className="beam" style={{ left: "50%", height: "80vh", ["--bd" as never]: "6s", ["--bdel" as never]: "1.6s", ["--ra" as never]: "3deg", ["--rb" as never]: "18deg" } as never} />
          <div className="beam" style={{ left: "65%", height: "88vh", ["--bd" as never]: "11s", ["--bdel" as never]: ".4s", ["--ra" as never]: "12deg", ["--rb" as never]: "28deg" } as never} />
          <div className="beam" style={{ left: "80%", height: "72vh", ["--bd" as never]: "8s", ["--bdel" as never]: "2.2s", ["--ra" as never]: "20deg", ["--rb" as never]: "35deg" } as never} />
        </div>
        <div className="floor-glow" />
        <div className="hero-grad" />
        <div className="hero-vig" />

        <div className="hero-content">
          <div className="hero-meta">
            <span className="dot" aria-hidden />
            <span>Electronic Press Kit</span>
            <span>MX · CA · ES · US</span>
            <span>2026</span>
          </div>
          <h1 className="hero-h1">DJ CESAR</h1>
          <span className="hero-channel">Channel</span>
          <div className="hero-rule" />
          <p className="hero-copy">Curaduría musical para celebraciones, eventos privados y experiencias de marca. Lectura de sala, criterio sin compromiso, ejecución en tiempo real.</p>
        </div>

        <aside className="hero-data" aria-label="Datos de prensa">
          <div className="hero-data-row">
            <span className="hero-data-k">Base</span>
            <span className="hero-data-v">CDMX <em>· itinerante</em></span>
          </div>
          <div className="hero-data-row">
            <span className="hero-data-k">Activos desde</span>
            <span className="hero-data-v">2018</span>
          </div>
          <div className="hero-data-row">
            <span className="hero-data-k">Eventos</span>
            <span className="hero-data-v">+200</span>
          </div>
          <div className="hero-data-row">
            <span className="hero-data-k">Booking</span>
            <span className="hero-data-v"><em>booking@cesarchannel.com</em></span>
          </div>
        </aside>

        <div className="scroll-ind">
          <span>Pg 02 — Ficha</span>
          <div className="scroll-track" />
        </div>
      </section>

      {/* MARQUEE */}
      <section className="mq" aria-hidden>
        <div className="mq-row fwd">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} style={{ display: "contents" }}>
              {["Celebraciones", "Bodas", "Eventos de Marca", "Corporativos", "Terrazas", "Venues"].flatMap((t, i) => [
                <span className="mq-item" key={`${k}-${i}-t`}>{t}</span>,
                <span className="mq-item sep" key={`${k}-${i}-s`}>◆</span>,
              ])}
            </span>
          ))}
        </div>
        <div style={{ height: 18 }} />
        <div className="mq-row rev">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} style={{ display: "contents" }}>
              {["CDMX", "Polanco", "Roma", "Condesa", "Toronto", "Barcelona", "Miami"].flatMap((t, i) => [
                <span className="mq-item" key={`${k}-${i}-t`}>{t}</span>,
                <span className="mq-item sep" key={`${k}-${i}-s`}>◆</span>,
              ])}
            </span>
          ))}
        </div>
      </section>

      {/* FICHA */}
      <section id="ficha" className="ficha">
        <div className="ficha-wm" aria-hidden>CHANNEL</div>
        <div className="ficha-wrap">
          {/* Portrait */}
          <aside className="ficha-portrait reveal">
            <div className="ficha-portrait-frame">
              <img src={cesar3} alt="Retrato editorial de Cesar Channel" loading="lazy" width={1080} height={1600} />
              <div className="ficha-portrait-cap">
                <span>F · 1/250 · ISO 400</span>
                <em>Cesar / 2026</em>
              </div>
            </div>
            <dl className="ficha-portrait-meta">
              <div><dt>Alias</dt><dd>Cesar Channel</dd></div>
              <div><dt>Rol</dt><dd>DJ · Director</dd></div>
              <div><dt>Lengua</dt><dd>ES · EN</dd></div>
              <div><dt>Tarifa</dt><dd>A consulta</dd></div>
            </dl>
          </aside>

          {/* Body */}
          <div className="ficha-body reveal reveal-d1">
            <span className="section-label">Ficha del Artista</span>
            <h2 className="ficha-cities">
              CDMX · TORONTO<br />BARCELONA · MIAMI
              <span className="sub">Itinerante · 04 ciudades activas</span>
            </h2>

            <div className="ficha-bio">
              <p>
                <strong>Cesar Channel</strong> es DJ y director musical para eventos donde el sonido <em>no es un detalle, es la arquitectura emocional</em> de la noche. Su trabajo se sostiene en tres principios: lectura de sala, arco musical y criterio sin compromiso.
              </p>
              <p>
                En cabina no hay playlists. Hay decisiones en tiempo real. Cada corte es una lectura del público; cada mezcla, una respuesta. El género no manda — manda el contexto, el momento, la intuición.
              </p>
              <p>
                Ha curado <strong>más de 200 eventos</strong> entre bodas, corporativos, lanzamientos de marca y residencias privadas en CDMX, Toronto, Barcelona y Miami — siempre con la misma obsesión: que el lugar cambie y el oído no.
              </p>
            </div>

            <PioneerPlay />
          </div>
        </div>
      </section>

      {/* EQ */}
      <EQStrip />

      {/* FORMATOS */}
      <section id="formatos" className="services">
        <div className="services-head reveal">
          <div>
            <span className="s-label">Formatos de Servicio</span>
            <h2 className="services-title">Configuraciones<br />de Performance</h2>
            <p className="services-sub">Adaptadas a la identidad de cada evento.</p>
          </div>
          <div className="services-spec">
            04 formatos<br />
            <b>1–8h sesión</b><br />
            CDMX · MX · INT
          </div>
        </div>

        <div className="service-list">
          {FORMATOS.map((f, i) => (
            <div className={`service-row reveal reveal-d${(i % 4) + 1}`} key={f.n}>
              <div className="service-num">{f.n}</div>
              <div>
                <div className="service-name">{f.name}</div>
                <div className="service-desc-wrap">
                  <div className="service-desc">{f.desc}</div>
                  <ul className="service-specs">
                    {f.specs.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              </div>
              <div className="service-arr">→</div>
            </div>
          ))}
        </div>
      </section>

      {/* ARCHIVO CINEMÁTICO */}
      <section id="archivo" className="archivo">
        <div className="archivo-head reveal">
          <div>
            <span className="section-label">El Archivo</span>
            <h2 className="archivo-title">LO QUE<br /><span className="g">SUCEDIÓ.</span></h2>
          </div>
          <div className="archivo-stamp">
            Reg · 2025/26<br />
            <b>5 selecciones</b><br />
            CDMX · TOR · BCN
          </div>
        </div>

        <div className="archivo-reel">
          {ARCHIVO.map((r, i) => (
            <div className={`reel-item reveal reveal-d${(i % 4) + 1}`} key={`${r.m}-${r.y}-${i}`}>
              <div className="reel-date">
                <span className="reel-date-m">{r.m}</span>
                <span className="reel-date-y">{r.y}</span>
              </div>
              <div className="reel-name">
                <h3>{r.name}</h3>
                <p>{r.sub}</p>
              </div>
              <div className="reel-tags">
                {r.tags.map((t) => <span className="reel-tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY EPIC */}
      <section className="gallery">
        <div className="gallery-head reveal">
          <div>
            <span className="section-label">Archivo Visual</span>
            <h2 className="gallery-title">Performance<br />&amp; Ambiente</h2>
          </div>
          <span className="gallery-hint">← Arrastra · pasa el cursor →</span>
        </div>
        <div className="gallery-track">
          {GALLERY.map((g, i) => <GalleryItem key={i} item={g} idx={i} />)}
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="booking">
        <div className="booking-wm" aria-hidden>BOOKING</div>
        <div className="booking-amb" aria-hidden />
        <div className="booking-wrap">
          <div className="booking-left reveal">
            <span className="section-label">Booking &amp; Management</span>
            <h2 className="booking-h">
              TIENES<br />UNA FECHA
              <em>en mente?</em>
            </h2>
            <p className="booking-copy">
              Cuéntame el tipo de evento, la atmósfera que quieres construir y el formato que tienes en mente. La conversación empieza ahí.
            </p>
          </div>

          <aside className="console reveal reveal-d2">
            <div className="console-line"><span>Status</span><span className="ok">Open</span></div>
            <div className="console-line"><span>Agenda</span><b>2026 · Q1–Q4</b></div>
            <div className="console-line"><span>Respuesta</span><b>&lt; 24h</b></div>
            <div className="console-line"><span>Cobertura</span><b>MX · CA · ES · US</b></div>

            <ConsoleSignal />

            <div className="console-cta">
              <a href="https://wa.me/5215624685267" target="_blank" rel="noreferrer" className="btn-wa">
                <span>WhatsApp directo</span>
                <span className="btn-arr">→</span>
              </a>
              <a href="mailto:booking@cesarchannel.com" className="btn-ghost">
                <span>Email · Booking</span>
                <span className="btn-arr">→</span>
              </a>
            </div>

            <div className="console-foot">
              Directo <a href="tel:+5215624685267">+52 1 56 24 68 52 67</a><br />
              <a href="https://instagram.com/cesarchannel" target="_blank" rel="noreferrer">@cesarchannel</a> · <a href="mailto:booking@cesarchannel.com">booking@cesarchannel.com</a>
            </div>
          </aside>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="foot">
        <div>© 2026 DJ Cesar Channel · Press Kit</div>
        <div className="foot-social">
          <a href="https://instagram.com/cesarchannel" target="_blank" rel="noreferrer">IG</a>
          <a href="https://wa.me/5215624685267" target="_blank" rel="noreferrer">WA</a>
          <a href="mailto:booking@cesarchannel.com">Email</a>
        </div>
        <div>by EMC</div>
      </footer>
    </main>
  );
}
