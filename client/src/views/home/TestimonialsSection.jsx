'use client';

import { useState, useEffect, useRef } from "react";

const INITIAL_TESTIS = [
  {
    q: "The trainer used strong real-world examples that made difficult situations easy to understand.",
    rate: "★★★★★",
    sub: "Score: 30/30",
    av: "KK",
    name: "Kaushal Kishore Sharma",
    role: "Sr Engineer, Mines Operation · UltraTech Cement Limited",
    bg: "#0069B8"
  },
  {
    q: "Gained clarity on the difference between correction and corrective action, and how weak root cause analysis leads to repeat issues.",
    rate: "★★★★★",
    sub: "Score: 28/30",
    av: "SU",
    name: "Shivam Kumar Upadhyay",
    role: "Section Head-ER · UltraTech Cement (Maihar)",
    bg: "#B85200"
  },
  {
    q: "The examples used were simple and helped him grasp concepts quickly.",
    rate: "★★★★★",
    sub: "Score: 28/30",
    av: "SU",
    name: "Sachin Ulmale",
    role: "Process Manager · Ultratech Cement, Maihar",
    bg: "#0073c4"
  },
  {
    q: "Found the example-based explanations effective.",
    rate: "★★★★★",
    sub: "Score: 28/30",
    av: "SL",
    name: "Suresh Lohar",
    role: "Manager · Ultratech Cement, Maihar",
    bg: "#CC2200"
  }
];

export default function TestimonialsSection() {
  const testiRef = useRef(null);
  const [items, setItems] = useState(INITIAL_TESTIS);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const handleTestiScroll = () => {
    const el = testiRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      setCanScrollLeft(el.scrollLeft > 5);
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
    });
  };

  useEffect(() => {
    const el = testiRef.current;
    if (!el) return;

    let isVisible = false;
    let loadedExtra = false;
    const loadExtra = () => {
      if (loadedExtra) return;
      loadedExtra = true;
      import("./testimonialsExtra").then((mod) => {
        setItems([...INITIAL_TESTIS, ...mod.EXTRA_TESTIS]);
      });
    };

    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              isVisible = true;
              loadExtra();
            } else {
              isVisible = false;
            }
          },
          { threshold: 0.05, rootMargin: "500px" }
        )
      : null;

    if (observer) observer.observe(el);

    const idleTimer = setTimeout(loadExtra, 6000);

    const interval = setInterval(() => {
      if (!isVisible) return;
      requestAnimationFrame(() => {
        const maxScrollLeft = el.scrollWidth - el.clientWidth;
        if (el.scrollLeft >= maxScrollLeft - 10) {
          el.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          el.scrollBy({ left: 364, behavior: "smooth" });
        }
      });
    }, 3000);

    return () => {
      clearTimeout(idleTimer);
      clearInterval(interval);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="rec-header">
        <div>
          <div className="eyebrow">What learners say</div>
          <h2>Trusted Opinions from Industry Professionals</h2>
        </div>
        <div className="rec-nav-btns">
          <button
            type="button"
            aria-label="Previous testimonials"
            onClick={() => testiRef.current?.scrollBy({ left: -364, behavior: "smooth" })}
            className={`circle-nav-btn prev ${canScrollLeft ? "active" : "inactive"}`}
            disabled={!canScrollLeft}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next testimonials"
            onClick={() => testiRef.current?.scrollBy({ left: 364, behavior: "smooth" })}
            className={`circle-nav-btn next ${canScrollRight ? "active" : "inactive"}`}
            disabled={!canScrollRight}
          >
            ›
          </button>
        </div>
      </div>

      <div className="testi-row-redesign" id="testiRow" ref={testiRef} onScroll={handleTestiScroll}>
        {items.map((t) => (
          <div key={t.name} className="testi-card-redesign">
            <div>
              <div className="testi-quote-redesign">&ldquo;</div>
              <p className="testi-text-redesign">{t.q}</p>
            </div>
            <div>
              <div className="testi-rating-line">
                <span className="rating-stars">{t.rate}</span>
                <span className="rating-subtext">{t.sub}</span>
              </div>
              <div className="testi-author-box">
                <span className="testi-avatar" style={{ background: t.bg }}>
                  {t.av}
                </span>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
