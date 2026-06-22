/* ==========================================================================
   Maya Sree Fashion - Client-Side Interactive Behaviors
   ========================================================================== */

const initializeSite = () => {
    initAnnouncementSlider();
    initHeroCarousel();
    initLiveTickerSimulations();
    initSearchSuggestions();
    initMobileDrawer();
    initFAQAccordions();
    initVideoBrandTabActions();
    initModals();
    initHeaderScrollBehavior();
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSite);
} else {
    initializeSite();
}

/* 11. Header scroll behavior: hide announcement when scrolling down */
function initHeaderScrollBehavior() {
    const announcement = document.querySelector('.announcement-bar');
    const header = document.querySelector('.main-header');
    if (!announcement || !header) return;

    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    let ticking = false;

    const checkScroll = () => {
        const threshold = announcement.offsetHeight || 40;
        if (window.scrollY > threshold) {
            if (!document.body.classList.contains('hide-top')) {
                document.body.classList.add('hide-top');
                // ensure body has correct top padding so content doesn't jump
                document.body.style.paddingTop = header.offsetHeight + 'px';
            }
        } else {
            if (document.body.classList.contains('hide-top')) {
                document.body.classList.remove('hide-top');
                document.body.style.paddingTop = '';
                header.style.position = '';
                header.style.top = '';
            }
        }
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(checkScroll);
            ticking = true;
        }
    }, { passive: true });

    window.addEventListener('load', () => {
        window.scrollTo(0, 0);
        checkScroll();
    });

    // run on DOMContentLoaded to set correct state
    checkScroll();
}

/* 1. Announcement Ticker Auto-rotation */
function initAnnouncementSlider() {
    const slides = document.querySelectorAll('.announcement-slide');
    if (slides.length === 0) return;
    
    let currentIndex = 0;
    
    setInterval(() => {
        slides[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % slides.length;
        slides[currentIndex].classList.add('active');
    }, 4000); // Rotates every 4 seconds
}

/* 2. Hero Slideshow Carousel */
let currentHeroSlide = 0;
let heroInterval;

function initHeroCarousel() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;

    // Set initial auto-rotate
    startHeroTimer();
}

function startHeroTimer() {
    clearInterval(heroInterval);
    heroInterval = setInterval(() => {
        moveSlide(1);
    }, 6000); // Shifts slide every 6 seconds
}

function showHeroSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;

    slides[currentHeroSlide].classList.remove('active');
    
    if (index >= slides.length) {
        currentHeroSlide = 0;
    } else if (index < 0) {
        currentHeroSlide = slides.length - 1;
    } else {
        currentHeroSlide = index;
    }
    
    slides[currentHeroSlide].classList.add('active');
}

function moveSlide(direction) {
    showHeroSlide(currentHeroSlide + direction);
    startHeroTimer(); // reset timer on user manual interaction
}

/* 3. Live Visitor & Order Counter Simulations */
function initLiveTickerSimulations() {
    const visitorEl = document.getElementById('visitorCount');
    const orderEl = document.getElementById('orderCount');
    
    if (!visitorEl || !orderEl) return;
    
    // Periodically update visitor count slightly
    setInterval(() => {
        let currentVisitors = parseInt(visitorEl.innerText);
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2 change
        let nextVisitors = currentVisitors + change;
        
        // Keep visitors within logical bounds (e.g. 15 to 40)
        if (nextVisitors < 15) nextVisitors = 18;
        if (nextVisitors > 40) nextVisitors = 35;
        
        visitorEl.innerText = nextVisitors;
    }, 5000);
    
    // Periodically increment orders count slowly
    setInterval(() => {
        let currentOrders = parseInt(orderEl.innerText);
        // 30% chance to increment order count
        if (Math.random() > 0.7) {
            orderEl.innerText = currentOrders + 1;
            
            // Add a live purchase toast dynamically when order goes up
            triggerDynamicPurchaseToast();
        }
    }, 8000);
}

// Array of mock purchases for dynamic feed
const mockBuyers = [
    { name: "Meenakshi", city: "Trichy", item: "Coimbatore Cotton Saree" },
    { name: "Divya", city: "Salem", item: "Temple Border Silk Saree" },
    { name: "Deepa", city: "Chennai", item: "Kanchipuram Silk Saree" },
    { name: "Sowmya", city: "Coimbatore", item: "Kerala Kasavu Gold Saree" },
    { name: "Abirami", city: "Thanjavur", item: "Girls Pattu Pavadai Set" },
    { name: "Ranjini", city: "Erode", item: "Traditional Cotton Veshti Set" }
];

function triggerDynamicPurchaseToast() {
    const track = document.getElementById('liveActivityTrack');
    if (!track) return;
    
    const randomBuyer = mockBuyers[Math.floor(Math.random() * mockBuyers.length)];
    const randomTime = Math.floor(Math.random() * 3) + 1; // 1-3 mins ago
    
    // Create new activity toast item
    const toast = document.createElement('div');
    toast.className = 'activity-toast';
    toast.innerHTML = `
        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80" alt="Customer" class="toast-avatar">
        <div class="toast-content">
            <strong>${randomBuyer.name} from ${randomBuyer.city}</strong> ordered <span class="toast-highlight">${randomBuyer.item}</span>
            <span class="toast-time">${randomTime} min ago</span>
        </div>
    `;
    
    // Insert at the front of the track
    track.insertBefore(toast, track.firstChild);
    
    // Keep max 8 toasts in the marquee feed to prevent bloating DOM
    if (track.children.length > 8) {
        track.removeChild(track.lastChild);
    }
}

/* 4. Search Bar Auto-suggest dropdown logic */
function initSearchSuggestions() {
    const input = document.getElementById('searchInput');
    const dropdown = document.getElementById('searchSuggestions');
    
    if (!input || !dropdown) return;
    
    // Show suggestions on focus or input
    input.addEventListener('focus', () => {
        dropdown.classList.add('active');
    });
    
    input.addEventListener('input', () => {
        if (input.value.trim().length > 0) {
            dropdown.classList.add('active');
        }
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.classList.remove('active');
        }
    });
    
    // Set search bar text on suggestion item click
    const items = dropdown.querySelectorAll('.suggestion-item');
    items.forEach(item => {
        item.addEventListener('click', () => {
            input.value = item.innerText;
            dropdown.classList.remove('active');
        });
    });
}

/* 5. Mobile Drawer Navigation toggles */
function initMobileDrawer() {
    const drawer = document.getElementById('mobileDrawer');
    const overlay = document.getElementById('drawerOverlay');
    const openBtn = document.getElementById('mobileMenuOpen');
    const closeBtn = document.getElementById('mobileMenuClose');
    
    if (!drawer || !overlay || !openBtn || !closeBtn) return;
    
    // Open drawer
    openBtn.addEventListener('click', () => {
        drawer.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scrolling
    });
    
    // Close drawer function
    const closeDrawer = () => {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = ''; // Unlock background scrolling
    };
    
    closeBtn.addEventListener('click', closeDrawer);
    overlay.addEventListener('click', closeDrawer);
    
    // Mobile Navigation Sub-menu drop-downs
    const dropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const submenu = toggle.nextElementSibling;
            const chevron = toggle.querySelector('i');
            
            if (submenu.style.display === 'block') {
                submenu.style.display = 'none';
                chevron.className = 'fa-solid fa-chevron-down';
            } else {
                submenu.style.display = 'block';
                chevron.className = 'fa-solid fa-chevron-up';
            }
        });
    });
}

/* 6. FAQ Accordion Dropdowns */
function initFAQAccordions() {
    const headers = document.querySelectorAll('.accordion-header');
    
    headers.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all active accordions first for clean visual focus
            document.querySelectorAll('.accordion-item').forEach(acc => {
                acc.classList.remove('active');
            });
            
            // Toggle clicked accordion
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/* 7. Product Showcase Grid Scrolling */
function scrollProducts(direction) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    const scrollAmount = 300; // Scroll width matching card offsets
    grid.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

/* 8. Video Tab interaction inside brand segment */
function initVideoBrandTabActions() {
    const tabs = document.querySelectorAll('.v-tab');
    const playBtn = document.getElementById('videoPlayBtn');
    
    if (tabs.length === 0 || !playBtn) return;
    
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent triggering the full play modal
            
            // Set active states
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Optional: simulate loading different parts of the video by flashing overlay
            const overlay = playBtn.querySelector('.play-overlay');
            overlay.style.backgroundColor = 'rgba(61, 19, 62, 0.7)';
            setTimeout(() => {
                overlay.style.backgroundColor = 'rgba(61, 19, 62, 0.3)';
            }, 300);
        });
    });
}

/* 9. Interactive Modals Management */
function initModals() {
    // Founder Legacy Story Modal
    const storyModal = document.getElementById('storyModal');
    const storyOpenBtn = document.getElementById('btnStoryRead');
    const storyCloseBtn = document.getElementById('storyModalClose');
    
    if (storyModal && storyOpenBtn && storyCloseBtn) {
        storyOpenBtn.addEventListener('click', () => {
            storyModal.classList.add('active');
        });
        
        storyCloseBtn.addEventListener('click', () => {
            storyModal.classList.remove('active');
        });
    }
    
    // Video Player Pop-up Modal
    const videoModal = document.getElementById('videoModal');
    const videoOpenBtn = document.getElementById('videoPlayBtn');
    const watchStoryBtn = document.getElementById('btnWatchStory');
    const videoCloseBtn = document.getElementById('videoModalClose');
    
    const openVideoModal = () => {
        videoModal.classList.add('active');
    };
    
    const closeVideoModal = () => {
        videoModal.classList.remove('active');
    };
    
    if (videoModal && videoCloseBtn) {
        if (videoOpenBtn) videoOpenBtn.addEventListener('click', openVideoModal);
        if (watchStoryBtn) watchStoryBtn.addEventListener('click', openVideoModal);
        videoCloseBtn.addEventListener('click', closeVideoModal);
    }
    
    // Close modal when clicking on dark space surrounding content card
    window.addEventListener('click', (e) => {
        if (e.target === storyModal) {
            storyModal.classList.remove('active');
        }
        if (e.target === videoModal) {
            videoModal.classList.remove('active');
        }
    });
}

/* 10. Mock Cart Add actions with temporary alert toasts */
function addToCartMock(productName, size) {
    // Update badge numbers
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(badge => {
        let currentVal = parseInt(badge.innerText);
        badge.innerText = currentVal + 1;
        
        // Add dynamic scaling bounce animation to the badge
        badge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            badge.style.transform = 'scale(1)';
        }, 300);
    });
    
    // Trigger notification popup on screen corner
    showToastNotification(`Added ${productName} (Size: ${size}) to your Shopping Cart!`);
}

function showToastNotification(message) {
    // Check if toast wrapper already exists
    let wrapper = document.getElementById('toastWrapper');
    if (!wrapper) {
        wrapper = document.createElement('div');
        wrapper.id = 'toastWrapper';
        wrapper.style.position = 'fixed';
        wrapper.style.bottom = '30px';
        wrapper.style.left = '30px';
        wrapper.style.zIndex = '9999';
        wrapper.style.display = 'flex';
        wrapper.style.flexDirection = 'column';
        wrapper.style.gap = '10px';
        document.body.appendChild(wrapper);
    }
    
    const toast = document.createElement('div');
    toast.style.backgroundColor = '#3d133e';
    toast.style.color = '#dfc58a';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '8px';
    toast.style.fontSize = '0.85rem';
    toast.style.fontWeight = '600';
    toast.style.boxShadow = '0 5px 15px rgba(0,0,0,0.15)';
    toast.style.border = '1px solid #c5a059';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="margin-right: 8px; color: #25d366;"></i> ${message}`;
    
    wrapper.appendChild(toast);
    
    // Trigger animation frame entry
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 100);
    
    // Auto-remove notification toast after 3.5 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            wrapper.removeChild(toast);
        }, 300);
    }, 3500);
}
