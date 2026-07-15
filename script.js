/**
 * Muhammad Mujasim Amir | Portfolio JavaScript
 * Implementation of typing effect, intersection animations, responsive navigation, and form feedback.
 */

document.addEventListener("DOMContentLoaded", () => {
  // ---------------------------------------------------------
  // 1. Dynamic CSS Injection for JS-specific animations
  // ---------------------------------------------------------
  const styleInject = document.createElement('style');
  styleInject.innerHTML = `
    /* Active navigation indicator */
    .nav-links a.active-nav {
      color: var(--primary) !important;
      font-weight: 600;
      border-bottom: 2px solid var(--primary);
      padding-bottom: 2px;
    }
    
    /* Scroll to Top layout configuration */
    #scrollTop {
      display: none; 
      align-items: center; 
      justify-content: center;
      transition: all 0.3s ease;
      color: #081018;
      box-shadow: 0 4px 15px rgba(56, 189, 248, 0.4);
    }
    #scrollTop:hover {
      transform: translateY(-4px);
      filter: brightness(1.1);
    }

    /* Mobile Nav Overlay styling */
    .mobile-menu-active {
      display: flex !important;
      flex-direction: column;
      position: absolute;
      top: 100%;
      left: 0;
      width: 100%;
      background: rgba(11, 17, 32, 0.98) !important;
      backdrop-filter: blur(15px);
      padding: 30px 20px !important;
      gap: 20px;
      text-align: center;
      border-bottom: 1px solid var(--border);
      animation: slideDown 0.30s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }

    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-15px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(styleInject);

  // ---------------------------------------------------------
  // 2. Preloader Removal
  // ---------------------------------------------------------
  const loader = document.getElementById("loader");
  if (loader) {
    window.addEventListener("load", () => {
      loader.style.transition = "opacity 0.4s ease";
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.style.display = "none";
      }, 400);
    });
    
    // Safety fallback in case window load event already fired or takes too long
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => loader.style.display = "none", 400);
    }, 2500);
  }

  // ---------------------------------------------------------
  // 3. Typwriter Effect
  // ---------------------------------------------------------
  const typingSpan = document.querySelector(".typing");
  if (typingSpan) {
    const roles = [
      "BS Artificial Intelligence Student",
      "Machine Learning Enthusiast",
      "C++ & Python Developer",
      "Creative Problem Solver"
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentRole = roles[roleIdx];

      if (isDeleting) {
        typingSpan.textContent = currentRole.substring(0, charIdx - 1);
        charIdx--;
      } else {
        typingSpan.textContent = currentRole.substring(0, charIdx + 1);
        charIdx++;
      }

      let speed = isDeleting ? 40 : 80;

      if (!isDeleting && charIdx === currentRole.length) {
        speed = 1500; // Pause at completion
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        speed = 500; // Small pause before writing next role
      }

      setTimeout(typeEffect, speed);
    }
    // Start typing effect
    setTimeout(typeEffect, 800);
  }

  // ---------------------------------------------------------
  // 4. Responsive Mobile Navigation Toggle
  // ---------------------------------------------------------
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");
  const menuIcon = menuBtn ? menuBtn.querySelector("i") : null;

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpened = navLinks.classList.toggle("mobile-menu-active");
      
      if (menuIcon) {
        if (isOpened) {
          menuIcon.className = "fas fa-times"; // Toggle to close icon
        } else {
          menuIcon.className = "fas fa-bars";  // Toggle back to list icon
        }
      }
    });

    // Close mobile nav overlay on clicking any navigation option
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        if (navLinks.classList.contains("mobile-menu-active")) {
          navLinks.classList.remove("mobile-menu-active");
          if (menuIcon) menuIcon.className = "fas fa-bars";
        }
      });
    });
  }

  // ---------------------------------------------------------
  // 5. Active Link Highlight (Scrollspy) & Sticky Header
  // ---------------------------------------------------------
  const header = document.querySelector("header");
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll(".nav-links a");
  const scrollTopBtn = document.getElementById("scrollTop");

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY;

    // Sticky Header effect on scroll
    if (scrollPos > 50) {
      header.style.background = "rgba(7, 11, 22, 0.95)";
      header.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.3)";
    } else {
      header.style.background = "rgba(0, 0, 0, .3)";
      header.style.boxShadow = "none";
    }

    // Toggle scroll-to-top button visibility
    if (scrollPos > 400) {
      scrollTopBtn.style.display = "flex";
    } else {
      scrollTopBtn.style.display = "none";
    }

    // Scrollspy active class toggler
    let activeSectionId = "";
    sections.forEach(section => {
      const sectionOffset = section.offsetTop - 120;
      if (scrollPos >= sectionOffset) {
        activeSectionId = section.getAttribute("id");
      }
    });

    navItems.forEach(item => {
      item.classList.remove("active-nav");
      if (item.getAttribute("href").slice(1) === activeSectionId) {
        item.classList.add("active-nav");
      }
    });
  });

  // Scroll back to top logic
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // ---------------------------------------------------------
  // 6. Dynamic Skills Progress Animation (Intersection Observer)
  // ---------------------------------------------------------
  const skillsSection = document.getElementById("skills");
  const skillSpans = document.querySelectorAll(".progress span");

  if (skillsSection && skillSpans.length > 0) {
    const fillSkills = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillSpans.forEach(span => {
            const progressWidth = span.getAttribute("data-width") || "0%";
            span.style.width = progressWidth;
          });
          // Unobserve once animation is complete
          observer.unobserve(entry.target);
        }
      });
    };

    const skillObserver = new IntersectionObserver(fillSkills, {
      threshold: 0.15
    });

    skillObserver.observe(skillsSection);
  }

  // ---------------------------------------------------------
  // 7. Dynamic Form Validation & Feedback
  // ---------------------------------------------------------
  const contactForm = document.querySelector("#contact form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault(); // Prevent hard refresh/navigation

      const nameInput = contactForm.querySelector('input[type="text"]');
      const emailInput = contactForm.querySelector('input[type="email"]');
      const msgInput = contactForm.querySelector('textarea');
      const submitBtn = contactForm.querySelector('button');

      if (nameInput.value.trim() === "" || emailInput.value.trim() === "" || msgInput.value.trim() === "") {
        alert("Please fill in all the contact fields.");
        return;
      }

      // Visual feedback on button during submission
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;

      setTimeout(() => {
        alert(`Thank you, ${nameInput.value.trim()}! Your message has been received successfully.`);
        
        // Clear inputs and reset button state
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1200);
    });
  }
});