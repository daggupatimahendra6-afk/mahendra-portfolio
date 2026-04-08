import * as THREE from "three";

export const handleMouseMove = (
  event: MouseEvent,
  setMousePosition: (x: number, y: number) => void
) => {
  const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
  const mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
  setMousePosition(mouseX, mouseY);
};

export const handleTouchMove = (
  event: TouchEvent,
  setMousePosition: (x: number, y: number) => void
) => {
  const mouseX = (event.touches[0].clientX / window.innerWidth) * 2 - 1;
  const mouseY = -(event.touches[0].clientY / window.innerHeight) * 2 + 1;
  setMousePosition(mouseX, mouseY);
};

export const handleTouchEnd = (
  setMousePosition: (
    x: number,
    y: number,
    interpolationX: number,
    interpolationY: number
  ) => void
) => {
  setTimeout(() => {
    setMousePosition(0, 0, 0.03, 0.03);
    setTimeout(() => {
      setMousePosition(0, 0, 0.1, 0.2);
    }, 1000);
  }, 2000);
};

export const handleHeadRotation = (
  headBone: THREE.Object3D,
  mouseX: number,
  mouseY: number,
  lerp: (x: number, y: number, t: number) => number
) => {
  if (!headBone) return;

  // Cinematic head movement range
  const maxRotationY = Math.PI / 4; // 45 degrees
  const maxRotationX = Math.PI / 8; // 22.5 degrees

  // Determine target rotation based on scroll state
  let targetX = 0;
  let targetY = 0;

  if (window.scrollY < 400) {
    // Tracking active in hero section
    targetY = mouseX * maxRotationY;
    targetX = -mouseY * maxRotationX - 0.2; // Offset for better natural look
  } else {
    // Look more forward/down during content scrolling
    targetX = -0.3;
    targetY = -0.2;
  }

  // Smooth Interpolation
  headBone.rotation.y = lerp(headBone.rotation.y, targetY, 0.05);
  headBone.rotation.x = lerp(headBone.rotation.x, targetX, 0.05);
};
