document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================
       FEATURE 1: THE DARK MODE TOGGLE (State Management)
       ========================================================= */
    // Phase 1: Sensory Receptors (Locate the button via js- prefix) [cite: 116, 201]
    const themeToggleBtn = document.querySelector('.js-theme-toggle');

    // Phase 2: State Initialization [cite: 133]
    // Check if the user previously selected dark mode [cite: 195]
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        document.body.classList.add('is-dark-mode');
    }

    // Wiring the Nerves: Event Listener [cite: 125, 128]
    themeToggleBtn.addEventListener('click', () => {
        // Phase 3: Mutating the DOM (Output) [cite: 167, 198]
        // Leverage classList.toggle() for instant interface updates [cite: 182]
        document.body.classList.toggle('is-dark-mode');

        // Process: Update the state in localStorage [cite: 195]
        if (document.body.classList.contains('is-dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });


    /* =========================================================
        FEATURE 2: DYNAMIC CONTENT UPDATE
       ========================================================= */
    const exploreBtn = document.querySelector('.js-explore-btn');
    const clickCounterDisplay = document.querySelector('.js-click-counter');
    
    let clickCount = 0;

    exploreBtn.addEventListener('click', () => {
        // Process: Calculate the next step [cite: 161]
        clickCount++; 
        
        // Output: Translating logic back into a visible reaction [cite: 168]
        // Utilizing textContent for safe data injection to prevent XSS [cite: 170-172]
        clickCounterDisplay.textContent = `(Clicked ${clickCount}x)`;
    });

});