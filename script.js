document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations on Scroll
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach(element => {
            const revealTop = element.getBoundingClientRect().top;
            
            if (revealTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    };

    // Initial check
    revealOnScroll();
    
    // Add scroll listener
    window.addEventListener('scroll', revealOnScroll);

    // Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetHeader = document.querySelector(targetId);
            
            if (targetHeader) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetHeader.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                document.querySelector('.nav-links').style.display = 'none';
            }
        });
    });

    // Mobile Menu Toggle (Basic implementation)
    const menuBtn = document.querySelector('.menu-btn');
    const navList = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            if (navList.style.display === 'flex') {
                navList.style.display = 'none';
            } else {
                navList.style.display = 'flex';
                navList.style.flexDirection = 'column';
                navList.style.position = 'absolute';
                navList.style.top = 'var(--header-height)';
                navList.style.left = '0';
                navList.style.width = '100%';
                navList.style.background = 'rgba(18, 18, 18, 0.95)';
                navList.style.padding = '1rem 2rem';
                navList.style.borderBottom = '1px solid var(--card-border)';
                navList.style.gap = '1.5rem';
                navList.style.alignItems = 'center';
            }
        });
    }

    // Contact Form Submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = {
                name: contactForm.querySelector('input[type="text"]').value,
                email: contactForm.querySelector('input[type="email"]').value,
                message: contactForm.querySelector('textarea').value
            };

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (response.ok) {
                    alert('Thank you for your message, Prithvika will get back to you soon!');
                    contactForm.reset();
                } else {
                    alert('Oops! Something went wrong. ' + result.error);
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                alert('Oops! Something went wrong. Please try again later.');
            }
        });
    }
});
