 gsap.registerPlugin(ScrollTrigger);

  gsap.from(".navbar-wrapper", {
    scrollTrigger: {
      trigger: ".navbar-wrapper",
      start: "top top",       // when navbar reaches top of viewport
      toggleActions: "play none none none"
    },
    y: -50,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
  });

  gsap.registerPlugin(ScrollTrigger);

  // Timeline animation for main content
  const tlMain = gsap.timeline({
    scrollTrigger: {
      trigger: ".main-contant-wrapper",
      start: "top 80%", // when 20% of section is visible
      toggleActions: "play none none none"
    },
    defaults: { ease: "power2.out", duration: 1 }
  });

  tlMain
    .from(".img-frame-cicle", {
      opacity: 0,
      scale: 0.8
    })
    .from(".about-me-wrapper h1", {
      opacity: 0,
      x: 40
    }, "-=0.5")
    .from(".about-me-wrapper h3", {
      opacity: 0,
      x: 40
    }, "-=0.5")
    .from(".about-me-wrapper p", {
      opacity: 0,
      x: 40
    }, "-=0.3")
    .from(".links-circle-wrapper div", {
      opacity: 0,
      y: 20,
      stagger: 0.2
    }, "-=0.2");

    
