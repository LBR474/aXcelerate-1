gsap.registerPlugin(Flip, MotionPathPlugin);

// Find our opening logo and its destination in the header
const logo = document.querySelector("#svg1");
const headerLogo = document.querySelector(".header-logo");
const heroImage = document.querySelector(".hero-image");

// Find the three individual pieces of the green X
const xPart1 = document.querySelector("#x-part-1");
const xPart2 = document.querySelector("#x-part-2");
const xPart3 = document.querySelector("#x-part-3");
const blueLetters = document.querySelector("#blue-letters");

// Blue letters in left-to-right reading order
const blueLetterOrder = [
  document.querySelector("#letter-a1"),
  document.querySelector("#letter-c"),
  document.querySelector("#letter-e1"),
  document.querySelector("#letter-L"),
  document.querySelector("#letter-e2"),
  document.querySelector("#letter-r"),
  document.querySelector("#letter-a2"),
  document.querySelector("#letter-t"),
  document.querySelector("#letter-e3"),
  document.querySelector("#trademark-symbol-R"),
];

const xParts = [xPart1, xPart2, xPart3];

gsap.set(logo, {
  visibility: "visible",
});

// Set transform origins for the individual SVG pieces
gsap.set(xParts, {
  transformOrigin: "50% 50%",
  opacity: 0,
});

gsap.set(blueLetterOrder, {
  opacity: 0,
});

// Create the animation sequence
const timeline = gsap.timeline({
  delay: 1.5,
});


// PART 1 — bottom left: sweep in from the left
timeline.fromTo(
  xPart1,
  {
    x: -420,
    y: 0,
    rotation: -45,
    scale: 0.85,
    
  },
  {
    duration: 2.8,
    motionPath: {
      path: [
        { x: 20, y: 0 },
        { x: 30, y: -5 },
        { x: 40, y: 5 },
        { x: 50, y: -5 },
        { x: -10, y: 2 },
        { x: 0, y: 0 },
      ],
      curviness: 1.5,
    },
    rotation: 0,
    scale: 1,
    
    ease: "power2.out",
  },
  0,
);

// PART 2 — bottom right: sweep in from the right
timeline.fromTo(
  xPart2,
  {
    x: 420,
    y: 0,
    rotation: 45,
    scale: 0.85,
  },
  {
    duration: 2.8,
    motionPath: {
      path: [
        { x: 420, y: 0 },
        { x: 330, y: 30 },
        { x: 240, y: -25 },
        { x: 150, y: 30 },
        { x: 70, y: -12 },
        { x: 0, y: 0 },
      ],
      curviness: 1.5,
    },
    rotation: 0,
    scale: 1,
    ease: "power2.out",
  },
  0.2,
);

// PART 3 — upper section: rise in from below
timeline.fromTo(
  xPart3,
  {
    x: 0,
    y: 420,
    rotation: 30,
    scale: 0.85,
  },
  {
    duration: 2.8,
    motionPath: {
      path: [
        { x: 0, y: 420 },
        { x: 35, y: 330 },
        { x: -30, y: 240 },
        { x: 25, y: 150 },
        { x: -12, y: 65 },
        { x: 0, y: 0 },
      ],
      curviness: 1.5,
    },
    rotation: 0,
    scale: 1,
    ease: "power2.out",
  },
  0.4,
);

// Gradually reveal the three green pieces
timeline.to(xPart1, {
  opacity: 1,
  duration: 2.5,
  ease: "power1.in",
}, 1.0);

timeline.to(xPart2, {
  opacity: 1,
  duration: 2.5,
  ease: "power1.in",
}, 1.2);

timeline.to(xPart3, {
  opacity: 1,
  duration: 2.5,
  ease: "power1.in",
}, 1.4);

// Reveal the blue lettering after the green X assembles
timeline.to(blueLetterOrder, {
  opacity: 1,
  duration: 0.6,
  ease: "power2.out",
  stagger: 0.06,
});


timeline.call(() => {
  console.log("Logo reveal complete");
  console.log("Logo position:", logo.getBoundingClientRect());
});
// Capture the completed logo's position
timeline.add(() => {
  console.log("BEFORE MOVE:", logo.getBoundingClientRect());

  const state = Flip.getState(logo);

  headerLogo.appendChild(logo);

  console.log("HEADER:", headerLogo.getBoundingClientRect());
  console.log("LOGO AFTER MOVE:", logo.getBoundingClientRect());

  
  gsap.set(logo, {
    attr: {
      viewBox: "0 0 324.47299 49.043337",
    },
  });

  console.log("AFTER VIEWBOX:", logo.getBoundingClientRect());

  Flip.from(state, {
    duration: 1.5,
    ease: "power2.inOut",
    absolute: true,
    scale: false,
  });
});

console.log("LOGO BEFORE FLIP:", logo.getBoundingClientRect());

// Fade in the hero image
timeline.to(
  heroImage,
  {
    delay: 1,
    opacity: 1,
    duration: 2.6,
    ease: "power2.out",
  },
  "-=0.6",
);
