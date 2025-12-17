document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // --- 1. Theme Toggle Functionality ---
    const currentTheme = localStorage.getItem('theme') || 'light-mode';
    body.className = currentTheme;

    // Update the sun/moon icon based on the current theme
    function updateThemeIcon() {
        const iconName = body.classList.contains('dark-mode') ? 'moon' : 'sun';
        // Heroicons requires re-rendering/updating the data-heroicons-name attribute
        themeToggle.querySelector('i').setAttribute('data-heroicons-name', iconName);
        // Note: You would need a library or function to re-initialize Heroicons here
        // For simplicity, we assume the icon updates visually based on the CSS/class change.
    }

    updateThemeIcon();

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.replace('light-mode', 'dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        } else {
            body.classList.replace('dark-mode', 'light-mode');
            localStorage.setItem('theme', 'light-mode');
        }
        updateThemeIcon();
    });

    // --- 2. Conceptual Task/Goal Chart Initialization ---
    // (Requires Chart.js library to be included in the HTML)
    
    // function initCharts() {
    //     const ctx = document.getElementById('tasksChart').getContext('2d');
    //     new Chart(ctx, {
    //         type: 'doughnut',
    //         data: {
    //             labels: ['Completed', 'Urgent', 'Today'],
    //             datasets: [{
    //                 data: [5, 3, 4], // Example data from HTML overview
    //                 backgroundColor: ['#14B8A6', '#F97316', '#1E3A8A'],
    //             }]
    //         },
    //         options: {
    //             responsive: true,
    //             // ... more options for professional look
    //         }
    //     });
    // }

    // if (window.Chart) {
    //     initCharts();
    // }

    // --- 3. Animation/Fade-in (Optional) ---
    // Simple fade-in for cards on page load
    document.querySelectorAll('.card').forEach((card, index) => {
        card.style.opacity = 0;
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
            card.style.opacity = 1;
            card.style.transform = 'translateY(0)';
        }, 100 + index * 100); // Stagger the fade-in
    });
});