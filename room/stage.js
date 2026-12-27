import { DoubleSide, MeshBasicMaterial, OrthographicCamera, Scene,
  SRGBColorSpace, Texture, WebGLRenderer, Vector2 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import model from './workroom.glb?url';

// Har bir pikselning chuqurligi Blender modelida, yorug‘lik esa teksturada saqlanadi.
export async function mountRoom(element) {
  const poster = element.querySelector('img');
  const [asset] = await Promise.all([new GLTFLoader().loadAsync(model), poster.decode()]);
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  const camera = new OrthographicCamera(-1, 1, 1122/1402, -1122/1402, .1, 10);
  camera.position.z = 3;
  const scene = new Scene();
  const mesh = asset.scene.getObjectByName('Workroom');
  const texture = new Texture(poster);
  texture.flipY = false;
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  const clock = {value: 0};
  const lamp = {value: 1};
  const material = new MeshBasicMaterial({map: texture, side: DoubleSide});
  // Chiroq nuri va monitorning yaltirashini obyekt bilan birga siljitamiz.
  material.onBeforeCompile = shader => {
    shader.uniforms.elapsed = clock;
    shader.uniforms.lamp = lamp;
    shader.fragmentShader = `uniform float elapsed;
      uniform float lamp;
      ` + shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      // Tashqi fondagi deyarli qora qismlarni shaffof qilamiz.
      float shade = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b);
      float edge = min(min(vMapUv.x,1.-vMapUv.x),min(vMapUv.y,1.-vMapUv.y));
      if (edge < .26 && shade < .0035) discard;
      vec2 p = vec2(vMapUv.x, vMapUv.y);
      float desk = length((p-vec2(.788,.415))*vec2(1.25,1.));
      float globe = distance(p,vec2(.600,.215));
      float screen = distance(p,vec2(.63,.405));
      // Kofe ustidagi bug‘ va derazadagi shahar chiroqlari.
      float height = (.526-p.y)*13.;
      if (height>0. && height<1. && abs(p.x-.71)<.04) {
        float curve=.71+.006*sin(8.*height-elapsed*2.)-.005*height;
        float steam=exp(-abs(p.x-curve)*210.)*sin(height*3.14159);
        diffuseColor.rgb+=vec3(.052,.046,.071)*steam;
      }
      if (p.x>.115 && p.x<.33 && p.y>.32 && p.y<.465) {
        float sparkle=sin(elapsed*2.+floor(p.x*120.)*47.+floor(p.y*126.)*9.);
        diffuseColor.rgb+=vec3(.25,.13,.05)*smoothstep(.35,.72,diffuseColor.r)*sparkle;
      }
      float warm = max(1.-smoothstep(.028,.32,desk),1.-smoothstep(.024,.17,globe));
      diffuseColor.rgb *= mix(vec3(.5,.48,.64)*(1.-.87*warm),vec3(1.),lamp);
      diffuseColor.rgb += vec3(.085,.035,.007)*exp(-desk*24.)*lamp;
      diffuseColor.rgb += vec3(.009,.008,.025)*exp(-screen*16.)*(1.+sin(elapsed*2.));
      `);
  };
  mesh.material = material;
  scene.add(asset.scene);
  element.prepend(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden','true');
  const target = new Vector2();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = false;
  let frame = 0;
  let last = -100;
  let holding = false;
  function draw(now) {
    frame = 0;
    if (!active || document.hidden) return;
    if (reduced.matches || now-last >= 30) {
      last = now;
      clock.value = now/1000;
      const drift = reduced.matches ? 0 : Math.sin(now/2900)*.009;
      const ease = reduced.matches ? 1 : .115;
      mesh.rotation.y += (target.x + drift - mesh.rotation.y)*ease;
      mesh.rotation.x += (target.y - mesh.rotation.x)*ease;
      lamp.value += (Number(!element.classList.contains('dim')) - lamp.value)*ease;
      renderer.render(scene,camera);
      element.classList.add('ready');
    }
    if (!reduced.matches) wake();
  }
  function wake(){
    if (active && !document.hidden && !frame) frame=requestAnimationFrame(draw);
  }
  function resize(){
    const {clientWidth:w,clientHeight:h}=element;
    const scale = Math.min(1.75,window.devicePixelRatio,1800/w);
    renderer.setSize(Math.round(w*scale), Math.round(h*scale), false);
    wake();
  }
  new ResizeObserver(resize).observe(element);
  new IntersectionObserver(([entry])=>{
    active=entry.isIntersecting;
    wake();
  }).observe(element);
  document.addEventListener('visibilitychange',wake);
  reduced.addEventListener('change', () => { target.set(0,0); wake() });
  element.addEventListener('pointerdown',e=>{
    if (e.target.closest('a')) return;
    holding=true;
    element.setPointerCapture(e.pointerId);
  });
  element.addEventListener('pointermove',e=>{
    if (!holding && (e.pointerType !== 'mouse' || reduced.matches)) return;
    const rect=element.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width-.5;
    const y=(e.clientY-rect.top)/rect.height-.5;
    target.set(x,y).clampScalar(-.5,.5).multiplyScalar(holding ? .45 : .14);
    wake();
  });
  function reset(){
    holding=false;
    target.set(0,0);
    wake();
  }
  element.addEventListener('lostpointercapture',reset);
  element.addEventListener('pointerleave',()=>{ if (!holding) reset() });
  element.addEventListener('lightchange',wake);
  renderer.domElement.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    active=false;
    element.classList.remove('ready');
  });
  renderer.domElement.addEventListener('webglcontextrestored',()=>{
    active=true;
    resize();
  });
  resize();
}
