(() => {
const year=document.getElementById('year'); if(year) year.textContent=new Date().getFullYear();
const menu=document.querySelector('.menu'),nav=document.querySelector('.header nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}))}
const glow=document.querySelector('.pointer-glow');window.addEventListener('pointermove',e=>{if(glow&&!matchMedia('(prefers-reduced-motion: reduce)').matches){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}},{passive:true});
const canvas=document.getElementById('scene');
if(canvas&&window.THREE){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.z=7.5;
 const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.setClearColor(0,0);
 const group=new THREE.Group();scene.add(group);
 const orb=new THREE.Mesh(new THREE.IcosahedronGeometry(1.65,5),new THREE.MeshPhysicalMaterial({color:0x8068db,metalness:.68,roughness:.22,transparent:true,opacity:.74,clearcoat:1}));group.add(orb);
 group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.78,2),new THREE.MeshBasicMaterial({color:0xb8a5ff,wireframe:true,transparent:true,opacity:.2})));
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.35,.009,8,180),new THREE.MeshBasicMaterial({color:0x9e83ff,transparent:true,opacity:.42}));ring.rotation.x=1.15;group.add(ring);
 const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.05,.006,8,180),new THREE.MeshBasicMaterial({color:0x7c9cff,transparent:true,opacity:.28}));ring2.rotation.x=.55;ring2.rotation.y=-.8;group.add(ring2);
 scene.add(new THREE.AmbientLight(0x9b8aff,1.2));const l1=new THREE.PointLight(0xb4a0ff,18,15);l1.position.set(3,3,4);scene.add(l1);const l2=new THREE.PointLight(0x4b7dff,10,12);l2.position.set(-3,-2,2);scene.add(l2);
 const starGeo=new THREE.BufferGeometry(),pos=[];for(let i=0;i<220;i++)pos.push((Math.random()-.5)*13,(Math.random()-.5)*8,(Math.random()-.5)*5);starGeo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xb7a8ff,size:.018,transparent:true,opacity:.7}));scene.add(stars);
 let tx=0,ty=0,px=0,py=0;canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.5;ty=((e.clientY-r.top)/r.height-.5)*.35},{passive:true});canvas.addEventListener('pointerleave',()=>{tx=0;ty=0});
 function resize(){const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||700;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();group.position.x=w<650?1.0:2.25;group.scale.setScalar(w<650?.7:1)}resize();addEventListener('resize',resize);
 function tick(){if(!reduced){px+=(tx-px)*.035;py+=(ty-py)*.035;group.rotation.y+=.002+px*.006;group.rotation.x+=.0008+py*.006;ring.rotation.z+=.0015;ring2.rotation.z-=.001;stars.rotation.y+=.0002}renderer.render(scene,camera);requestAnimationFrame(tick)}tick();
}
if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches){gsap.registerPlugin(ScrollTrigger);gsap.utils.toArray('.section-label,.heading,.job,.skill-card,.project,.education,.contact-box').forEach(el=>gsap.fromTo(el,{y:25,opacity:0},{y:0,opacity:1,duration:.7,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));gsap.utils.toArray('.art').forEach(el=>gsap.to(el,{yPercent:-4,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}}))}
})();