const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
    });
}, observerOptions);

// Sirf content section blocks ko scroll reveal animation dega
document.querySelectorAll('section:not(#side-drawer) > div').forEach(el => {
    // Check points to make sure drawer wrapper items standard handle se text na ho jayein
    if(!el.closest('#side-drawer')) {
        el.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
        observer.observe(el);
    }
});


// 2. Mobile Responsive Side Drawer Toggle Management
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const sideDrawer = document.getElementById('side-drawer');
const drawerOverlay = document.getElementById('drawer-overlay');
const drawerLinks = document.querySelectorAll('#drawer-content a');

// Open Drawer Panel
function openMobileDrawer(e) {
    if (e) e.preventDefault();
    if (sideDrawer) {
        sideDrawer.classList.add('drawer-active');
        document.body.classList.add('overflow-hidden'); // Background content scroll freeze
    }
}

// Close Drawer Panel
function closeMobileDrawer(e) {
    if (e) e.preventDefault();
    if (sideDrawer) {
        sideDrawer.classList.remove('drawer-active');
        document.body.classList.remove('overflow-hidden');
    }
}

// Event Triggers
if (menuBtn) {
    menuBtn.addEventListener('click', openMobileDrawer);
}
if (closeBtn) {
    closeBtn.addEventListener('click', closeMobileDrawer);
}
if (drawerOverlay) {
    drawerOverlay.addEventListener('click', closeMobileDrawer);
}

// Menu block links automatic click close trigger
drawerLinks.forEach(link => {
    link.addEventListener('click', closeMobileDrawer);
});

 // Simple micro-interaction for the product form
        document.querySelector('form').addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Request Sent!";
            btn.classList.replace('bg-primary', 'bg-tertiary');
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.classList.replace('bg-tertiary', 'bg-primary');
                e.target.reset();
            }, 3000);
        });


            window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('shadow-md');
            header.classList.remove('bg-surface/90');
            header.classList.add('bg-pure-white');
        } else {
            header.classList.remove('shadow-md');
            header.classList.add('bg-surface/90');
            header.classList.remove('bg-pure-white');
        }
    });


    // contact 

      document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = e.target.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.disabled = true;
            btn.innerHTML = 'Sending...';
            
            setTimeout(() => {
                btn.innerHTML = 'Message Sent!';
                btn.classList.replace('bg-primary', 'bg-tertiary-container');
                btn.classList.add('text-on-tertiary-container');
                
                setTimeout(() => {
                    btn.disabled = false;
                    btn.innerHTML = originalText;
                    btn.classList.replace('bg-tertiary-container', 'bg-primary');
                    btn.classList.remove('text-on-tertiary-container');
                    e.target.reset();
                }, 3000);
            }, 1500);
        });

        // Add subtle parallax effect on hero
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero-gradient');
            hero.style.backgroundPositionY = -(scrolled * 0.2) + 'px';
        });