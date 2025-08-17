// resume.js

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Navbar fade-in
gsap.from(".navbar-wrapper", {
  y: -50,
  opacity: 1,
  duration: 1,
  ease: "power2.out",
});

//Skills heading animation
// gsap.from("#skills-heading", {
//   y: -50,
//   opacity: 1,
//   duration: 1,
//   ease: "power3.out",
// });

// // Skills cards animation
// gsap.from(".skills-wrapper div", {
//   opacity: 1,
//   y: 50,
//   duration: 0.8,
//   ease: "power2.out",
//   stagger: 0.2,
//   delay: 0.5,
// });

// // Education heading animation
// gsap.from("#eduction-heading", {
//   y: -50,
//   opacity: 1,
//   duration: 1,
//   ease: "power3.out",
//   delay: 1.5,
// });

// // Education cards animation
// gsap.from(".edu-cards-wrapper .edu-card-1", {
//   opacity: ,
//   x: -50,
//   duration: 0.8,
//   ease: "power2.out",
//   stagger: 0.3,
//   delay: 2,
// });
