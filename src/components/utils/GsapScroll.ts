import * as THREE from "three";
import gsap from "gsap";

export function setCharTimeline(
  character: THREE.Object3D<THREE.Object3DEventMap> | null,
  camera: THREE.PerspectiveCamera
) {
  let intensity: number = 0;
  setInterval(() => {
    intensity = Math.random();
  }, 200);
  const tl1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-section",
      start: "center 55%",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: ".skills-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  character?.children.forEach((object: any) => {
    if (object.name === "Plane004") {
      object.children.forEach((child: any) => {
        child.material.transparent = true;
        child.material.opacity = 0;
        if (child.material.name === "Material.018") {
          child.material.color.set("#FFFFFF");
        }
      });
    }
    if (object.name === "screenlight") {
      object.material.transparent = true;
      object.material.opacity = 0;
      object.material.emissive.set("#B0F5EA");
      gsap.timeline({ repeat: -1, repeatRefresh: true }).to(object.material, {
        emissiveIntensity: () => intensity * 8,
        duration: () => Math.random() * 0.6,
        delay: () => Math.random() * 0.1,
      });
    }
  });
  if (window.innerWidth > 1024) {
    if (character) {
      // Phase 1: Landing to About
      tl1
        .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1.5, ease: "power2.inOut" }, 0)
        .to(camera.position, { z: 22, duration: 1.5, ease: "power2.inOut" }, 0)
        .fromTo(".character-model", { x: 0 }, { x: "-30%", duration: 1.5, ease: "power2.inOut" }, 0)
        .to(".landing-container", { opacity: 0, y: "-20%", duration: 0.8, filter: "blur(10px)" }, 0)
        .fromTo(".about-me", { y: "50%", opacity: 0, filter: "blur(10px)" }, { y: "0%", opacity: 1, filter: "blur(0px)", duration: 1, stagger: 0.2 }, 0.5);

      // Phase 2: About to Skills (Deep Dive)
      tl2
        .to(camera.position, { z: 12, y: 13.5, x: 2, duration: 5, ease: "power3.inOut" }, 0)
        .to(character.rotation, { y: -0.5, x: 0.2, duration: 5, ease: "power3.inOut" }, 0)
        .to(".about-section", { opacity: 0, y: "-30%", duration: 3, filter: "blur(10px)" }, 0)
        .fromTo(".skills-section", { opacity: 0, y: "30%" }, { opacity: 1, y: "0%", duration: 3, ease: "power2.out" }, 2);

      // Phase 3: Skills to Career (Cinematic Pan)
      tl3
        .to(camera.position, { z: 24, y: 12, x: 0, duration: 4, ease: "expo.inOut" }, 0)
        .to(character.rotation, { y: 0.5, duration: 4 }, 0)
        .fromTo(".character-model", { y: "0%" }, { y: "-100%", duration: 4, ease: "none" }, 0)
        .fromTo(".career-section", { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 2, ease: "power3.out" }, 1);
    }
  } else {
    if (character) {
    if (character) {
      // Simplified mobile animations
    }
    }
  }
}

export function setAllTimeline() {
  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-section",
      start: "top 30%",
      end: "100% center",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  careerTimeline
    .fromTo(
      ".career-timeline",
      { maxHeight: "10%" },
      { maxHeight: "100%", duration: 0.5 },
      0
    )

    .fromTo(
      ".career-timeline",
      { opacity: 0 },
      { opacity: 1, duration: 0.1 },
      0
    )
    .fromTo(
      ".career-info-box",
      { opacity: 0 },
      { opacity: 1, stagger: 0.1, duration: 0.5 },
      0
    )
    .fromTo(
      ".career-dot",
      { animationIterationCount: "infinite" },
      {
        animationIterationCount: "1",
        delay: 0.3,
        duration: 0.1,
      },
      0
    );

  if (window.innerWidth > 1024) {
    careerTimeline.fromTo(
      ".career-section",
      { y: 0 },
      { y: "20%", duration: 0.5, delay: 0.2 },
      0
    );
  } else {
    careerTimeline.fromTo(
      ".career-section",
      { y: 0 },
      { y: 0, duration: 0.5, delay: 0.2 },
      0
    );
  }
}
