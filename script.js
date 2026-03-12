const header = document.querySelector("header");
      const navLinks = document.querySelectorAll("header nav a");
      const sections = document.querySelectorAll("section");

      // Navbar background + active link highlight
      window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 50);

        let fromTop = window.scrollY + 70;
        navLinks.forEach((link) => {
          let section = document.querySelector(link.getAttribute("href"));
          if (
            section.offsetTop <= fromTop &&
            section.offsetTop + section.offsetHeight > fromTop
          ) {
            navLinks.forEach((l) => l.classList.remove("active"));
            link.classList.add("active");
          }
        });
      });

      // Back to top button
      const backToTop = document.getElementById("backToTop");
      window.addEventListener("scroll", () => {
        backToTop.style.display = window.scrollY > 300 ? "flex" : "none";
      });
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      // Smooth scroll with fade-in effect on nav click
      navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          const targetId = link.getAttribute("href");
          const targetSection = document.querySelector(targetId);

          sections.forEach((sec) => sec.classList.remove("fade-in"));
          targetSection.classList.add("fade-in");

          window.scrollTo({
            top: targetSection.offsetTop - 50,
            behavior: "smooth",
          });
        });
      });

      // Reveal sections on scroll
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
            }
          });
        },
        { threshold: 0.2 }
      );

      sections.forEach((section) => {
        observer.observe(section);
      });

      // Project Modal Logic
      const modal = document.getElementById("projectModal");
      const modalImg = document.getElementById("modal-img");
      const modalTitle = document.getElementById("modal-title");
      const modalDesc = document.getElementById("modal-desc");
      const modalTech = document.getElementById("modal-tech");
      const modalLink = document.getElementById("modal-link");
      const closeBtn = document.querySelector(".close-btn");

      const projectData = {
        1: {
          img: "./images/background image for ecommerce.png",
          title: "E-commerce Website",
          desc: "A responsive full-stack online store built with React, Node, and MongoDB. Still in progress.",
          tech: ["fab fa-react", "fab fa-node-js", "fab fa-css3-alt"],
          link: "https://luxe-vert.vercel.app/",
        },
        2: {
          img: "./images/Streaming Website.png",
          title: "Trailer Streaming website",
          desc: "A sleek and modern Streaming website showcasing my work and skills.",
          tech: ["fab fa-html5", "fab fa-css3-alt", "fab fa-js"],
          link: "https://javaproject-zeta.vercel.app/",
        },
        3: {
          img: "./images/Cloned Webite.png",
          title: "Digital Ocean",
          desc: "This is a Cloned website, this project was to test my skill at a beginner level",
          tech: ["fab fa-html5", "fab fa-css3-alt"],
          link: "https://myproject-beryl-one.vercel.app/",
        },
        4: {
          img: "./images/weather-app.png",
          title: "Weather-App",
          desc: "This is a weather app that shows the weather of any location searched by the user.",
          tech: ["fab fa-react", "fab fa-css3-alt"],
          link: "https://sky-pulse-nine.vercel.app/",
        },

        5: {
          img: "./images/StreamVerse Pro.png",
          title: "StreamVerse Upgraded",
          desc: "A modern streaming platform built with React, Tailwind and Firebase for seamless user experience.",
          tech: ["fab fa-react", "fab fa-css3-alt", "fas fa-fire"],
          link: "https://stream-verse-five.vercel.app/",
        },

        6: {
          img: "./images/EventManagment.png",
          title: "Event Management System",
          desc: "An Event web app built with React, Tailwind and Firebase that help users to create, post and manage events.",
          tech: ["fab fa-react", "fab fa-css3-alt", "fas fa-fire"],
          link: "http://event-managment-ruby-ten.vercel.app",
        },

        7: {
          img: "./images/port.png",
          title: "Sleek Portfolio",
          desc: "A sleek and modern portfolio website built with HTML, Tailwind and JavaScript to showcase my work and skills.",
          tech: ["fab fa-html5", "fab fa-css3-alt", "fab fa-js"],
          link: "https://e-star-three.vercel.app/",
        },
        8: {
          img: "./images/Mini-Mart.png",
          title: "Mini Mart",
          desc: "A Mini Mart web app built with React, Tailwind and Firebase that help users to buy and sell products.",
          tech: ["fab fa-react", "fab fa-css3-alt", "fas fa-fire"],
          link: "https://mini-mart-kappa.vercel.app/",
        },
      };

      document.querySelectorAll(".open-modal").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-project");
          const project = projectData[id];

          modalImg.src = project.img;
          modalTitle.textContent = project.title;
          modalDesc.textContent = project.desc;
          modalTech.innerHTML = project.tech
            .map((icon) => `<i class="${icon}"></i>`)
            .join(" ");
          modalLink.href = project.link;

          modal.style.display = "flex";
        });
      });

      closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
      });

      window.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.style.display = "none";
        }
      });

      const menuToggle = document.getElementById("menuToggle");
      const navbar = document.getElementById("navbar");

      // Toggle menu open/close
      menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("active");
        navbar.classList.toggle("show");
      });

      // Close menu when a link is clicked
      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          navbar.classList.remove("show");
          menuToggle.classList.remove("active");
        });
      });

      // Navbar background change on scroll

      window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 50);
      });

      // Contact Form Handling with Web3Forms
      const contactForm = document.getElementById("contactForm");
      const submitBtn = document.getElementById("submitBtn");
      const formMessage = document.getElementById("formMessage");
      const btnText = submitBtn.querySelector(".btn-text");
      const btnLoader = submitBtn.querySelector(".btn-loader");

      contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Disable button and show loading state
        submitBtn.disabled = true;
        btnText.style.display = "none";
        btnLoader.style.display = "inline-block";

        // Remove previous messages
        formMessage.className = "form-message";
        formMessage.textContent = "";

        try {
          // Send form data to Web3Forms
          const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: new FormData(contactForm),
          });

          const data = await response.json();

          if (data.success) {
            // Get form data for WhatsApp message
            const formData = new FormData(contactForm);
            const name = formData.get("name");
            const email = formData.get("email");
            const message = formData.get("message");

            // Success message
            formMessage.classList.add("success");
            formMessage.innerHTML = `
              ✓ Message sent successfully!<br>
              <small>Email sent to oluwaseunabass267@gmail.com</small>
            `;

            // Reset form
            contactForm.reset();

            // Send WhatsApp notification after 1 second
            setTimeout(() => {
              const whatsappMessage = encodeURIComponent(
                `Hi Dev King,\n\nI sent you a message through your portfolio:\n\nName: ${name}\nEmail: ${email}\n\nMessage: ${message}`
              );
              const whatsappUrl = `https://wa.me/2347079292865?text=${whatsappMessage}`;
              window.open(whatsappUrl, "_blank");
            }, 1000);

            // Show success message for 7 seconds
            setTimeout(() => {
              formMessage.className = "form-message";
              formMessage.textContent = "";
            }, 7000);
          } else {
            throw new Error("Form submission failed");
          }
        } catch (error) {
          // Error message
          formMessage.classList.add("error");
          formMessage.textContent =
            "✗ Failed to send message. Please try again later.";
          console.error("Form error:", error);
        } finally {
          // Re-enable button and hide loading state
          submitBtn.disabled = false;
          btnText.style.display = "inline";
          btnLoader.style.display = "none";
        }
      });