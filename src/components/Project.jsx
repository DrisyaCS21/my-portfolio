import React, { useCallback, useMemo, useRef, useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaEye } from 'react-icons/fa';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import './Projects.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const projects = [
  {
    id: 1,
    title: 'Courier Management System',
    subtitle: 'DELIVERY MANAGEMENT PLATFORM',
    description:
      'A complete courier management platform featuring multiple delivery tracking options, delivery management and real-time updates.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Socket.io'],
    live: 'https://courier-frontend-theta.vercel.app',
    github: null,
    icon: '🚚',
    category: 'Full Stack',
    highlights: ['Delivery Tracking', 'Order Management', 'Real-time Updates', 'Courier Management'],
  },
  {
    id: 2,
    title: 'RAG AI Chatbot',
    subtitle: 'AI-POWERED DOCUMENT ASSISTANT',
    description:
      'An intelligent document question-answering application that uses Retrieval-Augmented Generation to extract relevant information from uploaded PDF documents and generate contextual answers.',
    technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'pgvector', 'Gemini API', 'Groq API'],
    live: 'https://drisyagiri.com.np',
    github: 'https://github.com/DrisyaCS21/Drisya_can_rag',
    icon: '🤖',
    category: 'AI / Full Stack',
    highlights: ['PDF Processing', 'Vector Embeddings', 'Semantic Search', 'AI Question Answering'],
  },
  {
    id: 3,
    title: 'QR Restaurant Menu Generator',
    subtitle: 'SMART QR CODE GENERATOR',
    description:
      'A versatile QR code generator application that creates customizable QR codes for URLs, text, contact information and WiFi credentials. Includes download options and history tracking.',
    technologies: ['React', 'JavaScript', 'QR Code API', 'Tailwind CSS', 'Local Storage'],
    github: 'https://github.com/DrisyaCS21/restaurant',
    live: 'https://hoteldrisya.vercel.app',
    icon: '🔗',
    category: 'Full Stack',
    highlights: ['Multiple QR Types', 'Customizable Design', 'Multiple Formats', 'Generation History'],
  },
  {
    id: 4,
    title: 'StackFood E-commerce',
    subtitle: 'RESTAURANT ADMIN DASHBOARD',
    description:
      'A restaurant management system with an admin panel for menu management, order tracking and sales analytics. Features multilingual support and order status updates.',
    technologies: ['React', 'JavaScript', 'Bootstrap', 'Chart.js', 'i18next'],
    github: 'https://github.com/DrisyaCS21/StackFood-Admin-panel',
    live: 'https://stack-food-admin-panel-qusa.vercel.app',
    icon: '🍽️',
    category: 'E-commerce',
    highlights: ['Admin Dashboard', 'Sales Analytics', 'Multilingual Support', 'Order Tracking'],
  },
  {
    id: 5,
    title: 'Gym Business Website',
    subtitle: 'FITNESS BUSINESS EXPERIENCE',
    description:
      'A fitness center website showcasing gym facilities, membership plans and trainer profiles. Features integrated appointment booking and direct communication with trainers.',
    technologies: ['React', 'Tailwind CSS', 'JavaScript', 'WhatsApp API'],
    github: 'https://github.com/DrisyaCS21/gym-website',
    live: 'https://pinnacel-fitness.vercel.app',
    icon: '🏋️',
    category: 'Frontend',
    highlights: ['Trainer Profiles', 'Membership Plans', 'WhatsApp Integration', 'Class Booking'],
  },
];

const Projects = () => {
  const stageRef = useRef(null);
  const slidesRef = useRef([]);
  const progressFillRef = useRef(null);
  const progressNumberRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  const commitIndex = useCallback((next) => {
    if (activeIndexRef.current === next) return;
    activeIndexRef.current = next;
    setActiveIndex(next);
  }, []);

  const updateProgressUI = useCallback(
    (index) => {
      commitIndex(index);
      if (progressFillRef.current) {
        gsap.to(progressFillRef.current, {
          scaleY: (index + 1) / projects.length,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
      if (progressNumberRef.current) {
        progressNumberRef.current.textContent = `0${index + 1}`;
      }
    },
    [commitIndex]
  );

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      const slides = slidesRef.current.filter(Boolean);
      if (!slides.length) return;

      const N = slides.length;
      const mm = gsap.matchMedia();

      /* =====================================================
         TIER 1 — Full 3D pin
         Any viewport with at least 620px of height.
         ===================================================== */
      mm.add(
        '(min-height: 620px) and (prefers-reduced-motion: no-preference)',
        () => {
          const STEP_VH = 1.0; // one viewport of scroll per transition

          slides.forEach((slide, i) => {
            gsap.set(slide, {
              autoAlpha: i === 0 ? 1 : 0,
              z: i === 0 ? 0 : -420,
              rotateX: i === 0 ? 0 : 10,
              yPercent: i === 0 ? 0 : 6,
              filter: i === 0 ? 'blur(0px)' : 'blur(8px)',
              transformPerspective: 1400,
              transformOrigin: 'center 45%',
              zIndex: i === 0 ? 2 : 1,
              force3D: true,
            });
          });

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: stage,
              start: 'top top',
              end: () => `+=${window.innerHeight * STEP_VH * (N - 1)}`,
              pin: true,
              pinSpacing: true,
              scrub: 0.5,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(N - 1, Math.round(self.progress * (N - 1)));
                updateProgressUI(idx);
              },
            },
          });

          for (let i = 1; i < N; i++) {
            const prev = slides[i - 1];
            const next = slides[i];
            const at = i - 1;

            // Outgoing: fly toward the viewer, tilt away, blur out.
            tl.to(
              prev,
              { z: 360, rotateX: -8, autoAlpha: 0, filter: 'blur(10px)', zIndex: 1, duration: 1 },
              at
            );

            // Incoming: rise from behind the camera into focus.
            tl.fromTo(
              next,
              { z: -420, rotateX: 10, autoAlpha: 0, yPercent: 6, filter: 'blur(8px)' },
              { z: 0, rotateX: 0, autoAlpha: 1, yPercent: 0, filter: 'blur(0px)', zIndex: 2, duration: 1, immediateRender: false },
              at
            );

            // Hold: a short stillness beat before the next transition.
            tl.to({}, { duration: 0.35 }, i);
          }

          return () => {
            gsap.set(slides, { clearProps: 'all' });
          };
        }
      );

      /* =====================================================
         TIER 2 — Lite pin
         Short viewports and prefers-reduced-motion.
         Still pins + sequences, just scale/fade only.
         ===================================================== */
      mm.add(
        '(max-height: 619px), (prefers-reduced-motion: reduce)',
        () => {
          const STEP_VH = 0.85;

          slides.forEach((slide, i) => {
            gsap.set(slide, {
              autoAlpha: i === 0 ? 1 : 0,
              scale: i === 0 ? 1 : 0.92,
              zIndex: i === 0 ? 2 : 1,
            });
          });

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: stage,
              start: 'top top',
              end: () => `+=${window.innerHeight * STEP_VH * (N - 1)}`,
              pin: true,
              pinSpacing: true,
              scrub: 0.4,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(N - 1, Math.round(self.progress * (N - 1)));
                updateProgressUI(idx);
              },
            },
          });

          for (let i = 1; i < N; i++) {
            const prev = slides[i - 1];
            const next = slides[i];
            const at = i - 1;

            tl.to(prev, { scale: 1.06, autoAlpha: 0, zIndex: 1, duration: 1 }, at);
            tl.fromTo(
              next,
              { scale: 0.92, autoAlpha: 0 },
              { scale: 1, autoAlpha: 1, zIndex: 2, duration: 1, immediateRender: false },
              at
            );
            tl.to({}, { duration: 0.3 }, i);
          }

          return () => {
            gsap.set(slides, { clearProps: 'all' });
          };
        }
      );

      // Re-measure after fonts settle (clamp() headings shift layout).
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }

      // Refresh on resize/orientation change — pin end depends on innerHeight.
      let resizeTimer;
      const onResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
      };
      window.addEventListener('resize', onResize);
      window.addEventListener('orientationchange', onResize);

      return () => {
        clearTimeout(resizeTimer);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('orientationchange', onResize);
        mm.revert();
      };
    },
    { scope: stageRef }
  );

  const slides = useMemo(() => projects, []);

  return (
    <section id="projects" className="project-showcase">
      <div ref={stageRef} className="project-stage">
        {slides.map((project, index) => (
          <article
            key={project.id}
            ref={(el) => (slidesRef.current[index] = el)}
            data-index={index}
            className="showcase-slide"
          >
            <div className="showcase-inner">
              <div className="showcase-content">
                <div className="showcase-topline">
                  <span>SELECTED WORK / 2026</span>
                  <span>DRISYA GIRI</span>
                </div>

                <div className="showcase-main">
                  <div className="showcase-meta">
                    <span className="showcase-index">0{project.id}</span>
                    <span className="showcase-category">{project.category}</span>
                  </div>

                  <span className="showcase-subtitle">{project.subtitle}</span>

                  <h2 className="showcase-title">
                    {project.title}
                    <span className="title-dot">.</span>
                  </h2>

                  <p className="showcase-description">{project.description}</p>

                  <div className="showcase-highlights">
                    {project.highlights.map((item, i) => (
                      <span key={i}>
                        <span className="highlight-dot" />
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="showcase-tech">
                    <span className="tech-heading">TECHNOLOGIES USED</span>
                    <div className="tech-list">
                      {project.technologies.map((tech, i) => (
                        <span key={i}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="showcase-actions">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="showcase-link primary-link"
                      >
                        <FaGithub />
                        VIEW SOURCE CODE
                        <FaExternalLinkAlt />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="showcase-link secondary-link"
                      >
                        <FaEye />
                        LIVE PREVIEW
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                </div>

                <div className="showcase-footer">
                  <span>DESIGN / DEVELOPMENT / EXPERIENCE</span>
                  <span>SCROLL TO EXPLORE ↓</span>
                </div>
              </div>

              <div className="showcase-visual">
                <div className="visual-outline" />
                <span className="visual-top-label">PROJECT — 0{project.id}</span>

                <div className="visual-center">
                  <div className="visual-circle">
                    <span className="visual-icon">{project.icon}</span>
                  </div>
                  <span className="visual-project-name">{project.title}</span>
                  <span className="visual-project-type">
                    {project.category.toUpperCase()}
                  </span>
                </div>

                <span className="visual-bottom-label">DRISYA / PORTFOLIO</span>
                <span className="visual-number">0{project.id}</span>
              </div>
            </div>
          </article>
        ))}

        <div className="showcase-progress" aria-hidden="true">
          <div className="progress-numbers">
            <span ref={progressNumberRef}>01</span>
            <span className="progress-divider">/</span>
            <span>0{slides.length}</span>
          </div>

          <div className="progress-track">
            <div
              ref={progressFillRef}
              className="progress-fill"
              style={{ transform: `scaleY(${1 / slides.length})` }}
            />
          </div>

          <span className="progress-label">PROJECTS</span>
        </div>
      </div>
    </section>
  );
};

export default Projects;