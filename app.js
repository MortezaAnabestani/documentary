/* ============================================
   UNSICHTBARE STADT — Generative Narrative Engine
   True Electronic Literature for Berlin
   ============================================ */

// ============================================
// DOCUMENTARY FRAGMENTS DATABASE
// Historically accurate textual atoms
// ============================================

const TEXTUAL_ATOMS = {
    places: [
        'Bernauer Straße', 'Checkpoint Charlie', 'Anhalter Bahnhof',
        'Tempelhofer Feld', 'Gleis 17', 'Bebelplatz',
        'Potsdamer Platz', 'Alexanderplatz', 'Kottbusser Tor',
        'Glienicker Brücke', 'Mauerpark', 'Oranienplatz'
    ],

    dates: [
        '13. August 1961', '9. November 1989', '10. Mai 1933',
        '27. Oktober 1961', '24. Juni 1948', '22. August 1961',
        '5. Februar 1938', '6. Oktober 2012', '28. Januar 1985'
    ],

    names: [
        'Ida Siekmann', 'Hans Litten', 'Thomas Mann',
        'Erich Kästner', 'Breschnew', 'Honecker',
        'Irmgard Litten', 'Micha Ullman', 'Alfred Döblin'
    ],

    measurements: [
        '155 Kilometer', '100 Meter', '50.000 Menschen',
        '16 Stunden', '138 Tote', '20.000 Bücher',
        '324 Tage', '1,3 Kilometer', '300 Hektar'
    ],

    actions: [
        'sprang aus dem Fenster', 'wurde gesprengt', 'brannten die Bücher',
        'deportiert', 'verhört', 'zugemauert', 'geräumt',
        'landete alle 90 Sekunden', 'marschierten 600 Kilometer',
        'stand Panzer gegen Panzer', 'erhängte sich', 'emigrierte'
    ],

    states: [
        'verschwunden', 'erinnert', 'vergessen', 'überschrieben',
        'ausgelöscht', 'rekonstruiert', 'gesprengt', 'bewahrt',
        'gentrifiziert', 'transformiert', 'geteilt', 'vereinigt'
    ],

    materials: [
        'Beton', 'Stacheldraht', 'Asche', 'Mauer',
        'Glas', 'Stahl', 'Papier', 'Licht',
        'Schatten', 'Erinnerung', 'Schweigen', 'Echo'
    ]
};

// Poetic templates for generative combination (multilingual)
const POEM_TEMPLATES = {
    de: [
        {
            title: 'GRENZE',
            structure: [
                '{place} — {measurement}',
                'Hier {action}',
                '{name}, {date}',
                'Die Stadt atmet {material}',
                'Alles ist {state}',
                '',
                'Wo die Mauer stand',
                'wächst jetzt {material}'
            ]
        },
        {
            title: 'MIGRATION',
            structure: [
                'Von {place} nach {place}',
                '{measurement} {action}',
                '',
                '{name} trägt einen Koffer',
                'darin: {material} und {material}',
                '',
                'Das Datum: {date}',
                'Die Stadt: {state}'
            ]
        },
        {
            title: 'ERINNERUNG',
            structure: [
                '{name}',
                '{date}',
                '{place}',
                '',
                '{action}',
                '{measurement} {state}',
                '',
                'Die Steine schweigen',
                'Die Namen sprechen'
            ]
        },
        {
            title: 'VERWANDLUNG',
            structure: [
                '{place} war',
                '{material}, {material}, {material}',
                '',
                '{date}: {action}',
                '{measurement} verschwanden',
                '',
                'Heute ist alles {state}',
                'Morgen wird alles {state}'
            ]
        },
        {
            title: 'KOORDINATEN',
            structure: [
                '52° Nord, 13° Ost',
                '',
                'Hier war {place}',
                'Hier {action} {name}',
                '{date}',
                '',
                '{measurement}',
                '{state} in {material}'
            ]
        }
    ],
    en: [
        {
            title: 'BORDER',
            structure: [
                '{place} — {measurement}',
                'Here {action}',
                '{name}, {date}',
                'The city breathes {material}',
                'Everything is {state}',
                '',
                'Where the Wall stood',
                'now grows {material}'
            ]
        },
        {
            title: 'MIGRATION',
            structure: [
                'From {place} to {place}',
                '{measurement} {action}',
                '',
                '{name} carries a suitcase',
                'inside: {material} and {material}',
                '',
                'The date: {date}',
                'The city: {state}'
            ]
        },
        {
            title: 'MEMORY',
            structure: [
                '{name}',
                '{date}',
                '{place}',
                '',
                '{action}',
                '{measurement} {state}',
                '',
                'The stones are silent',
                'The names speak'
            ]
        },
        {
            title: 'TRANSFORMATION',
            structure: [
                '{place} was',
                '{material}, {material}, {material}',
                '',
                '{date}: {action}',
                '{measurement} vanished',
                '',
                'Today everything is {state}',
                'Tomorrow everything will be {state}'
            ]
        },
        {
            title: 'COORDINATES',
            structure: [
                '52° North, 13° East',
                '',
                'Here was {place}',
                'Here {action} {name}',
                '{date}',
                '',
                '{measurement}',
                '{state} in {material}'
            ]
        }
    ],
    fa: [
        {
            title: 'مرز',
            structure: [
                '{place} — {measurement}',
                'اینجا {action}',
                '{name}، {date}',
                'شهر {material} نفس می‌کشد',
                'همه چیز {state}',
                '',
                'جایی که دیوار بود',
                'حالا {material} رشد می‌کند'
            ]
        },
        {
            title: 'مهاجرت',
            structure: [
                'از {place} به {place}',
                '{measurement} {action}',
                '',
                '{name} چمدانی حمل می‌کند',
                'درون: {material} و {material}',
                '',
                'تاریخ: {date}',
                'شهر: {state}'
            ]
        },
        {
            title: 'خاطره',
            structure: [
                '{name}',
                '{date}',
                '{place}',
                '',
                '{action}',
                '{measurement} {state}',
                '',
                'سنگ‌ها خاموش‌اند',
                'نام‌ها سخن می‌گویند'
            ]
        },
        {
            title: 'دگرگونی',
            structure: [
                '{place} بود',
                '{material}، {material}، {material}',
                '',
                '{date}: {action}',
                '{measurement} ناپدید شدند',
                '',
                'امروز همه چیز {state}',
                'فردا همه چیز {state} خواهد بود'
            ]
        },
        {
            title: 'مختصات',
            structure: [
                '۵۲° شمال، ۱۳° شرق',
                '',
                'اینجا {place} بود',
                'اینجا {action} {name}',
                '{date}',
                '',
                '{measurement}',
                '{state} در {material}'
            ]
        }
    ]
};

// Atmospheric fragments for background
const ATMOSPHERE_TEXTS = [
    '13. August 1961, 1 Uhr nachts',
    'Die Bernauer Straße wird geteilt',
    'Ida Siekmann, 58 Jahre, drittes Stockwerk',
    'Das erste Opfer',
    'Fenster zugemauert, Häuser geräumt',
    'Versöhnungskirche gesprengt 1985',
    '155 Kilometer durch die Stadt',
    'Checkpoint Charlie, Oktober 1961',
    'Zehn Panzer, hundert Meter Abstand',
    'Der Kalte Krieg wird heiß',
    'Anhalter Bahnhof, März 1933',
    'Thomas Mann reist ins Exil',
    'Er kehrt nie zurück',
    '50.000 Berliner Juden deportiert',
    'Die Züge fuhren tagsüber',
    'Die Nachbarn sahen es',
    'Tempelhof, 24. Juni 1948',
    'Alle 90 Sekunden ein Flugzeug',
    '324 Tage Luftbrücke',
    'Gleis 17, 186 Transporte',
    '1013 Juden Berlin – Lodz',
    '1000 Juden Berlin – Auschwitz',
    'Bebelplatz, 10. Mai 1933, 23 Uhr',
    '20.000 Bücher brennen',
    'Erich Kästner sieht zu',
    'Hans Litten verhört Hitler',
    '8. Mai 1931, vier Stunden',
    'Verhaftet 1933, ermordet 1938',
    'Potsdamer Platz: drei Leben',
    '1920: Europa pulsiert',
    '1945: Kaninchen leben hier',
    '1998: Die größte Baustelle',
    'Mauerpark war Todesstreifen',
    'Jetzt wird hier gesungen',
    'Kottbusser Tor, 1960er Jahre',
    'Gastarbeiter kommen',
    'Kreuzberg ist nicht mehr der Rand',
    'Oranienplatz, Oktober 2012',
    '600 Kilometer zu Fuß',
    'Von Würzburg nach Berlin',
    '22 Monate im Zelt',
    'Bei minus 15 Grad',
    'Die Stadt ist ein Palimpsest',
    'Jede Koordinate enthält viele Vergangenheiten',
    'Wo Menschen starben, steigt jetzt die Miete'
];

// ============================================
// STATE & GLOBALS
// ============================================

let canvas, ctx;
let cursorCanvas, cursorCtx;
let cursorTrail = [];
let currentYear = 1961;
let currentTemplate = 0;
let isGenerating = false;
let atmosphereInterval;
let cityBreathPhase = 0;
let currentLang = 'de'; // Default language

// Berlin coordinates for canvas rendering
const BERLIN_CENTER = { lat: 52.5200, lng: 13.4050 };

// ============================================
// INITIALIZATION
// ============================================

function init() {
    setupCanvas();
    setupCursorTracking();
    setupEventListeners();
    setupLanguageSwitcher();
    startAtmosphere();
    startBreathingCity();

    // Initial title screen
    setTimeout(() => {
        hideTitleScreen();
    }, 4000);
}

// ============================================
// CANVAS: THE BREATHING CITY
// ============================================

function setupCanvas() {
    canvas = document.getElementById('city-canvas');
    ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Initial render
    renderCityBase();
}

function startBreathingCity() {
    setInterval(() => {
        cityBreathPhase += 0.01;
        renderCityBase();
    }, 50);
}

function renderCityBase() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Simulate satellite view with geometric abstraction
    const breath = Math.sin(cityBreathPhase) * 0.1 + 0.9;

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(breath, breath);

    // Berlin grid (abstract representation)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;

    const gridSize = 80;
    for (let x = -canvas.width; x < canvas.width; x += gridSize) {
        for (let y = -canvas.height; y < canvas.height; y += gridSize) {
            // Random variations for organic feel
            if (Math.random() > 0.7) {
                ctx.strokeRect(x, y, gridSize, gridSize);
            }
        }
    }

    // The Wall's ghost (vertical line through center)
    ctx.strokeStyle = 'rgba(255, 0, 255, 0.15)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-20, -canvas.height);
    ctx.lineTo(-20, canvas.height);
    ctx.stroke();

    // Spree river (flowing line)
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-canvas.width, -100);
    for (let x = -canvas.width; x < canvas.width; x += 10) {
        const y = Math.sin(x * 0.01 + cityBreathPhase) * 30 - 100;
        ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.restore();
}

// ============================================
// CURSOR TRAIL: MEMORY TRACES
// ============================================

function setupCursorTracking() {
    cursorCanvas = document.getElementById('cursor-trail');
    cursorCtx = cursorCanvas.getContext('2d');

    cursorCanvas.width = window.innerWidth;
    cursorCanvas.height = window.innerHeight;

    // Track mouse position
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Update custom cursor position
        document.body.style.setProperty('--cursor-x', mouseX + 'px');
        document.body.style.setProperty('--cursor-y', mouseY + 'px');

        // Add to trail
        cursorTrail.push({ x: mouseX, y: mouseY, life: 1.0 });
        if (cursorTrail.length > 50) cursorTrail.shift();
    });

    // Animate cursor trail
    animateCursorTrail();

    // Position custom cursor via CSS
    const style = document.createElement('style');
    style.textContent = `
        body::after {
            left: var(--cursor-x, 0);
            top: var(--cursor-y, 0);
            transform: translate(-50%, -50%);
        }
    `;
    document.head.appendChild(style);
}

function animateCursorTrail() {
    cursorCtx.clearRect(0, 0, cursorCanvas.width, cursorCanvas.height);

    cursorTrail.forEach((point, i) => {
        point.life -= 0.02;

        if (point.life > 0) {
            cursorCtx.fillStyle = `rgba(255, 0, 255, ${point.life * 0.3})`;
            cursorCtx.fillRect(point.x - 1, point.y - 1, 2, 2);
        }
    });

    cursorTrail = cursorTrail.filter(p => p.life > 0);

    requestAnimationFrame(animateCursorTrail);
}

// ============================================
// ATMOSPHERIC LAYER: FLOATING FRAGMENTS
// ============================================

function startAtmosphere() {
    const container = document.getElementById('text-atmosphere');

    // Create initial fragments
    for (let i = 0; i < 8; i++) {
        createAtmosphereFragment(container);
    }

    // Continuously add new fragments
    atmosphereInterval = setInterval(() => {
        if (Math.random() > 0.5) {
            createAtmosphereFragment(container);
        }
    }, 3000);
}

function createAtmosphereFragment(container) {
    const fragment = document.createElement('div');
    fragment.className = 'atmosphere-fragment';
    fragment.textContent = ATMOSPHERE_TEXTS[Math.floor(Math.random() * ATMOSPHERE_TEXTS.length)];

    // Random starting position
    fragment.style.left = Math.random() * window.innerWidth + 'px';
    fragment.style.top = window.innerHeight + 'px';

    // Random animation duration
    const duration = 15 + Math.random() * 10;
    fragment.style.animationDuration = duration + 's';

    container.appendChild(fragment);

    // Remove after animation
    setTimeout(() => {
        if (fragment.parentNode) {
            fragment.remove();
        }
    }, duration * 1000);
}

// ============================================
// GENERATIVE POEM SYSTEM
// ============================================

function generatePoem(templateIndex = null) {
    if (isGenerating) return;
    isGenerating = true;

    const templates = POEM_TEMPLATES[currentLang];
    const template = templateIndex !== null
        ? templates[templateIndex]
        : templates[Math.floor(Math.random() * templates.length)];

    // Fill template with random atoms
    const lines = template.structure.map(line => {
        return line
            .replace(/{place}/g, () => randomFrom(TEXTUAL_ATOMS.places))
            .replace(/{date}/g, () => randomFrom(TEXTUAL_ATOMS.dates))
            .replace(/{name}/g, () => randomFrom(TEXTUAL_ATOMS.names))
            .replace(/{measurement}/g, () => randomFrom(TEXTUAL_ATOMS.measurements))
            .replace(/{action}/g, () => randomFrom(TEXTUAL_ATOMS.actions))
            .replace(/{state}/g, () => randomFrom(TEXTUAL_ATOMS.states))
            .replace(/{material}/g, () => randomFrom(TEXTUAL_ATOMS.materials));
    });

    displayPoem(template.title, lines);

    setTimeout(() => {
        isGenerating = false;
    }, 3000);
}

function displayPoem(title, lines) {
    const poemGen = document.getElementById('poem-generator');
    const poemTitle = document.getElementById('poem-title');
    const poemBody = document.getElementById('poem-body');
    const poemCoords = document.getElementById('poem-coordinates');

    // Show poem container
    poemGen.classList.add('active');

    // Set title
    poemTitle.textContent = title;

    // Build poem lines with interactive words
    poemBody.innerHTML = '';
    lines.forEach(line => {
        const lineDiv = document.createElement('div');
        lineDiv.className = 'poem-line';

        if (line.trim() === '') {
            lineDiv.innerHTML = '&nbsp;';
        } else {
            const words = line.split(' ');
            words.forEach(word => {
                const wordSpan = document.createElement('span');
                wordSpan.className = 'poem-word';
                wordSpan.textContent = word;

                // Random effects
                const rand = Math.random();
                if (rand > 0.9) {
                    wordSpan.classList.add('highlighted');
                } else if (rand > 0.85) {
                    wordSpan.classList.add('redacted');
                }

                lineDiv.appendChild(wordSpan);
                lineDiv.appendChild(document.createTextNode(' '));
            });
        }

        poemBody.appendChild(lineDiv);
    });

    // Random coordinates in Berlin
    const lat = 52.45 + Math.random() * 0.15;
    const lng = 13.30 + Math.random() * 0.20;
    poemCoords.textContent = `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° O — BERLIN ${currentYear}`;
}

function randomFrom(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Timeline markers
    document.querySelectorAll('.timeline-marker').forEach(marker => {
        marker.addEventListener('click', function() {
            // Remove active from all
            document.querySelectorAll('.timeline-marker').forEach(m =>
                m.classList.remove('active')
            );
            // Add active to clicked
            this.classList.add('active');

            // Update year
            currentYear = parseInt(this.dataset.year);
            document.getElementById('current-year').textContent = currentYear;

            // Generate new poem
            generatePoem();
        });
    });

    // Click anywhere to generate new poem
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.timeline-marker') &&
            !e.target.closest('#sound-indicator')) {
            generatePoem();
        }
    });

    // Scroll to change poem template
    let scrollTimeout;
    document.addEventListener('wheel', (e) => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            currentTemplate = (currentTemplate + 1) % POEM_TEMPLATES[currentLang].length;
            generatePoem(currentTemplate);
        }, 100);
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            generatePoem();
        } else if (e.key === 'ArrowRight') {
            currentTemplate = (currentTemplate + 1) % POEM_TEMPLATES[currentLang].length;
            generatePoem(currentTemplate);
        } else if (e.key === 'ArrowLeft') {
            currentTemplate = (currentTemplate - 1 + POEM_TEMPLATES[currentLang].length) % POEM_TEMPLATES[currentLang].length;
            generatePoem(currentTemplate);
        }
    });

    // Window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        cursorCanvas.width = window.innerWidth;
        cursorCanvas.height = window.innerHeight;
    });
}

// ============================================
// LANGUAGE SWITCHER
// ============================================

function setupLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');

    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active from all
            langButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            this.classList.add('active');

            // Change language
            const newLang = this.dataset.lang;
            changeLanguage(newLang);
        });
    });
}

function changeLanguage(lang) {
    currentLang = lang;

    // Update direction for RTL languages
    if (lang === 'fa') {
        document.body.setAttribute('dir', 'rtl');
    } else {
        document.body.setAttribute('dir', 'ltr');
    }

    // Update all translatable elements
    document.querySelectorAll('[data-de]').forEach(el => {
        if (el.dataset[lang]) {
            el.textContent = el.dataset[lang];
        }
    });

    // Regenerate current poem in new language
    if (document.getElementById('poem-generator').classList.contains('active')) {
        generatePoem(currentTemplate);
    }
}

// ============================================
// TITLE SCREEN
// ============================================

function hideTitleScreen() {
    const titleSystem = document.getElementById('title-system');
    titleSystem.classList.add('hidden');

    // Generate first poem after title hides
    setTimeout(() => {
        generatePoem();

        // Activate first timeline marker
        document.querySelector('.timeline-marker[data-year="1961"]').classList.add('active');
    }, 2000);
}

// ============================================
// START APPLICATION
// ============================================

document.addEventListener('DOMContentLoaded', init);
