export function initFactsAnimation() {
    
  const items = document.querySelectorAll('.facts__item');
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-animating');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 } 
  );

  items.forEach((item) => observer.observe(item));
}
