"use client";

import { useState, useEffect, useRef } from 'react';
import styles from './Projects.module.css';

const MOCK_PROJECTS = [
  {
    id: 1,
    title: 'MeuGestor (SaaS/ERP)',
    description: 'Plataforma robusta para gestão de negócios comerciais e pequenas empresas, integrando vendas, estoque e finanças em uma interface limpa.',
    mockup: 'MeuGestor',
    link: '#' // To be updated
  },
  {
    id: 2,
    title: 'Med-Reminder',
    description: 'Aplicação Healthtech com dashboard completo em Next.js e Flask, facilitando o gerenciamento contínuo e assertivo de uso de medicações.',
    mockup: 'Med-Reminder',
    link: '#' // To be updated
  },
  {
    id: 3,
    title: 'Landing Page Tech',
    description: 'Página de conversão focada em startups de tecnologia, otimizada para SEO e alta velocidade.',
    mockup: 'TechLaunch',
    link: '#'
  },
  {
    id: 4,
    title: 'E-commerce Minimalista',
    description: 'Plataforma de e-commerce moderna com checkout fluido e painel administrativo prático.',
    mockup: 'ShopPrime',
    link: '#'
  }
];

const ITEMS_PER_PAGE = 2;

export default function Projects() {
  const [currentPage, setCurrentPage] = useState(1);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const totalPages = Math.ceil(MOCK_PROJECTS.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleProjects = MOCK_PROJECTS.slice(startIndex, startIndex + ITEMS_PER_PAGE);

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
  }, [currentPage]); // Re-executa ao mudar de página para observar os novos elementos

  return (
    <section id="portfolio" className={styles.section}>
      <div className={`${styles.sectionHeader} ${styles.fadeUp}`}>
        <h2>Experiência Comprovada</h2>
        <p>Projetos desenvolvidos recentemente</p>
      </div>
      <div className={styles.portfolioGrid}>
        {visibleProjects.map((project, index) => (
          <div 
            key={project.id} 
            className={`glass hover-lift ${styles.portfolioCard} ${styles.fadeUp}`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <div className={styles.portfolioImage} style={{ background: 'linear-gradient(135deg, #1f2833, #0b0c10)' }}>
              <div className={styles.mockupText}>{project.mockup}</div>
            </div>
            <div className={styles.portfolioContent}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className={`btn btn-outline ${styles.projectBtn}`}>
                Acessar Projeto
              </a>
            </div>
          </div>
        ))}
      </div>
      
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button 
            className={`btn btn-outline ${styles.pageBtn}`} 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Anterior
          </button>
          <span className={styles.pageInfo}>{currentPage} de {totalPages}</span>
          <button 
            className={`btn btn-outline ${styles.pageBtn}`} 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Próxima
          </button>
        </div>
      )}
    </section>
  );
}
