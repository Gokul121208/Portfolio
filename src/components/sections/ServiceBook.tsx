"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "@/content/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useReduced } from "@/components/motion/useReduced";

const EASE = [0.22, 1, 0.36, 1] as const;

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

function scrollRowIntoView(el: HTMLLIElement | null, reduce: boolean) {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const hiddenTop = rect.top < 88;
  const overflows = rect.bottom > window.innerHeight - 32;
  if (!hiddenTop && !overflows) return;

  const top = Math.max(0, rect.top + window.scrollY - 88);
  if (window.__lenis) {
    window.__lenis.scrollTo(top, { duration: 0.9 });
  } else {
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }
}

export default function ServiceBook() {
  const [openId, setOpenId] = useState<string | null>(services[0]?.id ?? null);
  const reduce = useReduced();
  const rowRefs = useRef(new Map<string, HTMLLIElement>());
  const mounted = useRef(false);

  // Once the open/close animation settles, bring the opened row into focus
  // if its expanded content has slipped under the header or below the fold.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (!openId) return;
    const id = openId;
    const timer = window.setTimeout(() => {
      scrollRowIntoView(rowRefs.current.get(id) ?? null, reduce);
    }, 480);
    return () => window.clearTimeout(timer);
  }, [openId, reduce]);

  return (
    <ul className="divide-y divide-line border-y border-line">
      {services.map((service, index) => {
        const isOpen = openId === service.id;
        const panelId = `service-panel-${service.id}`;
        const triggerId = `service-trigger-${service.id}`;

        return (
          <li
            key={service.id}
            ref={(node) => {
              if (node) rowRefs.current.set(service.id, node);
              else rowRefs.current.delete(service.id);
            }}
            className="group relative"
          >
            {/* Spotlight that glides between open rows */}
            {isOpen && (
              <motion.span
                aria-hidden="true"
                layoutId="service-spotlight"
                className="pointer-events-none absolute -inset-x-2 -inset-y-1 z-0 rounded-2xl bg-gradient-to-r from-accent/[0.09] via-accent/[0.035] to-transparent shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--accent)_18%,transparent)]"
                transition={{ layout: { type: "spring", stiffness: 260, damping: 32 } }}
              />
            )}

            {/* Activation beam along the top edge */}
            {isOpen && !reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-2 top-0 z-10 h-px origin-left rounded-full bg-gradient-to-r from-accent via-accent/50 to-transparent"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            )}

            {/* Accent rail that grows down the open row */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 z-10 w-[2px] origin-top rounded-full bg-accent"
              initial={false}
              animate={{ scaleY: isOpen ? 1 : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
            />

            <h3>
              <motion.button
                id={triggerId}
                type="button"
                data-cursor
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : service.id)}
                whileTap={reduce ? undefined : { scale: 0.994 }}
                className="relative z-10 flex w-full items-center justify-between gap-4 rounded-lg py-5 pl-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:py-6"
              >
                <span className="relative min-w-0">
                  <span
                    className={`flex items-start gap-3 transition-transform duration-500 ease-out sm:gap-4 ${
                      isOpen ? "translate-x-1" : "group-hover:translate-x-1"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-1 hidden font-mono text-[11px] tabular-nums transition-colors duration-300 sm:block ${
                        isOpen ? "text-accentink" : "text-muted/60"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-balance font-display text-xl font-semibold tracking-tight transition-colors duration-300 sm:text-3xl ${
                          isOpen ? "text-accentink" : "text-fg"
                        }`}
                      >
                        {service.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted sm:text-base">
                        {service.blurb}
                      </span>
                    </span>
                  </span>
                </span>

                {/* Plus → minus dial */}
                <motion.span
                  aria-hidden="true"
                  className={`relative grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                    isOpen
                      ? "border-accent bg-accent text-onaccent"
                      : "border-line text-fg group-hover:border-accent/60 group-hover:text-accentink"
                  }`}
                  initial={false}
                  animate={{ rotate: isOpen ? 90 : 0, scale: isOpen ? 1.06 : 1 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 320, damping: 20 }
                  }
                >
                  {isOpen && !reduce && (
                    <span className="pointer-events-none absolute inset-0 animate-[pulse-ring_1.4s_ease-out_forwards] rounded-full border border-accent" />
                  )}
                  <motion.span
                    className="absolute h-[1.5px] w-3.5 rounded-full bg-current"
                    initial={false}
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                  />
                  <motion.span
                    className="absolute h-[1.5px] w-3.5 rounded-full bg-current"
                    initial={false}
                    animate={{ rotate: isOpen ? 0 : 90, scaleX: isOpen ? 0 : 1 }}
                    transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                  />
                </motion.span>
              </motion.button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="relative z-10 overflow-hidden"
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    height: { duration: reduce ? 0 : 0.45, ease: EASE },
                    opacity: { duration: reduce ? 0 : 0.3, ease: "easeOut" },
                  }}
                >
                  <motion.div
                    className="pb-6 pl-4 sm:pb-8"
                    initial={reduce ? false : { filter: "blur(6px)" }}
                    animate={{ filter: "blur(0px)" }}
                    transition={{ duration: reduce ? 0 : 0.35, ease: "easeOut" }}
                  >
                    <motion.ul
                      className="max-w-3xl list-disc space-y-3 pl-5 leading-relaxed text-muted marker:text-accentink"
                      variants={reduce ? undefined : listVariants}
                      initial={reduce ? false : "hidden"}
                      animate="show"
                    >
                      {service.details.map((detail) => (
                        <motion.li
                          key={detail.label ?? detail.text}
                          variants={reduce ? undefined : itemVariants}
                        >
                          {detail.label && (
                            <strong className="mr-2 font-semibold text-fg">{detail.label}.</strong>
                          )}
                          {detail.text}
                        </motion.li>
                      ))}
                    </motion.ul>

                    <motion.div
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.2, ease: EASE }}
                    >
                      <a
                        href={buildWhatsAppUrl(service.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/cta mt-5 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-onaccent transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                      >
                        Ask on WhatsApp{" "}
                        <span
                          aria-hidden="true"
                          className="ml-2 inline-block transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                        >
                          ↗
                        </span>
                      </a>
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
