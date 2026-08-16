import { useEffect } from 'react'

export  function useScrollAnimation() {
  useEffect(() => {
    const faders = document.querySelectorAll(
      ".fade-in-section, .slide-in-left, .slide-in-right, .slide-in-down, .slide-in-up"
    );

    const appearOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, appearOptions);

    faders.forEach((fader) => appearOnScroll.observe(fader));

    return () => appearOnScroll.disconnect();
  }, []);
}