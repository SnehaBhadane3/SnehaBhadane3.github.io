
/* ========================================
   MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/* ========================================
   STATIONARY 3D ORB
   No rotation.
   No mouse movement.
   No animation loop.
======================================== */

const canvas = document.getElementById("scene");
const fallback = document.querySelector(".orb-fallback");

if (canvas && window.THREE) {
  try {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      1,
      0.1,
      100
    );

    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    renderer.setClearColor(0x000000, 0);


    /* MAIN SPHERE */

    const sphereGeometry =
      new THREE.IcosahedronGeometry(1.55, 5);

    const sphereMaterial =
      new THREE.MeshPhysicalMaterial({
        color: 0x7951e8,
        roughness: 0.28,
        metalness: 0.25,
        clearcoat: 1,
        clearcoatRoughness: 0.2
      });

    const sphere = new THREE.Mesh(
      sphereGeometry,
      sphereMaterial
    );

    scene.add(sphere);


    /* WIREFRAME SHELL */

    const wireGeometry =
      new THREE.IcosahedronGeometry(1.59, 2);

    const wireMaterial =
      new THREE.MeshBasicMaterial({
        color: 0xb69aff,
        wireframe: true,
        transparent: true,
        opacity: 0.12
      });

    const wireSphere = new THREE.Mesh(
      wireGeometry,
      wireMaterial
    );

    scene.add(wireSphere);


    /* FIRST ORBITAL RING */

    const ringGeometryOne =
      new THREE.TorusGeometry(
        2.25,
        0.009,
        12,
        180
      );

    const ringMaterialOne =
      new THREE.MeshBasicMaterial({
        color: 0x9c7bff,
        transparent: true,
        opacity: 0.8
      });

    const ringOne = new THREE.Mesh(
      ringGeometryOne,
      ringMaterialOne
    );

    ringOne.rotation.x = 1.05;
    ringOne.rotation.y = -0.4;

    scene.add(ringOne);


    /* SECOND ORBITAL RING */

    const ringGeometryTwo =
      new THREE.TorusGeometry(
        2.45,
        0.009,
        12,
        180
      );

    const ringMaterialTwo =
      new THREE.MeshBasicMaterial({
        color: 0x638cff,
        transparent: true,
        opacity: 0.75
      });

    const ringTwo = new THREE.Mesh(
      ringGeometryTwo,
      ringMaterialTwo
    );

    ringTwo.rotation.x = 0.35;
    ringTwo.rotation.y = 1.0;
    ringTwo.rotation.z = 0.4;

    scene.add(ringTwo);


    /* LIGHTING */

    const ambientLight =
      new THREE.AmbientLight(0xffffff, 1.3);

    scene.add(ambientLight);

    const purpleLight =
      new THREE.PointLight(
        0xb99aff,
        5,
        10
      );

    purpleLight.position.set(-2, 2, 3);
    scene.add(purpleLight);

    const blueLight =
      new THREE.PointLight(
        0x638cff,
        3,
        10
      );

    blueLight.position.set(3, -2, 2);
    scene.add(blueLight);


    /* RESPONSIVE RENDERING */

    function resizeScene() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (!width || !height) return;

      renderer.setSize(width, height, false);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      if (width < 650) {
        camera.position.x = 0.6;
        camera.position.y = -0.2;
        camera.position.z = 8;
      } else {
        camera.position.x = 0;
        camera.position.y = 0;
        camera.position.z = 7;
      }

      camera.lookAt(0, 0, 0);

      // Render once. No continuous animation.
      renderer.render(scene, camera);
    }

    resizeScene();

    window.addEventListener("resize", resizeScene);

    // Use CSS orb only if WebGL fails.
    if (fallback) {
      fallback.style.display = "none";
    }

  } catch (error) {
    console.warn(
      "3D orb could not be loaded. Using CSS fallback.",
      error
    );

    canvas.style.display = "none";
  }

} else if (canvas) {
  canvas.style.display = "none";
}


/* ========================================
   SCROLL REVEAL
   Only content elements animate.
   The orb stays stationary.
======================================== */

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(
    ".section-heading, .about-main, .about-details, .work-item, .work-footer, .skill-group, .contact-content"
  ).forEach((element) => {
    gsap.from(element, {
      opacity: 0,
      y: 25,
      duration: 0.7,
      ease: "power2.out",

      scrollTrigger: {
        trigger: element,
        start: "top 88%",
        once: true
      }
    });
  });
}


/* ========================================
   FOOTER YEAR
======================================== */

const footerText =
  document.querySelector(".site-footer p");

if (footerText) {
  footerText.textContent =
    `Designed & built by Sneha Bhadane · ${new Date().getFullYear()}`;
}
