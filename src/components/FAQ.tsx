'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { site } from '@/content/site';
import { Reveal } from './ui/Reveal';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section className="section section-dark" id="faq" aria-labelledby="faq-title">
      <div className="container" style={{ maxWidth: 980 }}>
        <div className="section-head">
          <Reveal className="lead-block">
            <p className="eyebrow">FAQ</p>
            <h2 className="section-title" id="faq-title">
              Lo que seguramente quieres saber.
            </h2>
          </Reveal>
        </div>

        <div className="faq-list">
          {site.faq.map((item, index) => {
            const isOpen = open === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <Reveal key={item.q} delay={index * 0.03}>
                <div className="faq-item" data-open={isOpen}>
                  <h3 style={{ margin: 0 }}>
                    <button
                      type="button"
                      className="faq-q"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : index)}
                    >
                      {item.q}
                      <Plus className="icon" size={20} aria-hidden="true" />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="content"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="faq-a"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p>{item.a}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
