// Icosaedro de Cursos. Three.js se descarga solo cuando la figura se ve.
const stage = document.querySelector('.ico-stage');

async function crear() {
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    stage.appendChild(renderer.domElement);

    const escena = new THREE.Scene();
    const camara = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camara.position.z = 3.4;

    const geometria = new THREE.IcosahedronGeometry(1.15, 0);
    const material = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.45, flatShading: true });
    const aristas = new THREE.LineBasicMaterial();
    const figura = new THREE.Mesh(geometria, material);
    figura.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometria), aristas));
    escena.add(figura);

    const luz = new THREE.DirectionalLight(0xffffff, 2.4);
    luz.position.set(3, 4, 5);
    const relleno = new THREE.PointLight(0x00ccff, 12);
    relleno.position.set(-3, -2, 2);
    escena.add(luz, relleno, new THREE.AmbientLight(0xffffff, 0.5));

    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let arrastrando = false, x = 0, y = 0, visible = true, raf = 0;
    const pintar = () => renderer.render(escena, camara);

    function colores() {
        const claro = document.documentElement.getAttribute('data-theme') === 'light';
        material.color.set(claro ? 0x0f9d8a : 0x00b8d4);
        aristas.color.set(claro ? 0x00574c : 0x00ffcc);
        pintar();
    }

    function animar() {
        raf = 0;
        if (!visible) return;
        if (!arrastrando) {
            figura.rotation.x += 0.004;
            figura.rotation.y += 0.007;
        }
        pintar();
        raf = requestAnimationFrame(animar);
    }

    new ResizeObserver(() => {
        const w = stage.clientWidth, h = stage.clientHeight;
        if (!w || !h) return;
        camara.aspect = w / h;
        camara.updateProjectionMatrix();
        renderer.setSize(w, h);
        pintar();
    }).observe(stage);

    new IntersectionObserver(e => {
        visible = e[e.length - 1].isIntersecting;
        if (visible && !quieto && !raf) raf = requestAnimationFrame(animar);
    }).observe(stage);

    new MutationObserver(colores).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    stage.addEventListener('pointerdown', e => {
        arrastrando = true;
        x = e.clientX; y = e.clientY;
        stage.classList.add('is-dragging');
        stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', e => {
        if (!arrastrando) return;
        figura.rotation.y += (e.clientX - x) * 0.01;
        figura.rotation.x += (e.clientY - y) * 0.01;
        x = e.clientX; y = e.clientY;
        pintar();
    });
    const soltar = () => { arrastrando = false; stage.classList.remove('is-dragging'); };
    stage.addEventListener('pointerup', soltar);
    stage.addEventListener('pointercancel', soltar);

    colores();
}

if (stage) {
    const espera = new IntersectionObserver(e => {
        if (!e.some(en => en.isIntersecting)) return;
        espera.disconnect();
        crear().catch(err => {
            console.warn('Figura 3D no disponible:', err);
            stage.style.display = 'none';
        });
    });
    espera.observe(stage);
}
