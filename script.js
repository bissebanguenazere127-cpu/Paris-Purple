document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        
        // Quick visual toggle for hamburger lines
        const lines = hamburger.children;
        lines[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
        lines[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
        lines[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(5px, -5px)' : 'none';

    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            resetHamburger();
        });
    });

    function resetHamburger() {
        const lines = hamburger.children;
        lines[0].style.transform = 'none';
        lines[1].style.opacity = '1';
        lines[2].style.transform = 'none';
        l
    }

    // 2. Interactive Form Validation and Submission Handling
    const bookingForm = document.getElementById('bookingForm');
    const formFeedback = document.getElementById('formFeedback');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Input Data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const service = document.getElementById('service-select').value;
        const date = document.getElementById('date').value;

        // Basic verification
        if (!name || !email || !service || !date) {
            showFeedback('Please fill in all details.', 'error');
            return;
        }

        // Simulate successful APIs trigger
        showFeedback(`Thank you, ${name}! Your request for luxury care has been registered. We will email you shortly to confirm your slot.`, 'success');
        
        // Reset form
        bookingForm.reset();
    });

    function showFeedback(message, status) {
        formFeedback.innerText = message;
        formFeedback.className = `form-feedback ${status}`;
        
        // Automatically hide feedback after 6 seconds
        setTimeout(() => {
            formFeedback.className = 'form-feedback hidden';
        }, 6000);

    }

    // 3. Highlight Dynamic Nav Links on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });
});

