gsap.registerPlugin(ScrollTrigger);

  // Animate the "Projects" heading
  gsap.from("#outer-heading", {
    opacity: 0,
    y: -40,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#outer-heading",
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });

  // Function to animate each project section
  function animateProject(wrapper, textClass, imageClass) {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapper,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    tl.from(textClass, {
      opacity: 0,
      x: -50,
      duration: 1
    }).from(imageClass, {
      opacity: 0,
      x: 50,
      duration: 1
    }, "-=0.8");
  }

  // Animate all 3 project sections
  animateProject(".project-main-wrapper", ".project-wrapper-text", ".project-wrapper-image");
  animateProject(".project-main-wrapper-2", ".project-wrapper-text-2", ".project-wrapper-image-2");
  animateProject(".project-main-wrapper-3", ".project-wrapper-text-3", ".project-wrapper-image-3");