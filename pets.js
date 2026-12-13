// Two little cats, drawn here so the lock screen and the pages can share them.
window.Pets = (() => {
    const line = "#6b4a3a";
    const looks = {
        white: { fill: "#fffaf7", inner: "#f7bcc8" },
        grey: { fill: "#bfb3b0", inner: "#e2a5ae" },
    };

    // pose: sit, happy, sleep or shy. head: only the top half, for peeking over things
    const svg = (kind, { pose = "sit", head = false } = {}) => {
        const { fill, inner } = looks[kind];
        const ink = `stroke="${line}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"`;
        const thin = `fill="none" stroke="${line}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
        const eye = (x) => `<ellipse cx="${x}" cy="57" rx="4.6" ry="5.6" fill="#4a3028"/><circle cx="${x + 1.7}" cy="54.8" r="1.8" fill="#fff"/>`;
        const arm = (d) => `<path d="${d}" fill="none" stroke="${line}" stroke-width="20" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="14" stroke-linecap="round"/>`;
        const paw = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="8" fill="${fill}" ${ink}/>`;
        const tail = kind === "white" ? "M100 92C121 94 123 70 109 66" : "M24 92C3 94 1 70 15 66";
        const extra = kind === "white"
            ? `<g fill="#f7a8bb" stroke="${line}" stroke-width="2" stroke-linejoin="round"><path d="M88 27l-12-8v17z"/><path d="M88 27l12-8v17z"/><circle cx="88" cy="27" r="4.4"/></g>`
            : `<path d="M36 87q26 12 52 0" fill="none" stroke="#9fbfa4" stroke-width="6.5" stroke-linecap="round"/><path d="M62 101c-6-4-8-6-8-9 0-4 6-5 8-1 2-4 8-3 8 1 0 3-2 5-8 9z" fill="#f08ea0" stroke="${line}" stroke-width="1.8"/>`;

        return `<svg class="pet pet-${kind} pose-${pose}" viewBox="0 0 124 ${head ? 68 : 118}" aria-hidden="true" focusable="false">
            <g class="tail"><path d="${tail}" fill="none" stroke="${line}" stroke-width="16" stroke-linecap="round"/><path d="${tail}" fill="none" stroke="${fill}" stroke-width="10" stroke-linecap="round"/></g>
            <g class="breathe">
                <path d="M18 72C18 54 22 43 26 37L28 15C29 10 33 10 37 13L51 26C57 24 67 24 73 26L87 13C91 10 95 10 96 15L98 37C102 45 106 56 106 72C106 97 89 108 62 108C35 108 18 97 18 72Z" fill="${fill}" ${ink}/>
                <path d="M32 33L33 20L44 29Z" fill="${inner}"/><path d="M92 33L91 20L80 29Z" fill="${inner}"/>
                <g class="e-open">${eye(45)}${eye(79)}</g>
                <path class="e-happy" d="M39 59q6-8 12 0M73 59q6-8 12 0" ${thin}/>
                <path class="e-sleep" d="M39 56q6 7 12 0M73 56q6 7 12 0" ${thin}/>
                <path d="M55 66q3.5 5 7 0q3.5 5 7 0" ${thin}/>
                <ellipse cx="34" cy="68" rx="7.5" ry="4.5" fill="#f59fb0" opacity=".75"/><ellipse cx="90" cy="68" rx="7.5" ry="4.5" fill="#f59fb0" opacity=".75"/>
                ${extra}
                <g class="paws-down">${paw(45, 105)}${paw(79, 105)}</g>
                <g class="paws-up">${arm("M27 91Q27 68 44 58")}${arm("M97 91Q97 68 80 58")}<path d="M42 52l4 4M48 51l2 5M82 52l-4 4M76 51l-2 5" ${thin}/></g>
            </g>
        </svg>`;
    };

    const style = document.createElement("style");
    style.textContent = `
        .pet { display: block; width: 100%; height: auto; overflow: visible; }
        .pet .e-happy, .pet .e-sleep, .pet .paws-up { display: none; }
        .pet.pose-happy .e-open, .pet.pose-sleep .e-open, .pet.pose-shy .e-open, .pet.pose-shy .paws-down { display: none; }
        .pet.pose-happy .e-happy, .pet.pose-sleep .e-sleep, .pet.pose-shy .paws-up { display: inline; }
        .pet .breathe { transform-origin: 62px 108px; animation: pet-breathe 2.8s ease-in-out infinite; }
        .pet .tail { transform-origin: 100px 92px; animation: pet-wag 1.8s ease-in-out infinite alternate; }
        .pet-grey .tail { transform-origin: 24px 92px; animation-direction: alternate-reverse; }
        .pet-grey .breathe { animation-delay: .7s; }
        .pet .e-open { transform-origin: 62px 57px; animation: pet-blink 4.5s infinite; }
        .pet-grey .e-open { animation-delay: .6s; }
        @keyframes pet-breathe { 50% { transform: scale(1.025, .965); } }
        @keyframes pet-wag { from { transform: rotate(-9deg); } to { transform: rotate(11deg); } }
        @keyframes pet-blink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(.1); } }
        @media (prefers-reduced-motion: reduce) { .pet * { animation: none !important; } }
        .pets { display: flex; justify-content: center; gap: .75rem; margin-bottom: 1.25rem; }
        .pets .pet { width: 104px; }
    `;
    document.head.append(style);

    // on the lock screen they cover their eyes while the number is typed
    const holder = document.getElementById("pets");
    const box = document.getElementById("phrase");
    if (holder && box) {
        const show = (pose) => { holder.innerHTML = svg("white", { pose }) + svg("grey", { pose }); };
        let now = "sit";
        const set = (pose) => { if (pose !== now) show(now = pose); };
        show(now);
        box.addEventListener("focus", () => set("shy"));
        box.addEventListener("input", () => set("shy"));
        box.addEventListener("blur", () => set("sit"));
    }

    return { svg };
})();
