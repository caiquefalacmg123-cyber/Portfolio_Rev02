/* Design: Oficina Editorial — neo-industrial, blueprint navy, marfim e laranja de inspeção. Layout assimétrico, etiquetas técnicas e interações discretas. */
import { ArrowUpRight, Check, ChevronRight, Download, Mail, MapPin, Menu, Phone, Ruler, Wrench, X } from "lucide-react";
import { useState } from "react";

const heroImage = "/manus-storage/caique-blueprint-hero_ed2b2377.png";
const markImage = "/manus-storage/caique-mark_c9ba7cae.png";
const resumeFile = "/manus-storage/curriculo-caique-barbosa_5c9c636e.pdf";

const skills = [
  { code: "CAD / 01", name: "Modelagem 2D e 3D", detail: "SolidWorks · AutoCAD" },
  { code: "CAM / 02", name: "Projeto para fabricação", detail: "SolidWorks CAM · usinagem" },
  { code: "DEV / 03", name: "Desenvolvimento de produto", detail: "Prototipagem · validação" },
  { code: "QLT / 04", name: "Qualidade e melhoria", detail: "DFMEA · PFMEA · MASP" },
];

const experiences = [
  {
    period: "06/2022 — Atual",
    role: "Desenhista Projetista",
    company: "Partium",
    copy: "Projetos mecânicos 2D e 3D, análise de viabilidade, prototipagem, validações e suporte técnico às áreas envolvidas.",
    tags: ["SolidWorks", "FMEA", "Usinagem"],
  },
  {
    period: "01/2021 — 06/2022",
    role: "Desenhista Projetista",
    company: "Unitec · Materiais de Fricção e Sinterização",
    copy: "Projetos mecânicos com foco em precisão dimensional, programação de corte a laser, protótipos, testes e controle técnico.",
    tags: ["Corte a laser", "Protótipos", "Listas mestras"],
  },
  {
    period: "06/2013 — 01/2021",
    role: "Desenhista Projetista",
    company: "Faróis Vinco",
    copy: "Desenvolvimento de componentes e estruturas 2D/3D, acompanhamento de montagem, documentação e suporte a testes conforme normas SAE.",
    tags: ["Estruturas", "Normas SAE", "ECR"],
  },
];

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <div className="section-label"><span>{number}</span><i />{children}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="site-shell">
      <header className="topbar">
        <a href="#top" className="brand" onClick={closeMenu} aria-label="Caíque Barbosa Mano — início">
          <span className="brand-mark"><img src={markImage} alt="" /></span>
          <span>CBM<span className="brand-dot">.</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"}>
          <a href="#perfil" onClick={closeMenu}>Perfil</a>
          <a href="#competencias" onClick={closeMenu}>Competências</a>
          <a href="#trajetoria" onClick={closeMenu}>Trajetória</a>
          <a href="#projetos" onClick={closeMenu}>Projetos</a>
          <a href="#contato" className="nav-cta" onClick={closeMenu}>Contato <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <a className="resume-float" href={resumeFile} download="Curriculo-Caique-Barbosa.pdf" aria-label="Baixar currículo em PDF"><Download size={17} /><span>Baixar currículo</span><small>PDF</small></a>

      <section className="hero" id="top">
        <div className="hero-copy reveal">
          <div className="eyebrow"><span className="pulse" /> Portfólio profissional · 2026</div>
          <h1>Projetar é dar forma<br /><em>ao que ainda não existe.</em></h1>
          <p className="hero-lede">Sou <strong>Caíque Barbosa Mano</strong>, projetista mecânico. Transformo requisitos de engenharia em soluções claras, precisas e prontas para a fabricação — do primeiro requisito ao detalhe que orienta a produção.</p>
          <div className="hero-actions">
            <a href="#trajetoria" className="button button-primary">Conheça minha trajetória <ArrowUpRight size={17} /></a>
            <a href="mailto:que_barbosa@hotmail.com" className="text-link">Falar comigo <ChevronRight size={16} /></a>
          </div>
        </div>
        <div className="hero-visual reveal delay-1">
          <div className="hero-image-wrap"><img src={heroImage} alt="Mesa de trabalho com desenhos técnicos e ferramentas de engenharia" /></div>
          <div className="hero-note note-top"><span>DETALHE</span><strong>001</strong><small>Precisão em cada decisão</small></div>
          <div className="hero-note note-bottom"><Ruler size={16} /><span>DO ESBOÇO À PRODUÇÃO</span></div>
        </div>
        <div className="hero-coordinate">23°11' S&nbsp;&nbsp; · &nbsp;&nbsp;46°53' W</div>
      </section>

      <section className="intro-section" id="perfil">
        <div className="section-aside"><SectionLabel number="01">Perfil</SectionLabel><span className="vertical-rule" /></div>
        <div className="intro-content">
          <p className="kicker">Engenharia mecânica aplicada</p>
          <h2>Entre a ideia e a peça existe um processo — e é nele que eu trabalho.</h2>
          <div className="intro-columns"><p>Com mais de uma década de experiência na indústria, atuo no desenvolvimento de projetos mecânicos, prototipagem, validação e acompanhamento da fabricação. Minha formação combina a visão prática do Técnico em Mecânica com a capacidade analítica da Engenharia Mecânica.</p><p>Gosto de estar perto da produção, compreender o problema por inteiro e construir soluções que funcionem fora da tela. Projeto com método, documento com clareza e colaboro para que cada etapa avance com segurança.</p></div>
          <div className="signature-line"><span>CAÍQUE BARBOSA MANO</span><span>PROJETISTA MECÂNICO</span></div>
        </div>
      </section>

      <section className="skills-section" id="competencias">
        <div className="section-heading"><div><SectionLabel number="02">Competências</SectionLabel><h2>Ferramentas para<br /><em>fazer acontecer.</em></h2></div><p>Do modelo tridimensional ao detalhe que orienta a montagem, cada competência responde a uma etapa real do desenvolvimento.</p></div>
        <div className="skills-grid">{skills.map((skill, index) => <article className="skill-card" key={skill.code}><div className="skill-top"><span>{skill.code}</span><span>0{index + 1}</span></div><div className="skill-icon"><Wrench size={20} strokeWidth={1.5} /></div><h3>{skill.name}</h3><p>{skill.detail}</p><div className="skill-bar"><span style={{ width: `${88 - index * 5}%` }} /></div></article>)}</div>
        <div className="tool-strip"><span>Também presente no processo</span><strong>Datasul / TOTVS</strong><strong>Metrologia</strong><strong>Desenho técnico</strong><strong>Normas SAE</strong><strong>Pacote Office</strong></div>
      </section>

      <section className="projects-section" id="projetos"><div className="projects-intro"><SectionLabel number="03">Projetos e cases</SectionLabel><h2>O detalhe que transforma<br /><em>experiência em entrega.</em></h2><p>Este espaço foi preparado para receber projetos reais, com contexto, escopo e aprendizados de fabricação. Enquanto os cases são organizados, a trajetória profissional mostra como trabalho.</p></div><div className="project-placeholder"><div className="project-placeholder-top"><span>ARQUIVO / CBM</span><span>EM ATUALIZAÇÃO</span></div><div className="project-grid-mark"><span /><span /><span /><span /></div><h3>Cases técnicos em construção</h3><p>Novos projetos poderão ser adicionados aqui com informações autorizadas, desenhos e resultados verificáveis.</p><a href="mailto:que_barbosa@hotmail.com?subject=Projeto%20para%20portfólio" className="text-link">Enviar um projeto <ArrowUpRight size={16} /></a></div></section>

      <section className="method-section">
        <div className="method-stamp">MÉTODO<br /><strong>CBM / 04</strong></div>
        <div className="method-content"><SectionLabel number="04">Método de trabalho</SectionLabel><h2>Clareza antes.<br /><em>Precisão depois.</em></h2><p>Um bom projeto precisa ser compreendido por quem o desenvolve e por quem o fabrica. Por isso, meu processo conecta escuta, modelagem, validação e documentação.</p><div className="method-steps"><div><span>01</span><strong>Entender</strong><small>Requisitos, contexto e viabilidade</small></div><div><span>02</span><strong>Projetar</strong><small>Modelagem, dimensionamento e detalhe</small></div><div><span>03</span><strong>Validar</strong><small>Protótipo, teste e melhoria</small></div><div><span>04</span><strong>Fabricar</strong><small>Documentação pronta para o chão de fábrica</small></div></div></div>
      </section>

      <section className="timeline-section" id="trajetoria">
        <div className="section-heading"><div><SectionLabel number="05">Trajetória</SectionLabel><h2>Experiência que<br /><em>se move.</em></h2></div><p>Uma caminhada construída dentro da indústria, acompanhando produtos desde o desenho até sua validação.</p></div>
        <div className="timeline">{experiences.map((item, index) => <article className="timeline-item" key={item.company}><div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div><div className="timeline-date">{item.period}</div><div className="timeline-body"><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.copy}</p><div className="tag-list">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
      </section>

      <section className="education-section"><div className="education-card"><SectionLabel number="06">Formação</SectionLabel><div className="education-row"><div><span className="edu-year">2025</span><h3>Engenharia Mecânica</h3><p>Universidade Nove de Julho · UNINOVE</p></div><Check size={22} /></div><div className="education-row"><div><span className="edu-year">2017</span><h3>Técnico em Mecânica</h3><p>Liceu Braz Cubas</p></div><Check size={22} /></div></div><div className="language-card"><span className="kicker">Idiomas</span><h3>Inglês</h3><p>Básico · em evolução contínua</p><div className="language-meter"><span /><span /><span /><span /></div></div></section>

      <section className="contact-section" id="contato"><div className="contact-coordinate">07 / CONTATO</div><div className="contact-inner"><div><p className="kicker">Próximo projeto</p><h2>Vamos tirar<br /><em>uma ideia do papel?</em></h2></div><div className="contact-side"><p>Se você procura alguém que entenda o projeto, a fabricação e o detalhe entre os dois, vamos conversar.</p><a href="mailto:que_barbosa@hotmail.com" className="button button-light">Enviar um e-mail <ArrowUpRight size={17} /></a></div></div></section>

      <footer className="footer"><div className="footer-brand"><span className="brand-mark"><img src={markImage} alt="" /></span><strong>Caíque Barbosa Mano</strong></div><div className="footer-links"><a href="mailto:que_barbosa@hotmail.com"><Mail size={14} /> E-mail</a><a href="tel:+5511981724674"><Phone size={14} /> Telefone</a><a href="https://www.linkedin.com/in/caique-barbosa-43b2ab175/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a></div><span className="footer-copy">© 2026 · Louveira, SP</span></footer>
    </main>
  );
}
