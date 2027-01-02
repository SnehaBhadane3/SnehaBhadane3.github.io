(() => {
  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation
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

  // Subtle cursor glow
  const glow = document.querySelector('.pointer-glow');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (glow && !reduceMotion) {
    window.addEventListener('pointermove', event => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }

  // Interactive floating 3D glass orb
  const canvas = document.getElementById('scene');
  if (canvas && window.THREE) {
    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.z = 7.5;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
      renderer.setClearColor(0x000000, 0);
      const fallbackOrb = document.querySelector('.orb-fallback');
      if (fallbackOrb) fallbackOrb.style.opacity = '0';

      const group = new THREE.Group();
      scene.add(group);

      // Translucent purple glass core
      const orbGeometry = new THREE.IcosahedronGeometry(1.65, 5);
      const orbMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x8068db,
        metalness: 0.38,
        roughness: 0.16,
        transparent: true,
        opacity: 0.78,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        transmission: 0.12,
        thickness: 0.8
      });
      const orb = new THREE.Mesh(orbGeometry, orbMaterial);
      group.add(orb);

      // Fine luminous wireframe shell
      const wire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.78, 2),
        new THREE.MeshBasicMaterial({
          color: 0xb8a5ff,
          wireframe: true,
          transparent: true,
          opacity: 0.19
        })
      );
      group.add(wire);

      // Orbital rings
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.35, 0.012, 8, 180),
        new THREE.MeshBasicMaterial({ color: 0x9e83ff, transparent: true, opacity: 0.55 })
      );
      ring.rotation.x = 1.15;
      group.add(ring);

      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(2.05, 0.009, 8, 180),
        new THREE.MeshBasicMaterial({ color: 0x7c9cff, transparent: true, opacity: 0.38 })
      );
      ring2.rotation.x = 0.55;
      ring2.rotation.y = -0.8;
      group.add(ring2);

      // Soft purple and blue lighting
      scene.add(new THREE.AmbientLight(0x9b8aff, 1.25));
      const purpleLight = new THREE.PointLight(0xb4a0ff, 22, 16);
      purpleLight.position.set(3, 3, 4);
      scene.add(purpleLight);
      const blueLight = new THREE.PointLight(0x4b7dff, 16, 14);
      blueLight.position.set(-3, -2, 2);
      scene.add(blueLight);

      // Small floating particles around the orb
      const starPositions = [];
      for (let i = 0; i < 220; i++) {
        starPositions.push(
          (Math.random() - 0.5) * 13,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 5
        );
      }
      const starGeometry = new THREE.BufferGeometry();
      starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
      const stars = new THREE.Points(
        starGeometry,
        new THREE.PointsMaterial({ color: 0xb7a8ff, size: 0.018, transparent: true, opacity: 0.7 })
      );
      scene.add(stars);

      let targetX = 0;
      let targetY = 0;
      let smoothX = 0;
      let smoothY = 0;

      canvas.addEventListener('pointermove', event => {
        const rect = canvas.getBoundingClientRect();
        targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.5;
        targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;
      }, { passive: true });
      canvas.addEventListener('pointerleave', () => {
        targetX = 0;
        targetY = 0;
      });

      function resizeScene() {
        const width = Math.max(canvas.clientWidth, 1);
        const height = Math.max(canvas.clientHeight, 1);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        // Keep the orb in the open right-hand side of the hero.
        const mobile = width <= 650;
        group.position.set(mobile ? 0.85 : 2.4, mobile ? -1.25 : 0, 0);
        group.scale.setScalar(mobile ? 0.62 : 1.12);
      }
      resizeScene();
      window.addEventListener('resize', resizeScene, { passive: true });

      let frameId = null;
      let isAnimating = false;
      const baseY = () => (window.innerWidth <= 650 ? -1.25 : 0);
      function animate() {
        isAnimating = true;
        if (!reduceMotion) {
          smoothX += (targetX - smoothX) * 0.035;
          smoothY += (targetY - smoothY) * 0.035;
          group.rotation.y += 0.002 + smoothX * 0.006;
          group.rotation.x += 0.0008 + smoothY * 0.006;
          ring.rotation.z += 0.0015;
          ring2.rotation.z -= 0.001;
          stars.rotation.y += 0.0002;
          group.position.y = baseY() + Math.sin(performance.now() * 0.0007) * 0.12;
        }
        renderer.render(scene, camera);
        frameId = window.requestAnimationFrame(animate);
      }
      animate();

      // Stop rendering when the page is hidden to save resources.
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          if (frameId !== null) cancelAnimationFrame(frameId);
          frameId = null;
          isAnimating = false;
        } else if (!isAnimating) {
          animate();
        }
      });
    } catch (error) {
      console.error('The 3D orb could not be initialized:', error);
    }
  } else if (canvas) {
    console.error('Three.js did not load. Check the CDN connection.');
  }

  // Scroll reveal animations
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.section-label,.heading,.job,.skill-card,.project,.education,.contact-box').forEach(element => {
      gsap.fromTo(element,
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        }
      );
    });
    gsap.utils.toArray('.art').forEach(element => {
      gsap.to(element, {
        yPercent: -4,
        ease: 'none',
        scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }
})();
