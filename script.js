const reveals = document.querySelectorAll(".hero__copy, .hero__card, .features article, .cta");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

reveals.forEach((element, index) => {
  element.classList.add("reveal");
  element.style.transitionDelay = `${index * 90}ms`;
  observer.observe(element);
});
