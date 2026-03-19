import './style.css'

// Intersection Observer for Animation Triggers
const observerOptions = {
  root: null,
  threshold: 0.1,
  rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
      // If we want to animate again every time, we'd remove and re-add,
      // but once is usually smoother for long strategy pages.
      observer.unobserve(entry.target); 
    }
  });
}, observerOptions);

// Select all elements to animate
// We've already added 'animate' class to hero for initial load, 
// let's add it dynamically for others if they don't have it.
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.timeline-item, .card, .truth-section, .grid > div');
  animatedElements.forEach(el => {
    // Initial state: invisible and translated
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
  });

  // Re-observe if they have an 'animate' delay class but need visibility override
  animatedElements.forEach(el => {
    observer.observe(el);
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Update the observer to handle the manual styling more cleanly
observer.callback = (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
};
