// Footer year
const y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();

// Fade sections in, and animate the ring + bars when they come into view
const targets = document.querySelectorAll(".bento, .section");
targets.forEach(el => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  targets.forEach(el => io.observe(el));
} else {
  targets.forEach(el => el.classList.add("is-in"));
}
