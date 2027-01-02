
(() => {

  // ==========================================
  // 1. FOOTER YEAR
  // ==========================================

  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // ==========================================
  // 2. MOBILE NAVIGATION
  // ==========================================

  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.header nav');

  if (menu && nav) {

    menu.addEventListener('click', () => {

      const open = nav.classList.toggle('open');

      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? '×' : '☰';

    });

    nav.querySelectorAll('a').forEach(link => {

      link.addEventListener('click', () => {

        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        menu.textContent = '☰';

      });

    });

  }


  // ==========================================
  // 3. MOUSE GLOW EFFECT
  // ==========================================

  const glow = document.querySelector('.pointer-glow');

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  window.addEventListener('pointermove', event => {

    if (glow && !reducedMotion) {

      glow.style.left = event.clientX + 'px';
      glow.style.top = event.clientY + 'px';

    }

  }, { passive: true });


  // ==========================================
  // 4. THREE.JS FLOATING GLASS ORB
  // ==========================================

  const canvas = document.getElementById('scene');

  if (canvas && window.THREE) {

    try {

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(
        42,
        1,
        0.1,
        100
      );

      camera.position.z = 7.5;


      // Renderer

      const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
      });
      // Hide CSS fallback only after WebGL successfully initializes
const fallbackOrb = document.querySelector('.orb-fallback');

if (fallbackOrb) {
  fallbackOrb.style.display = 'none';
}

      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 1.6)
      );

      renderer.setClearColor(0x000000, 0);


      // Main orb group

      const group = new THREE.Group();

      scene.add(group);


      // Main glass sphere

      const orbGeometry = new THREE.IcosahedronGeometry(
        1.65,
        5
      );

      const orbMaterial = new THREE.MeshPhysicalMaterial({

        color: 0x8068db,
        metalness: 0.55,
        roughness: 0.19,
        transparent: true,
        opacity: 0.86,
        clearcoat: 1,
        clearcoatRoughness: 0.12

      });

      const orb = new THREE.Mesh(
        orbGeometry,
        orbMaterial
      );

      group.add(orb);


      // Outer wireframe

      const wireGeometry = new THREE.IcosahedronGeometry(
        1.78,
        2
      );

      const wireMaterial = new THREE.MeshBasicMaterial({

        color: 0xb8a5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.18

      });

      const wireframe = new THREE.Mesh(
        wireGeometry,
        wireMaterial
      );

      group.add(wireframe);


      // First orbital ring

      const ring = new THREE.Mesh(

        new THREE.TorusGeometry(
          2.35,
          0.009,
          8,
          180
        ),

        new THREE.MeshBasicMaterial({

          color: 0x9e83ff,
          transparent: true,
          opacity: 0.55

        })

      );

      ring.rotation.x = 1.15;

      group.add(ring);


      // Second orbital ring

      const ring2 = new THREE.Mesh(

        new THREE.TorusGeometry(
          2.05,
          0.006,
          8,
          180
        ),

        new THREE.MeshBasicMaterial({

          color: 0x7c9cff,
          transparent: true,
          opacity: 0.4

        })

      );

      ring2.rotation.x = 0.55;
      ring2.rotation.y = -0.8;

      group.add(ring2);


      // Lighting

      scene.add(
        new THREE.AmbientLight(0x9b8aff, 1.2)
      );

      const purpleLight = new THREE.PointLight(
        0xb4a0ff,
        18,
        15
      );

      purpleLight.position.set(3, 3, 4);

      scene.add(purpleLight);


      const blueLight = new THREE.PointLight(
        0x4b7dff,
        10,
        12
      );

      blueLight.position.set(-3, -2, 2);

      scene.add(blueLight);


      // Floating particles

      const starGeometry = new THREE.BufferGeometry();

      const positions = [];

      for (let i = 0; i < 220; i++) {

        positions.push(
          (Math.random() - 0.5) * 13,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 5
        );

      }

      starGeometry.setAttribute(

        'position',

        new THREE.Float32BufferAttribute(
          positions,
          3
        )

      );

      const stars = new THREE.Points(

        starGeometry,

        new THREE.PointsMaterial({

          color: 0xb7a8ff,
          size: 0.018,
          transparent: true,
          opacity: 0.7

        })

      );

      scene.add(stars);


      // ==========================================
      // 5. INTERACTIVE MOUSE MOVEMENT
      // ==========================================

      let targetX = 0;
      let targetY = 0;

      let currentX = 0;
      let currentY = 0;

      canvas.addEventListener('pointermove', event => {

        const rect = canvas.getBoundingClientRect();

        targetX =
          ((event.clientX - rect.left) / rect.width - 0.5) * 0.5;

        targetY =
          ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;

      }, { passive: true });


      canvas.addEventListener('pointerleave', () => {

        targetX = 0;
        targetY = 0;

      });


      // ==========================================
      // 6. RESPONSIVE CANVAS
      // ==========================================

      function resize() {

        const width = canvas.clientWidth || window.innerWidth;

        const height = canvas.clientHeight || 760;

        renderer.setSize(width, height, false);

        camera.aspect = width / height;

        camera.updateProjectionMatrix();

        const mobile = width < 650;

        group.position.x = mobile ? 0.8 : 2.25;

        group.position.y = mobile ? -1.2 : 0;

        group.scale.setScalar(
          mobile ? 0.65 : 1.1
        );

      }

      resize();

      window.addEventListener('resize', resize);


      // ==========================================
      // 7. SLOW AND SMOOTH ANIMATION
      // ==========================================

      let animationFrame;

      function animate() {

        animationFrame = requestAnimationFrame(animate);

        if (!reducedMotion) {

          // Smooth mouse following

          currentX += (targetX - currentX) * 0.018;

          currentY += (targetY - currentY) * 0.018;


          // Very slow orb rotation

          group.rotation.y += 0.00035 + currentX * 0.0015;

          group.rotation.x += 0.00015 + currentY * 0.0015;


          // Slow orbital rings

          ring.rotation.z += 0.00025;

          ring2.rotation.z -= 0.00018;


          // Slow particle movement

          stars.rotation.y += 0.00004;


          // Gentle floating movement

          group.position.y +=
            Math.sin(Date.now() * 0.00045) * 0.0008;

        }

        renderer.render(scene, camera);

      }

      animate();


    } catch (error) {

      console.error('3D Orb Error:', error);

    }

  } else {

    console.error(
      'Three.js or the 3D canvas could not be loaded.'
    );

  }


  // ==========================================
  // 8. GSAP SCROLL ANIMATIONS
  // ==========================================

  if (
    window.gsap &&
    window.ScrollTrigger &&
    !reducedMotion
  ) {

    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(
      '.section-label, .heading, .job, .skill-card, .project, .education, .contact-box'
    ).forEach(element => {

      gsap.fromTo(

        element,

        {
          y: 25,
          opacity: 0
        },

        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',

          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true
          }

        }

      );

    });


    // Project artwork movement

    gsap.utils.toArray('.art').forEach(element => {

      gsap.to(element, {

        yPercent: -4,
        ease: 'none',

        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }

      });

    });

  }

})();
