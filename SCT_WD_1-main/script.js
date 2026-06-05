// Preloader
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
            document.body.classList.remove('loading');
            initAnimations();
        }, 600);
    }, 1000);
});

// AOS Initialization
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Typed.js Animation
const typed = new Typed('#typed', {
    strings: [
        'Your AI Fashion Stylist',
        'Smart Outfit Recommendations',
        'Closet Automation Powered by AI'
    ],
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 2000,
    loop: true,
    cursorChar: '|'
});

// tsParticles Initialization
tsParticles.load("tsparticles", {
    fpsLimit: 60,
    particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: "#6366f1" },
        shape: { type: "circle" },
        opacity: {
            value: 0.2,
            random: true,
        },
        size: {
            value: 2,
            random: true,
        },
        links: {
            enable: true,
            distance: 150,
            color: "#6366f1",
            opacity: 0.1,
            width: 1
        },
        move: {
            enable: true,
            speed: 0.8,
            direction: "none",
            out_mode: "out",
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: { enable: true, mode: "grab" },
            onclick: { enable: true, mode: "push" },
            resize: true
        }
    },
    retina_detect: true
});

// Swiper Initialization
const featuresSwiper = new Swiper('.features-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    },
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    }
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

function initAnimations() {
    // Hero Entrance
    const heroTl = gsap.timeline();
    heroTl.from(".hero-badge", { y: -20, opacity: 0, duration: 0.8 })
          .from(".hero-text h1", { y: 30, opacity: 0, duration: 1 }, "-=0.4")
          .from(".hero-text p", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
          .from(".hero-buttons", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
          .from(".hero-stats", { opacity: 0, duration: 1 }, "-=0.4")
          .from(".hero-image", { x: 50, opacity: 0, duration: 1.2 }, "-=1");

    // Scroll Reveals
    const sections = document.querySelectorAll(".section-padding");
    sections.forEach(section => {
        gsap.from(section, {
            opacity: 0,
            y: 50,
            duration: 1,
            scrollTrigger: {
                trigger: section,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });
}

// Navbar Scroll Effect
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    const scrollTop = document.querySelector(".scroll-top");
    
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    if (window.scrollY > 500) {
        scrollTop.classList.add("visible");
    } else {
        scrollTop.classList.remove("visible");
    }
});

// Scroll to Top
document.querySelector(".scroll-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Mobile Menu
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

// Theme Toggle
const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeBtn.innerHTML = document.body.classList.contains("light-mode") ? "☀️" : "🌙";
});

// Pricing Toggle
const priceToggle = document.getElementById("price-toggle");
const prices = document.querySelectorAll(".price");

priceToggle.addEventListener("change", () => {
    prices.forEach(price => {
        const monthly = parseInt(price.getAttribute("data-monthly"));
        const yearly = parseInt(price.getAttribute("data-yearly"));
        
        let targetValue = priceToggle.checked ? yearly : monthly;
        
        gsap.to(price, {
            duration: 0.5,
            innerHTML: targetValue,
            roundProps: "innerHTML",
            onUpdate: function() {
                price.innerHTML = "₹" + price.innerHTML;
            }
        });
    });
});

// AI Assistant Logic
const chatBubble = document.querySelector(".chat-bubble");
const chatPopup = document.querySelector(".chat-popup");
const chatBody = document.getElementById("chat-body");
const closeChat = document.querySelector(".close-chat");

const botResponses = [
    "Hello! Ready to transform your wardrobe?",
    "I can suggest outfits based on your body type.",
    "Looking for party wear or office attire today?",
    "Scan your clothes to get started!"
];

function addMessage(text, isBot = true) {
    const msg = document.createElement("div");
    msg.className = isBot ? "bot-msg" : "user-msg";
    msg.innerHTML = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
}

chatBubble.addEventListener("click", () => {
    const isVisible = chatPopup.style.display === "flex";
    chatPopup.style.display = isVisible ? "none" : "flex";
    
    if (!isVisible && chatBody.children.length === 0) {
        let i = 0;
        const interval = setInterval(() => {
            addMessage(botResponses[i]);
            i++;
            if (i >= botResponses.length) clearInterval(interval);
        }, 1500);
    }
});

closeChat.addEventListener("click", () => {
    chatPopup.style.display = "none";
});

// Card Mouse Glow Effect
document.querySelectorAll(".glass-card").forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);
    });
});
