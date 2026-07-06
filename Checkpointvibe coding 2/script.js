document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeBtn');
    const body = document.body;

    // Fonction pour appliquer le thème
    const setTheme = (theme) => {
        if (theme === 'dark') {
            body.setAttribute('data-theme', 'dark');
        } else {
            body.removeAttribute('data-theme');
        }
        localStorage.setItem('theme', theme);
    };

    // Initialisation du thème au chargement
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        // Optionnel : Détecter la préférence système
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(prefersDark ? 'dark' : 'light');
    }

    // Gestionnaire de clic sur le bouton
    themeBtn.addEventListener('click', () => {
        const isDark = body.hasAttribute('data-theme');
        
        // Ajouter une classe temporaire pour une animation de transition globale (optionnel)
        body.style.transition = 'background-color 0.8s ease, color 0.8s ease';
        
        setTheme(isDark ? 'light' : 'dark');
        
        // Effet de retour haptique visuel sur le bouton
        themeBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeBtn.style.transform = '';
        }, 150);
    });

    // Ajout d'une interaction subtile sur les cartes (parallax léger)
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `translateY(-15px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
        });
    });
});
