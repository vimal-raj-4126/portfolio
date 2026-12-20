// ========================================
// VIMAL RAJ PORTFOLIO - JAVASCRIPT
// PREMIUM ANIMATION EFFECTS
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. TYPING ANIMATION

    const titles = [
        "Full Stack Developer",
        "Python Developer",
        "Web Designer",
        "Frontend Developer"
    ];

    const titleElement = document.querySelector(".hero-title");

    let titleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeAnimation() {

        if (!titleElement) return;

        const currentTitle = titles[titleIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        titleElement.textContent = currentTitle.substring(0, charIndex);

        let speed = deleting ? 45 : 90;

        if (!deleting && charIndex === currentTitle.length) {
            speed = 1500;
            deleting = true;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            speed = 400;
        }

        setTimeout(typeAnimation, speed);
    }

    setTimeout(typeAnimation, 1800);


    // 2. CUSTOM MOUSE GLOW

    const cursorGlow = document.createElement("div");

    cursorGlow.className = "cursor-glow";

    document.body.appendChild(cursorGlow);

    document.addEventListener("mousemove", (event) => {

        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";

    });


    // 3. MOUSE PARALLAX EFFECT

    const heroImage = document.querySelector(".hero-image");

    document.addEventListener("mousemove", (event) => {

        if (!heroImage || window.innerWidth < 769) return;

        const x = (window.innerWidth / 2 - event.clientX) / 45;
        const y = (window.innerHeight / 2 - event.clientY) / 45;

        heroImage.style.transform =
            `translate(${x}px, ${y}px)`;

    });

    document.addEventListener("mouseleave", () => {

        if (heroImage) {
            heroImage.style.transform = "translate(0, 0)";
        }

    });


    // 4. ANIMATED STATISTICS COUNTER

    const statNumbers = document.querySelectorAll(".stat-item h2");

    function animateCounter(element) {

        const finalValue = parseInt(element.textContent);

        if (isNaN(finalValue)) return;

        let currentValue = 0;

        const increment = Math.max(1, Math.ceil(finalValue / 50));

        const counter = setInterval(() => {

            currentValue += increment;

            if (currentValue >= finalValue) {

                currentValue = finalValue;

                clearInterval(counter);

            }

            element.textContent = currentValue + "+";

        }, 35);

    }

    const statsObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                statsObserver.unobserve(entry.target);

            }

        });

    }, { threshold: 0.5 });

    statNumbers.forEach(number => {

        statsObserver.observe(number);

    });


    // 5. NAVBAR ACTIVE LINK

    const navLinks = document.querySelectorAll(".navbar nav a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });


    // 6. BUTTON RIPPLE EFFECT

    const buttons = document.querySelectorAll(
        ".primary-btn, .secondary-btn, .nav-btn"
    );

    buttons.forEach(button => {

        button.addEventListener("click", function(event) {

            const ripple = document.createElement("span");

            ripple.className = "button-ripple";

            const rect = this.getBoundingClientRect();

            ripple.style.left = (event.clientX - rect.left) + "px";
            ripple.style.top = (event.clientY - rect.top) + "px";

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);

        });

    });


    // 7. SMOOTH SCROLL

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(event) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // 8. PAGE LOAD ANIMATION

    document.body.classList.add("page-loaded");


    console.log("🔥 Vimal Raj Portfolio Loaded Successfully!");

});