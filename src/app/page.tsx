"use client";

import { useEffect, useRef } from "react";
import styles from "./page.module.css";
import Projects from "../components/Projects";

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.visible);
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll(`.${styles.fadeUp}`);
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <main className={styles.main}>
      {/* Background Orbs */}
      <div className={`bg-orb ${styles.orb1}`} style={{ top: '-10%', left: '-5%', width: '40vw', height: '40vw', background: 'rgba(138, 43, 226, 0.4)' }}></div>
      <div className={`bg-orb ${styles.orb2}`} style={{ top: '40%', right: '-10%', width: '50vw', height: '50vw', background: 'rgba(0, 255, 255, 0.2)' }}></div>

      {/* Navbar/Header */}
      <header className={`glass ${styles.header}`}>
        <div className={styles.logo}>NovaStack <span className="text-gradient">Studio</span></div>
        <nav className={styles.nav}>
          <a href="#about">Sobre</a>
          <a href="#services">Serviços</a>
          <a href="#portfolio">Portfólio</a>
          <a href="#contact" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>Fale Comigo</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`${styles.heroContent} ${styles.fadeUp}`}>
          <div className={styles.badge}>O SEU SOLO DEV STUDIO</div>
          <h1>Transformando ideias em <br /><span className="text-gradient">produtos digitais</span> reais.</h1>
          <p>Especialista em construir SaaS, automações com IA e plataformas web com velocidade, qualidade premium e foco em resultados reais. Tudo feito por uma pessoa só, com atenção exclusiva ao seu projeto.</p>
          <div className={styles.actions}>
            <a href="#services" className="btn btn-primary">Conheça os Serviços</a>
            <a href="#portfolio" className="btn btn-outline">Ver Portfólio</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.section}>
        <div className={`${styles.sectionHeader} ${styles.fadeUp}`}>
          <h2>Quem é a NovaStack?</h2>
          <p className="text-gradient">Um desenvolvedor sênior. Uma agência completa.</p>
        </div>
        <div className={`${styles.aboutGrid} ${styles.fadeUp}`}>
          <div className={`glass ${styles.aboutCard}`}>
            <h3>A Vantagem Solo</h3>
            <p>Sem intermediários ou burocracia de grandes agências. Você fala diretamente com quem planeja, desenha e coda a sua solução.</p>
          </div>
          <div className={`glass ${styles.aboutCard}`}>
            <h3>Velocidade e Precisão</h3>
            <p>Uso a stack mais moderna (Next.js, AI, Cloud) para entregar não apenas MVPs rápidos, mas produtos escaláveis que já nascem grandes.</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={styles.section}>
        <div className={`${styles.sectionHeader} ${styles.fadeUp}`}>
          <h2>Especialidades</h2>
        </div>
        <div className={styles.servicesGrid}>
          <div className={`glass hover-lift ${styles.serviceCard} ${styles.fadeUp}`}>
            <div className={styles.iconWrapper}>🚀</div>
            <h3>SaaS & MVPs</h3>
            <p>Do design inicial à implantação. Crio protótipos e softwares como serviço rápidos para você validar sua ideia de mercado em tempo recorde.</p>
          </div>
          <div className={`glass hover-lift ${styles.serviceCard} ${styles.fadeUp}`} style={{ transitionDelay: "100ms" }}>
            <div className={styles.iconWrapper}>🤝</div>
            <h3>Plataformas Comunitárias</h3>
            <p>Sistemas para ONGs, igrejas e comunidades locais focados no engajamento, organização e modernização de processos do dia a dia.</p>
          </div>
          <div className={`glass hover-lift ${styles.serviceCard} ${styles.fadeUp}`} style={{ transitionDelay: "200ms" }}>
            <div className={styles.iconWrapper}>🧠</div>
            <h3>Inteligência Artificial</h3>
            <p>Integração de LLMs e ferramentas inteligentes para criar assistentes, análise de dados e painéis automatizados para potencializar seu negócio.</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <Projects />

      {/* Contact Section */}
      <section id="contact" className={`${styles.section} ${styles.contactSection}`}>
        <div className={`glass ${styles.ctaCard} ${styles.fadeUp}`}>
          <h2>Pronto para tirar sua ideia do papel?</h2>
          <p>Vamos marcar uma conversa rápida. Sem compromisso, apenas foco em entender como posso transformar sua visão em código funcional.</p>
          <div className={styles.actions} style={{ justifyContent: 'center', marginTop: '30px' }}>
            <a href="mailto:contato@novastack.studio" className="btn btn-primary">Por E-mail</a>
            <a href="https://wa.me/5569993928620?text=Olá!%20Gostaria%20de%20conversar%20sobre%20um%20projeto." target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} NovaStack Studio. Construído com resiliência.</p>
      </footer>
    </main>
  );
}
