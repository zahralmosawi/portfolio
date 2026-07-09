    // Mobile menu toggle
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('mobile-menu');
    const iconMenu = document.getElementById('icon-menu');
    const iconClose = document.getElementById('icon-close');

    function setMenu(open) {
        menu.classList.toggle('hidden', !open);
        toggle.setAttribute('aria-expanded', open);
        iconMenu.classList.toggle('hidden', open);
        iconClose.classList.toggle('hidden', !open);
    }
    toggle.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));

    // Scroll reveal (staggered)
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    // Cursor spotlight + subtle 3D tilt on project cards
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('.p-card').forEach(card => {
        if (finePointer && !noMotion) {
            card.addEventListener('pointermove', (e) => {
                const r = card.getBoundingClientRect();
                const x = e.clientX - r.left, y = e.clientY - r.top;
                card.style.setProperty('--mx', x + 'px');
                card.style.setProperty('--my', y + 'px');
                const rx = ((y / r.height) - 0.5) * -4;
                const ry = ((x / r.width) - 0.5) * 4;
                card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
            });
            card.addEventListener('pointerleave', () => { card.style.transform = ''; });
        }
        // Tap to expand on touch devices
        card.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            card.classList.toggle('open');
        });
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.classList.toggle('open');
            }
        });
    });

    // Typewriter roles in hero
    const roles = ['Software Engineer', 'Full-Stack Developer', 'iOS Developer', 'ML Enthusiast', 'Game Developer'];
    const tw = document.getElementById('typewriter');
    if (tw && !noMotion) {
        let ri = 0, ci = roles[0].length, deleting = true;
        (function tick() {
            const word = roles[ri];
            tw.textContent = word.slice(0, ci);
            let delay = deleting ? 40 : 75;
            if (!deleting && ci === word.length) { delay = 2200; deleting = true; }
            else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 350; }
            ci += deleting ? -1 : 1;
            setTimeout(tick, delay);
        })();
    }

    // Mission progress line (fills as you scroll through the steps)
    const missionSteps = document.getElementById('mission-steps');
    const missionFill = document.getElementById('mission-progress');
    if (missionSteps && missionFill) {
        const updateProgress = () => {
            const r = missionSteps.getBoundingClientRect();
            const passed = Math.min(Math.max(window.innerHeight * 0.75 - r.top, 0), r.height);
            missionFill.style.height = passed + 'px';
        };
        window.addEventListener('scroll', updateProgress, { passive: true });
        window.addEventListener('resize', updateProgress);
        updateProgress();
    }
