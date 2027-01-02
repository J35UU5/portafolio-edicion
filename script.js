document.addEventListener('DOMContentLoaded', () => {
    // Diccionario de Traducciones
    const translations = {
        es: {
            navProjects: "Proyectos",
            navContact: "Contacto",
            heroTitle: "J35U5",
            heroSubtitle: "Editor de Video / Postproductor",
            heroIntro: "Premiere Pro · After Effects · Podcasts multicámara · Reels/Shorts de alta retención",
            btnViewProjects: "Ver Proyectos",
            btnContact: "Contáctame",
            sectionTitle: "Proyectos Destacados",
            card0Title: "Edición Reel 30s – Spec Edit (Brandon Juárez)",
            card0Desc: "Muestra vertical de 30s con tarjetas de Marketplace animadas en 3D (Blender), efecto de texto detrás de sujeto con máscaras/tracking, ritmo ágil, música y diseño sonoro (SFX).",
            card0Category: "DaVinci Resolve, Blender 3D, SFX, Shorts/Reels",
            card1Title: "Comercial Converse - Mixed Media",
            card1Category: "Mixed Media / Edición al ritmo (Beat Sync)",
            card2Title: "Tech Review - Antes y Después",
            card2Category: "Postproducción / Edición Intermedia",
            card3Title: "Proceso de Edición / Timeline",
            card3Category: "Edición de Formato Corto / Retención / Diseño de Sonido",
            card4Title: "Reel de Edición / Motion Graphics",
            card4Category: "Edición Dinámica / Motion Design",
            contactTitle: "Hablemos de tu próximo proyecto",
            copyright: "© 2026 J35U5 | Editor de Video. Todos los derechos reservados."
        },
        en: {
            navProjects: "Projects",
            navContact: "Contact",
            heroTitle: "J35U5",
            heroSubtitle: "Video Editor / Post Producer",
            heroIntro: "Premiere Pro · After Effects · Multicam podcasts · High-retention Reels/Shorts",
            btnViewProjects: "View Projects",
            btnContact: "Contact Me",
            sectionTitle: "Featured Projects",
            card0Title: "30s Reel Edit – Spec Edit (Brandon Juárez)",
            card0Desc: "30s vertical sample featuring 3D animated Marketplace cards (Blender), text-behind-subject masking/tracking, tight pacing, music, and sound design (SFX).",
            card0Category: "DaVinci Resolve, Blender 3D, SFX, Shorts/Reels",
            card1Title: "Converse Commercial - Mixed Media",
            card1Category: "Mixed Media / Beat Sync Editing",
            card2Title: "Tech Review - Before & After",
            card2Category: "Post-Production / Intermediate Editing",
            card3Title: "Editing Process / Timeline",
            card3Category: "Short-Form Editing / Retention / Sound Design",
            card4Title: "Editing Reel / Motion Graphics",
            card4Category: "Dynamic Editing / Motion Design",
            contactTitle: "Let's talk about your next project",
            copyright: "© 2026 J35U5 | Video Editor. All rights reserved."
        }
    };

    // Elementos del DOM
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const langBtnEs = document.getElementById('lang-es');
    const langBtnEn = document.getElementById('lang-en');

    // Inicialización del Estado
    let currentTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    let currentLang = localStorage.getItem('lang') || 'es';

    // Función para aplicar tema
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun';
            themeToggleBtn.setAttribute('title', currentLang === 'es' ? 'Cambiar a modo claro' : 'Switch to light mode');
            themeToggleBtn.setAttribute('aria-label', currentLang === 'es' ? 'Cambiar a modo claro' : 'Switch to light mode');
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            themeToggleBtn.setAttribute('title', currentLang === 'es' ? 'Cambiar a modo oscuro' : 'Switch to dark mode');
            themeToggleBtn.setAttribute('aria-label', currentLang === 'es' ? 'Cambiar a modo oscuro' : 'Switch to dark mode');
        }
        localStorage.setItem('theme', theme);
    }

    // Función para aplicar idioma
    function applyLanguage(lang) {
        currentLang = lang;
        document.documentElement.setAttribute('lang', lang);
        
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                const icon = el.querySelector('i');
                if (icon) {
                    // Mantener el icono si existe
                    el.innerHTML = '';
                    el.appendChild(icon);
                    el.appendChild(document.createTextNode(' ' + translations[lang][key]));
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });

        // Actualizar estados de botones de idioma
        if (lang === 'es') {
            langBtnEs.classList.add('active');
            langBtnEs.setAttribute('aria-pressed', 'true');
            langBtnEn.classList.remove('active');
            langBtnEn.setAttribute('aria-pressed', 'false');
        } else {
            langBtnEn.classList.add('active');
            langBtnEn.setAttribute('aria-pressed', 'true');
            langBtnEs.classList.remove('active');
            langBtnEs.setAttribute('aria-pressed', 'false');
        }

        // Actualizar tooltips del botón de tema
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        themeToggleBtn.setAttribute('title', isDark 
            ? (lang === 'es' ? 'Cambiar a modo claro' : 'Switch to light mode')
            : (lang === 'es' ? 'Cambiar a modo oscuro' : 'Switch to dark mode'));

        localStorage.setItem('lang', lang);
    }

    // Event Listeners
    themeToggleBtn.addEventListener('click', () => {
        const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    });

    langBtnEs.addEventListener('click', () => applyLanguage('es'));
    langBtnEn.addEventListener('click', () => applyLanguage('en'));

    // Inicializar al cargar
    applyTheme(currentTheme);
    applyLanguage(currentLang);
});
