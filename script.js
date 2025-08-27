// Scroll-triggered animations
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.content-section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
});

// Smooth scroll for anchor links (only for real internal links)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href.length > 1) { // Only prevent default for real internal links
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
}); 

// Animate skill bars when Skills section is visible
function animateSkillBars() {
    const skillsSection = document.querySelector('.skills-grid');
    if (!skillsSection) return;
    const bars = skillsSection.querySelectorAll('.skill-bar-fill');
    bars.forEach(bar => {
        const targetWidth = bar.getAttribute('style').match(/width:([0-9]+)%/);
        bar.style.width = '0';
        bar.classList.remove('animate-skills');
        if (targetWidth) {
            setTimeout(() => {
                bar.classList.add('animate-skills');
                bar.style.width = targetWidth[1] + '%';
            }, 200);
        }
    });
}

// Intersection Observer for skills animation
const skillsSection = document.querySelector('.skills-grid');
if (skillsSection) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    observer.observe(skillsSection);
}