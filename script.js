
(() => {

  // FOOTER YEAR
  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // MOBILE NAVIGATION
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


  // MOUSE GLOW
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


  // STATIC THREE.JS ORB
  const canvas = document.getElementById('scene');

  if (canvas && window.THREE) {

    try {

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(
        42, 1, 0.1, 100
      );

      camera.position.z = 7.5;

      const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
      });

      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 1.6)
      );

      renderer.setClearColor(0x000000, 0);


      // Orb group
      const group = new THREE.Group();
      scene.add(group);


      // Main glass sphere
      const orb = new THREE.Mesh(

        new THREE.IcosahedronGeometry(1.65, 5),

        new THREE.MeshPhysicalMaterial({
          color: 0x8068db,
          metalness: 0.55,
          roughness: 0.19,
          transparent: true,
          opacity: 0.86,
          clearcoat: 1,
          clearcoatRoughness: 0.12
        })

      );

      group.add(orb);


      // Wireframe layer
      const wireframe = new THREE.Mesh(

        new THREE.IcosahedronGeometry(1.78, 2),

        new THREE.MeshBasicMaterial({
          color: 0xb8a5ff,
          wireframe: true,
          transparent: true,
          opacity: 0.18
        })

      );

      group.add(wireframe);


      // Fixed orbital ring 1
      const ring = new THREE.Mesh(

        new THREE.TorusGeometry(2.35, 0.009, 8, 180),

        new THREE.MeshBasicMaterial({
          color: 0x9e83ff,
          transparent: true,
          opacity: 0.55
        })

      );

      ring.rotation.x = 1.15;
      group.add(ring);


      // Fixed orbital ring 2
      const ring2 = new THREE.Mesh(

        new THREE.TorusGeometry(2.05, 0.006, 8, 180),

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
        0xb4a0ff, 18, 15
      );

      purpleLight.position.set(3, 3, 4);
      scene.add(purpleLight);

      const blueLight = new THREE.PointLight(
        0x4b7dff, 10, 12
      );

      blueLight.position.set(-3, -2, 2);
      scene.add(blueLight);


      // Static particles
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
        new THREE.Float32BufferAttribute(positions, 3)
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


      // Responsive positioning
      function resize() {

        const width = canvas.clientWidth || window.innerWidth;
        const height = canvas.clientHeight || 760;

        renderer.setSize(width, height, false);

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        const mobile = width < 650;

        group.position.set(
          mobile ? 0.8 : 2.25,
          mobile ? -1.2 : 0,
          0
        );

        group.scale.setScalar(
          mobile ? 0.65 : 1.1
        );

      }

      resize();

      window.addEventListener('resize', resize);


      // Render once. NO ANIMATION LOOP.
      renderer.render(scene, camera);

      console.log('Static 3D orb loaded successfully.');

    } catch (error) {

      console.error('Three.js error:', error);

    }

  } else {

    console.warn(
      'Three.js unavailable. CSS orb remains visible.'
    );

  }


  // SCROLL ANIMATIONS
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

        { y: 25, opacity: 0 },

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
