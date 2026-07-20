document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. NAVIGATION EFFETS AU SCROLL & LIENS ACTIFS
       ========================================================================== */
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Effet opacité sur la navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Gestion du lien actif en fonction de la section visible à l'écran
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSectionId)) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       2. RECONNAISSANCE MOBILE (MENU BURGER)
       ========================================================================== */
    const menuToggle = document.querySelector('.menu-toggle');
    const navContainer = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navContainer.classList.toggle('open');
        const icon = menuToggle.querySelector('i');
        // Toggle l'icône entre barres et croix
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
    });

    // Ferme le menu mobile dès qu'on clique sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navContainer.classList.remove('open');
            const icon = menuToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-xmark');
        });
    });

    /* ==========================================================================
       3. SYSTÈME DE FILTRE DE LA CARTE / MENU
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Retirer la classe active de tous les boutons et l'ajouter au cliqué
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            menuCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === category) {
                    card.classList.remove('hidden');
                    // Petite animation d'apparition douce
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    /* ==========================================================================
       4. GESTION DE LA VALIDATION DU FORMULAIRE DE RÉSERVATION
       ========================================================================== */
    const reservationForm = document.getElementById('resto-form');
    const successMessage = document.getElementById('form-success');

    // Mettre la date minimale du sélecteur à aujourd'hui
    const dateInput = document.getElementById('date');
    if(dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Bloque le rechargement de la page pour simuler une requête AJAX

        // Récupération théorique des données
        const bookingData = {
            name: document.getElementById('name').value,
            guests: document.getElementById('guests').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value
        };

        // Simulation d'un envoi vers une API/Serveur
        console.log('Réservation reçue :', bookingData);

        // Transition d'interface visuelle
        reservationForm.style.display = 'none';
        successMessage.style.display = 'block';

        // Optionnel : réinitialiser après 5 secondes pour pouvoir soumettre à nouveau
        setTimeout(() => {
            reservationForm.reset();
            reservationForm.style.display = 'block';
            successMessage.style.display = 'none';
        }, 6000);
    });
});