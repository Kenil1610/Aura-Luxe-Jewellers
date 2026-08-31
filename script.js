/* ==========================================================================
   AURA LUXE JEWELLERS - INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Sticky Navbar & Active Navigation Highlight --- */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky class
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlight based on scroll position
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    /* --- 2. Mobile Menu Toggle --- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-links');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close mobile menu on clicking link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                if (mobileToggle.querySelector('i')) {
                    mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
                }
            });
        });
    }

    /* --- 3. Testimonial Carousel Slider --- */
    const sliderTrack = document.getElementById('slider-track');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const reviewCards = document.querySelectorAll('.review-card');

    let currentIndex = 0;

    function getCardsPerView() {
        const width = window.innerWidth;
        if (width <= 600) return 1;
        if (width <= 900) return 2;
        if (width <= 1200) return 3;
        return 4;
    }

    function updateSlider() {
        if (!sliderTrack || reviewCards.length === 0) return;
        const cardsPerView = getCardsPerView();
        const maxIndex = Math.max(0, reviewCards.length - cardsPerView);
        
        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;

        const cardWidth = reviewCards[0].offsetWidth + 20; // 20px gap
        sliderTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            const cardsPerView = getCardsPerView();
            const maxIndex = Math.max(0, reviewCards.length - cardsPerView);
            if (currentIndex < maxIndex) {
                currentIndex++;
            } else {
                currentIndex = 0; // Loop back
            }
            updateSlider();
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                const cardsPerView = getCardsPerView();
                currentIndex = Math.max(0, reviewCards.length - cardsPerView);
            }
            updateSlider();
        });

        // Auto slide every 6 seconds
        setInterval(() => {
            const cardsPerView = getCardsPerView();
            const maxIndex = Math.max(0, reviewCards.length - cardsPerView);
            currentIndex = (currentIndex >= maxIndex) ? 0 : currentIndex + 1;
            updateSlider();
        }, 6000);

        window.addEventListener('resize', updateSlider);
    }

});

/* --- 4. Lightbox Modal Functions --- */
function openLightbox(imgSrc, titleText) {
    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('lightbox-img');
    const modalTitle = document.getElementById('lightbox-title');

    if (modal && modalImg && modalTitle) {
        modalImg.src = imgSrc;
        modalTitle.textContent = titleText || 'Aura Luxe Jewellers Collection';
        modal.classList.add('active');
    }
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

/* --- 5. Custom Jewellery Enquiry Modal --- */
function openEnquireModal() {
    const modal = document.getElementById('enquire-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeEnquireModal() {
    const modal = document.getElementById('enquire-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function handleEnquirySubmit(e) {
    e.preventDefault();
    const name = document.getElementById('enq-name').value;
    alert(`Thank you, ${name}! Your custom jewellery enquiry has been submitted. Our team will contact you shortly.`);
    closeEnquireModal();
    e.target.reset();
}

/* --- 6. Our Story Heritage Modal --- */
function openStoryModal(e) {
    e.preventDefault();
    const modal = document.getElementById('story-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeStoryModal() {
    const modal = document.getElementById('story-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

/* --- 7. Newsletter Subscription Handler --- */
function handleSubscribe(e) {
    e.preventDefault();
    const email = document.getElementById('news-email').value;
    alert(`Thank you for subscribing with ${email}! You will now receive exclusive updates and offers from Aura Luxe Jewellers.`);
    e.target.reset();
}

/* Close Modals when clicking outside content */
window.addEventListener('click', (e) => {
    const lightboxModal = document.getElementById('lightbox-modal');
    const enquireModal = document.getElementById('enquire-modal');
    const storyModal = document.getElementById('story-modal');

    if (e.target === lightboxModal) closeLightbox();
    if (e.target === enquireModal) closeEnquireModal();
    if (e.target === storyModal) closeStoryModal();
});
