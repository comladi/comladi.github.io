// Icosaedro de Cursos. Three.js se descarga solo cuando la figura se ve.
const stage = document.querySelector('.ico-stage');

async function crear() {
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    stage.appendChild(renderer.domElement);

    const escena = new THREE.Scene();
    const camara = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camara.position.z = 3.9;

    // Proporción áurea: los 12 vértices son las esquinas de tres rectángulos φ
    const PHI = (1 + Math.sqrt(5)) / 2;
    const RADIO = 1.05;
    const geometria = new THREE.IcosahedronGeometry(RADIO, 0);
    const figura = new THREE.Group();
    escena.add(figura);

    // Caras de cristal y aristas
    const cristal = new THREE.MeshStandardMaterial({
        transparent: true, opacity: 0.22, roughness: 0.15, metalness: 0.3,
        flatShading: true, side: THREE.DoubleSide, depthWrite: false
    });
    const aristas = new THREE.LineBasicMaterial();
    figura.add(new THREE.Mesh(geometria, cristal));
    figura.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometria), aristas));

    // Tres rectángulos áureos entrelazados
    const u = RADIO / Math.sqrt(1 + PHI * PHI);
    const acentos = [0, 1, 2].map(i => {
        const mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });
        const plano = new THREE.PlaneGeometry(2 * u * PHI, 2 * u);
        if (i === 1) plano.rotateY(Math.PI / 2).rotateX(Math.PI / 2);
        if (i === 2) plano.rotateX(Math.PI / 2).rotateZ(Math.PI / 2);
        figura.add(new THREE.Mesh(plano, mat));
        return mat;
    });

    // Nodos en los vértices, como una red
    const nodo = new THREE.MeshBasicMaterial();
    const esfera = new THREE.SphereGeometry(0.055, 16, 16);
    [[0, 1, PHI], [1, PHI, 0], [PHI, 0, 1]].forEach(([a, b, c]) => {
        [-1, 1].forEach(s => [-1, 1].forEach(t => {
            const v = [a, b, c].map((n, i, arr) => {
                if (!n) return 0;
                const primero = arr.findIndex(m => m) === i;
                return n * u * (primero ? s : t);
            });
            const punto = new THREE.Mesh(esfera, nodo);
            punto.position.set(...v);
            figura.add(punto);
        }));
    });

    // Órbita inclinada con un satélite
    const orbita = new THREE.Group();
    orbita.rotation.set(1.25, 0.3, 0);
    const anillo = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.55 });
    orbita.add(new THREE.Mesh(new THREE.TorusGeometry(RADIO * 1.32, 0.007, 8, 120), anillo));
    const satelite = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 16), nodo);
    satelite.position.x = RADIO * 1.32;
    orbita.add(satelite);
    escena.add(orbita);

    const luz = new THREE.DirectionalLight(0xffffff, 2.4);
    luz.position.set(3, 4, 5);
    const relleno = new THREE.PointLight(0xff5cc8, 9);
    relleno.position.set(-3, -2, 2);
    escena.add(luz, relleno, new THREE.AmbientLight(0xffffff, 0.6));
    figura.rotation.set(0.45, 0.6, 0);

    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let arrastrando = false, x = 0, y = 0, visible = true, raf = 0;
    const pintar = () => renderer.render(escena, camara);

    function colores() {
        const claro = document.documentElement.getAttribute('data-theme') === 'light';
        cristal.color.set(claro ? 0x0f9d8a : 0x00ccff);
        aristas.color.set(claro ? 0x00695c : 0x00ffcc);
        nodo.color.set(claro ? 0x01579b : 0xbffff0);
        anillo.color.set(claro ? 0x6d3fd6 : 0xc9adff);
        [claro ? 0x0f9d8a : 0x00e5b4, claro ? 0x1d5fd1 : 0x4f9dff, claro ? 0x8e44c9 : 0xff5cc8]
            .forEach((c, i) => acentos[i].color.set(c));
        pintar();
    }

    function animar() {
        raf = 0;
        if (!visible) return;
        if (!arrastrando) {
            figura.rotation.x += 0.004;
            figura.rotation.y += 0.007;
            orbita.rotation.z += 0.012;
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
