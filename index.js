// Wait for DOM to fully load
document.addEventListener("DOMContentLoaded", function () {
  // Initialize Lucide icons
  lucide.createIcons();

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Adjust for fixed header
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });

        // Update URL hash without scrolling
        history.pushState(null, null, targetId);
      }
    });
  });

  // View Projects button scroll
  const viewProjectsBtn = document.querySelector(".btn-primary:first-of-type");
  if (viewProjectsBtn) {
    viewProjectsBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const projectsSection = document.querySelector(".featured-projects");
      if (projectsSection) {
        const offsetTop = projectsSection.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  }

  // Contact Me button scroll
  const contactBtn = document.querySelector(".btn-primary:last-of-type");
  if (contactBtn) {
    contactBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const contactSection = document.querySelector(".contact-section");
      if (contactSection) {
        const offsetTop = contactSection.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  }

  // Project card hover effects
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });

    // Click to expand project details (optional)
    card.addEventListener("click", function (e) {
      if (e.target.tagName !== "A") {
        const link = this.querySelector("a");
        if (link) {
          // You can add a modal or expand the card here
          console.log("Project clicked:", this.querySelector("h2").textContent);
        }
      }
    });
  });

  // Form validation and submission
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const messageInput = document.getElementById("message");

      let isValid = true;

      // Simple validation
      if (!nameInput.value.trim()) {
        showError(nameInput, "Name is required");
        isValid = false;
      } else {
        clearError(nameInput);
      }

      if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
        showError(emailInput, "Please enter a valid email");
        isValid = false;
      } else {
        clearError(emailInput);
      }

      if (!messageInput.value.trim()) {
        showError(messageInput, "Message is required");
        isValid = false;
      } else {
        clearError(messageInput);
      }

      if (isValid) {
        // Simulate form submission
        const submitBtn = contactForm.querySelector(".send-message-btn");
        const originalText = submitBtn.textContent;

        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
          alert("Thank you for your message! I'll get back to you soon.");
          contactForm.reset();
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 1500);
      }
    });
  }

  // Email validation function
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Error display functions
  function showError(input, message) {
    const formGroup = input.closest(".form-group");
    let errorElement = formGroup.querySelector(".error-message");

    if (!errorElement) {
      errorElement = document.createElement("p");
      errorElement.className = "error-message";
      errorElement.style.color = "#ef4444";
      errorElement.style.fontSize = "0.875rem";
      errorElement.style.marginTop = "0.5rem";
      formGroup.appendChild(errorElement);
    }

    errorElement.textContent = message;
    input.style.borderColor = "#ef4444";
  }

  function clearError(input) {
    const formGroup = input.closest(".form-group");
    const errorElement = formGroup.querySelector(".error-message");

    if (errorElement) {
      errorElement.remove();
    }

    input.style.borderColor = "#e5e7eb";
  }

  // Navbar scroll effect
  let lastScrollY = window.scrollY;
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", function () {
    // Hide navbar on scroll down, show on scroll up
    if (window.scrollY > lastScrollY && window.scrollY > 200) {
      navbar.style.transform = "translateY(-100%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }

    lastScrollY = window.scrollY;

    // Add shadow when scrolled
    if (window.scrollY > 10) {
      navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
    } else {
      navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
    }

    // Active section highlighting
    highlightActiveSection();
  });

  // Active section highlighting
  function highlightActiveSection() {
    const sections = document.querySelectorAll("section, header");
    const navLinks = document.querySelectorAll(".nav-links a");

    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop - 100 &&
        window.scrollY < sectionTop + sectionHeight - 100
      ) {
        currentSection = section.getAttribute("id") || "landing-section";
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (
        link.getAttribute("href") === `#${currentSection}` ||
        (currentSection === "landing-section" &&
          link.getAttribute("href") === "#home")
      ) {
        link.classList.add("active");
      }
    });
  }

  // Add active class style
  const style = document.createElement("style");
  style.textContent = `
        .nav-links a.active {
            color: var(--primary-color) !important;
            font-weight: 600;
        }
        
        .error-message {
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 0.5rem;
        }
    `;
  document.head.appendChild(style);

  // Initialize active section on load
  highlightActiveSection();

  // Skills animation
  const skills = document.querySelectorAll(".skills li");
  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  skills.forEach((skill) => {
    skill.style.opacity = "0";
    skill.style.transform = "translateY(20px)";
    skill.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(skill);
  });

  // Project card animation
  const projectObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }, index * 200);
      }
    });
  }, observerOptions);

  projectCards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    projectObserver.observe(card);
  });

  // Typewriter effect for intro text (optional)
  function initTypewriter() {
    const introText = document.querySelector(".intro-text h1");
    if (introText) {
      const originalText = introText.textContent;
      introText.textContent = "";
      let i = 0;
      // console.log(originalText.length);

      function typeWriter() {
        // console.log(i);
        if (i < originalText.length) {
          introText.textContent += originalText.charAt(i);
          i++;
          setTimeout(typeWriter, 100);
        }
      }

      // Start typing when section is in view
      const introObserver = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          typeWriter();
          introObserver.disconnect();
        }
      });

      introObserver.observe(document.querySelector("#landing-section"));

      // Reverse typing when section is out of view
      if (originalText.length === i) {
        reverseTypewriter();
      }
    }
  }

  function reverseTypewriter() {
    const introText = document.querySelector(".intro-text h1");
    if (introText) {
      const originalText = introText.textContent;
      let i = originalText.length - 1;
      console.log(originalText);
      function eraseWriter() {
        console.log(i);
        if (i >= 0) {
          introText.textContent = originalText.substring(0, i);
          i--;
          setTimeout(eraseWriter, 100);
        }
        if (i == -1) {
          initTypewriter();
          console.log("done");
        }
      }

      // Start erasing when section is out of view
      const introObserver = new IntersectionObserver(function (entries) {
        console.log(entries[0]);
        if (entries[0].isIntersecting) {
          eraseWriter();
          introObserver.disconnect();
        }
      });

      introObserver.observe(document.querySelector("#landing-section"));
    }
  }

  // Uncomment the line below to enable typewriter effect
  // initTypewriter();
  reverseTypewriter();
});
