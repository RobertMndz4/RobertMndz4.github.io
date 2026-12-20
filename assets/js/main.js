// Main navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile menu toggle (if you add one later)
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function() {
            const nav = document.querySelector('nav ul');
            nav.classList.toggle('active');
        });
    }

    // Add active class to current navigation item
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav ul li a').forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop() || 'index.html';
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });

    // Project page specific functionality
    if (window.location.pathname.includes('projects/')) {
        // Add any project-specific JavaScript here
        console.log('Project page loaded');
    }
});

// Function to handle Power BI dashboard embedding
function embedPowerBIDashboard() {
    // This would be replaced with actual Power BI embedding code
    console.log('Power BI dashboard embedded');
}

// Initialize any additional components
document.addEventListener('DOMContentLoaded', embedPowerBIDashboard);


// Business Case: lógica reutilizable para todas las tarjetas con ventana modal.
document.addEventListener('DOMContentLoaded', function() {
    const openButtons = document.querySelectorAll('.project-buttons button[aria-controls]');

    openButtons.forEach(function(openButton) {
        const dialog = document.getElementById(openButton.getAttribute('aria-controls'));
        if (!dialog || !dialog.classList.contains('financial-case-modal')) return;

        const closeButton = dialog.querySelector('.financial-case-close');
        if (!closeButton) return;

        openButton.addEventListener('click', function() {
            if (dialog.open) return;
            dialog.showModal();
            document.body.classList.add('financial-case-open');
        });

        closeButton.addEventListener('click', function() {
            dialog.close();
        });

        // Cerrar cuando se hace clic fuera de la ventana.
        dialog.addEventListener('click', function(event) {
            if (event.target !== dialog) return;

            const bounds = dialog.getBoundingClientRect();
            const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
                            event.clientY < bounds.top || event.clientY > bounds.bottom;
            if (outside) dialog.close();
        });

        // También se ejecuta al cerrar con la tecla Escape.
        dialog.addEventListener('close', function() {
            document.body.classList.remove('financial-case-open');
            openButton.focus({ preventScroll: true });
        });
    });
});
