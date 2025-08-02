// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for anchor links
    initSmoothScrolling();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize back to top button
    initBackToTop();
    
    // Initialize dark mode toggle
    initDarkModeToggle();
    
    // Initialize typing animation
    initTypingAnimation();
    
    // Initialize skill bars animation
    initSkillBars();
});

// Smooth scrolling for navigation
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll animations for sections
function initScrollAnimations() {
    const sections = document.querySelectorAll('section');
    const projects = document.querySelectorAll('.project');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.classList.add('fade-out');
        observer.observe(section);
    });
    
    projects.forEach(project => {
        project.classList.add('fade-out');
        observer.observe(project);
    });
}

// Back to top button
function initBackToTop() {
    // Create back to top button
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '↑';
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTop);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    // Scroll to top when clicked
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Dark mode toggle
function initDarkModeToggle() {
    // Create dark mode toggle button
    const toggleButton = document.createElement('button');
    toggleButton.innerHTML = '🌙';
    toggleButton.className = 'dark-mode-toggle';
    toggleButton.setAttribute('aria-label', 'Toggle dark mode');
    document.body.appendChild(toggleButton);
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.body.classList.toggle('dark-mode', savedTheme === 'dark');
        toggleButton.innerHTML = savedTheme === 'dark' ? '☀️' : '🌙';
    }
    
    // Toggle dark mode
    toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        toggleButton.innerHTML = isDark ? '☀️' : '🌙';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

// Typing animation for the header
function initTypingAnimation() {
    const title = document.querySelector('header h1');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        title.style.borderRight = '2px solid';
        title.style.animation = 'blink-caret 1s step-end infinite';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    title.style.borderRight = 'none';
                    title.style.animation = 'none';
                }, 1000);
            }
        };
        
        setTimeout(typeWriter, 500);
    }
}

// Animated skill bars
function initSkillBars() {
    const skillsSection = document.querySelector('#skills');
    if (!skillsSection) return;
    
    const skills = [
        { name: 'Java', level: 95 },
        { name: 'Spring Boot', level: 92 },
        { name: 'Microservices', level: 88 },
        { name: 'Banking Domain', level: 85 },
        { name: 'Oracle Database', level: 82 },
        { name: 'Azure Cloud', level: 80 },
        { name: 'Kafka', level: 78 },
        { name: 'API Development', level: 90 },
        { name: 'System Architecture', level: 85 },
        { name: 'JavaScript', level: 75 }
    ];
    
    // Create skill bars container
    const skillBarsContainer = document.createElement('div');
    skillBarsContainer.className = 'skill-bars';
    skillBarsContainer.innerHTML = '<h3>Key Skills Proficiency</h3>';
    
    skills.forEach(skill => {
        const skillBar = document.createElement('div');
        skillBar.className = 'skill-bar';
        skillBar.innerHTML = `
            <div class="skill-info">
                <span class="skill-name">${skill.name}</span>
                <span class="skill-percentage">${skill.level}%</span>
            </div>
            <div class="skill-progress">
                <div class="skill-fill" data-level="${skill.level}"></div>
            </div>
        `;
        skillBarsContainer.appendChild(skillBar);
    });
    
    skillsSection.appendChild(skillBarsContainer);
    
    // Animate skill bars when they come into view
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillFills = entry.target.querySelectorAll('.skill-fill');
                skillFills.forEach(fill => {
                    const level = fill.getAttribute('data-level');
                    setTimeout(() => {
                        fill.style.width = level + '%';
                    }, 200);
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillObserver.observe(skillBarsContainer);
}

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});
