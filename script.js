document.addEventListener('DOMContentLoaded', () => {
    // Tooltip Logic for Mobile/Touch
    const tooltipWrapper = document.querySelector('.tooltip-wrapper');
    if (tooltipWrapper) {
        tooltipWrapper.addEventListener('click', (e) => {
            // On mobile, tap to show logic
            // We can toggle a class 'active'
            tooltipWrapper.classList.toggle('active');
            
            // Prevent default if it's a link inside, but here the wrapper wraps the button/link
            // If the user clicks the link itself, navigation happens.
            // If they click the wrapper (not the link), toggle.
        });
    }

    // Letter Scroll Animations
    const letterParagraphs = document.querySelectorAll('.letter-content p');
    if (letterParagraphs.length > 0) {
        const observerOptions = {
            root: document.querySelector('.letter-content'), // Observe within the scroll container
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Reveal once
                }
            });
        }, observerOptions);

        letterParagraphs.forEach(p => observer.observe(p));
        
        // Trigger for initial visible items immediately in case observer lags or is already in view
        // Actually observer works fine on load too.
    }
    
    // Simple sparkle generator for card page
    const cardContainer = document.querySelector('.bg-animate-container');
    if (cardContainer) {
        setInterval(() => {
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkles');
            sparkle.innerHTML = '✨';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDuration = (Math.random() * 1 + 1) + 's';
            cardContainer.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 2000);
        }, 500);
    }
});
