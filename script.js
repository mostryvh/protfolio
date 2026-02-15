/* ── Typing Effect ── */
const phrases = ["Data Analyst", "Turning Data into Insights", "Business Intelligence Specialist"];
let pi = 0, ci = 0, deleting = false;
const el = document.getElementById('typingText');

function type() {
    const cur = phrases[pi];
    el.textContent = deleting ? cur.substring(0, ci--) : cur.substring(0, ci++);
    if (!deleting && ci === cur.length + 1) {
        setTimeout(() => { deleting = true; type(); }, 1800);
        return;
    }
    if (deleting && ci < 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
        ci = 0;
        setTimeout(type, 400);
        return;
    }
    setTimeout(type, deleting ? 35 : 65);
}
type();

/* ── Navbar scroll effect ── */
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
});

/* ── Mobile hamburger menu ── */
const ham = document.getElementById('hamburger');
const links = document.getElementById('navLinks');
ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    links.classList.toggle('open');
});
links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
        ham.classList.remove('open');
        links.classList.remove('open');
    })
);

/* ── Active link highlighting on scroll ── */
const sections = document.querySelectorAll('section[id]');
const navAs = links.querySelectorAll('a');
window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 200) cur = s.id;
    });
    navAs.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
    });
});

/* ── Reveal on scroll (Intersection Observer) ── */
const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('active');
            obs.unobserve(e.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
