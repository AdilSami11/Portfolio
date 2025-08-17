 gsap.registerPlugin(ScrollTrigger);

  // Contact heading + intro
  gsap.from(".contact-wrapper-text h1", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".contact-wrapper-text h1",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  gsap.from(".contact-wrapper-text p", {
    opacity: 0,
    y: 20,
    stagger: 0.2,
    duration: 0.7,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".contact-wrapper-text p",
      start: "top 90%",
      toggleActions: "play none none none"
    }
  });

  gsap.from(".contact-wrapper-text h3", {
    opacity: 0,
    x: -20,
    stagger: 0.2,
    duration: 0.6,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".contact-wrapper-text h3",
      start: "top 90%",
      toggleActions: "play none none none"
    }
  });

  // Social icons
  gsap.from(".social-links-wrapper i", {
    opacity: 0,
    y: 15,
    stagger: 0.1,
    duration: 0.5,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".social-links-wrapper",
      start: "top 90%",
      toggleActions: "play none none none"
    }
  });

  // Form fields
  gsap.from("#form-wrapper", {
    opacity: 0,
    scale: 0.95,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#form-wrapper",
      start: "top 90%",
      toggleActions: "play none none none"
    }
  });