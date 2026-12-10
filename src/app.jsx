import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { ArrowDown, ArrowUpRight, Menu } from "lucide-react";
import "./App.css";

function BuildingModel() {
  return (
    <group position={[0, -1.2, 0]}>
      {/* Main building volume */}
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 2.7, 1.65]} />
        <meshStandardMaterial color="#bbb5a8" roughness={0.72} />
      </mesh>

      {/* Recessed glass facade */}
      <mesh position={[0, 1.35, 0.84]}>
        <boxGeometry args={[1.72, 2.32, 0.035]} />
        <meshStandardMaterial
          color="#263333"
          metalness={0.45}
          roughness={0.22}
        />
      </mesh>

      {/* Floor divisions */}
      {[0.45, 1.15, 1.85, 2.55].map((y) => (
        <mesh key={y} position={[0, y, 0.87]}>
          <boxGeometry args={[1.83, 0.035, 0.04]} />
          <meshStandardMaterial color="#c8a875" metalness={0.55} />
        </mesh>
      ))}

      {/* Vertical facade fins */}
      {[-0.72, -0.25, 0.25, 0.72].map((x) => (
        <mesh key={x} position={[x, 1.35, 0.89]} castShadow>
          <boxGeometry args={[0.035, 2.38, 0.07]} />
          <meshStandardMaterial color="#d0c8b9" roughness={0.5} />
        </mesh>
      ))}

      {/* Upper cantilever */}
      <mesh position={[0, 2.82, -0.12]} castShadow>
        <boxGeometry args={[2.55, 0.18, 1.95]} />
        <meshStandardMaterial color="#d7d0c3" roughness={0.62} />
      </mesh>

      {/* Side wing */}
      <mesh position={[1.55, 0.62, -0.1]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 1.25, 1.45]} />
        <meshStandardMaterial color="#8d8980" roughness={0.78} />
      </mesh>

      {/* Base */}
      <mesh position={[0.35, -0.12, 0]} receiveShadow>
        <boxGeometry args={[4.1, 0.16, 3.3]} />
        <meshStandardMaterial color="#4a4945" roughness={0.9} />
      </mesh>
    </group>
  );
}

function HeroScene() {
  return (
    <Canvas
      camera={{ position: [5, 3.5, 6], fov: 34 }}
      shadows
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <Environment preset="city" />
      <BuildingModel />
      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={10}
        minPolarAngle={0.7}
        maxPolarAngle={1.8}
        autoRotate
        autoRotateSpeed={0.35}
      />
    </Canvas>
  );
}

const projects = [
  { number: "01", name: "Courtyard House", type: "Residential · Concept", tone: "sand" },
  { number: "02", name: "The Form Studio", type: "Commercial · Concept", tone: "stone" },
  { number: "03", name: "Quiet Residence", type: "Residential · Concept", tone: "clay" },
];

function App() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="ARCHBUILD home">
          ARCH<span>BUILD</span>
          <small>BY FAIZ & ASSOCIATES</small>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-cta" href="#contact">
          Start a conversation <ArrowUpRight size={15} />
        </a>
        <button className="mobile-menu" aria-label="Menu">
          <Menu size={22} />
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> ARCHITECTURE · ENGINEERING · EXECUTION</p>
            <h1>Built on<br /><em>clear vision.</em></h1>
            <p className="hero-description">
              Thoughtful architecture, precise engineering, and considered
              execution—shaped around the way you want to live and work.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="#projects">
                Explore our work <ArrowUpRight size={16} />
              </a>
              <a className="text-link" href="#about">Discover ARCHBUILD</a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Interactive 3D conceptual building">
            <div className="visual-label">01 / FORM STUDY</div>
            <HeroScene />
            <div className="visual-caption">A study in light, material & proportion</div>
            <div className="visual-coordinate">26° 12′ N<br />85° 31′ E</div>
          </div>

          <a className="scroll-cue" href="#about">
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </a>
          <span className="hero-index">01 — 04</span>
        </section>

        <section className="intro section-pad" id="about">
          <p className="eyebrow">A PRACTICE BUILT AROUND PEOPLE</p>
          <div className="intro-grid">
            <h2>Good design is<br />felt <em>every day.</em></h2>
            <div className="intro-text">
              <p>
                ARCHBUILD brings architectural thinking and engineering
                discipline together—from the first plan to the final detail.
              </p>
              <p>
                We create considered spaces with clarity, care, and a practical
                understanding of how buildings are planned and made.
              </p>
              <a className="underlined-link" href="#contact">
                Meet the team <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow">WHAT WE DO</p>
              <h2>From first sketch<br />to <em>finished space.</em></h2>
            </div>
            <p className="section-note">
              One connected process. Thoughtful at every stage.
            </p>
          </div>

          <div className="service-list">
            {[
              ["01", "Architecture & planning", "Design direction, building plans, and spatial planning."],
              ["02", "Visualization & interiors", "3D visual studies and interior design development."],
              ["03", "Engineering & execution", "Structural planning, construction, and project coordination."],
            ].map(([num, title, description]) => (
              <a className="service-row" href="#contact" key={num}>
                <span className="service-number">{num}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <ArrowUpRight className="service-arrow" size={19} />
              </a>
            ))}
          </div>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2>Spaces with<br /><em>purpose.</em></h2>
            </div>
            <p className="section-note">
              Concept imagery for the website direction. Replace with verified
              ARCHBUILD projects when available.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-art ${project.tone}`}>
                  <div className="art-building">
                    <span /><span /><span /><span />
                  </div>
                  <span className="project-number">{project.number}</span>
                  <span className="project-open"><ArrowUpRight size={18} /></span>
                </div>
                <div className="project-meta">
                  <div><h3>{project.name}</h3><p>{project.type}</p></div>
                  <span>↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="quote-band">
          <p className="eyebrow">THE ARCHBUILD APPROACH</p>
          <blockquote>
            “Where architectural vision meets<br />
            <em>engineering precision.</em>”
          </blockquote>
          <div className="process-steps">
            {["Consultation", "Planning", "Design", "Engineering", "Execution"].map((step, i) => (
              <div className="process-step" key={step}>
                <span>0{i + 1}</span>{step}
              </div>
            ))}
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div>
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>Let’s make room<br />for <em>what’s next.</em></h2>
          </div>
          <div className="contact-details">
            <p>Tell us a little about your project. We’ll take it from there.</p>
            <a className="button button-gold" href="mailto:archbuild2016@gmail.com">
              Discuss your project <ArrowUpRight size={16} />
            </a>
            <a className="contact-line" href="tel:+919471537238">+91 94715 37238</a>
            <a className="contact-line" href="https://instagram.com/archbuild2016">
              Instagram @archbuild2016
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="wordmark" href="#home">ARCH<span>BUILD</span><small>BY FAIZ & ASSOCIATES</small></a>
        <p>Architecture. Engineering. Execution.</p>
        <span>© {new Date().getFullYear()} ARCHBUILD</span>
      </footer>
    </>
  );
}

export default App;
