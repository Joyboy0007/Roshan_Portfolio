/**
 * ROSHAN VIPINCHANDRAN — PORTFOLIO CAD WORKBENCH CONTROLLER
 * Features:
 * - Direct GLTF / BIN resource resolving + path normalization
 * - Real-time auto-centering, scale normalization, and studio lighting
 * - Wireframe toggle, auto-spin toggle, manual camera reset, and fullscreen
 * - Procedural CAD backup generator if .gltf files are temporarily offline
 * - Technical case study modal system & image lightbox
 */

// ==========================================================================
// 1. PROJECT SPECIFICATIONS & CASE STUDY DATABASE
// ==========================================================================
const CASE_STUDY_DB = {
  "pm-fiber-splicer": {
    title: "PM Fiber Splicer",
    category: "Mechanical Design / Optomechanics",
    objective: "Develop a high-rigidity mechanical positioning platform capable of sub-micron translational adjustment and continuous rotational alignment for polarization-maintaining (PM) optical fibers.",
    approach: [
      { label: "X-Axis Stage", desc: "Differential micrometric travel coupled with a linear preloaded spring pack to eliminate parasitic play." },
      { label: "Y-Axis Stage", desc: "Parallel kinematic flexure guide with sub-micron repeatable travel." },
      { label: "Z-Axis Feed", desc: "Axial fiber feed mechanism with fine 0.25 mm thread pitch lead screw." },
      { label: "θ-Axis Drive", desc: "360° continuous fine-rotational drive with mechanical vernier dial." },
      { label: "V-Groove Block", desc: "Precision ceramic fixture insert ensuring concentric fiber core positioning." },
      { label: "Clamp Mechanism", desc: "Dual magnetic jaw clamps with elastomer pads to prevent micro-cladding fractures." }
    ],
    engineeringDetails: "All structural blocks are machined from 6061-T6 Aluminum, followed by black anodization to minimize stray reflections. Finite element deflection analysis confirmed less than 80 nanometers of mechanical sag under full jaw clamping torque.",
    targets: [
      "Splice Insertion Loss Target: < 0.05 dB",
      "Polarization Extinction Ratio (PER) Target: > 30 dB Preservation",
      "Rotational Resolution: ±0.1° Angular Precision",
      "Translational Sensitivity: 0.2 µm per division"
    ],
    images: [
      { src: "assets/images/pm-fiber-splicer.jpg", caption: "Isometric SolidWorks Assembly — 4-Axis Stage" },
      { src: "assets/images/pm-fiber-splicer-2.jpg", caption: "Close-up: Clamping Jaws and V-Groove Fixture" }
    ],
    outcome: "Functional bench prototype validated in laboratory tests. Demonstrated repeatable fiber core alignment and stable long-term holding with zero fiber drift."
  },

  "quila-deployment": {
    title: "QuILA Deployment",
    category: "Hardware Integration / Mechanical Installation",
    objective: "Engineer the physical integration envelope, optical sub-plate chassis, and rack deployment structure for quantum communication transceivers (QuILA).",
    approach: [
      { label: "Chassis Frame", desc: "4U modular aluminum chassis featuring isolated optical sub-plates." },
      { label: "Vibration Mitigation", desc: "Elastomeric isolation standoffs decoupling server rack vibration from optics." },
      { label: "Thermal Ducting", desc: "Front-to-back laminar forced air ducting isolated from sensitive optical paths." },
      { label: "Fiber Management", desc: "Integrated spool trays enforcing minimum 30 mm bend radii." }
    ],
    engineeringDetails: "Designed in accordance with EIA-310-D standard 19-inch rack enclosures. FEA modal resonance testing ensured the optical sub-assembly resonant frequencies sit well above standard building HVAC cycles (60–120 Hz).",
    targets: [
      "Form Factor: Standard 19\" 4U Sub-Rack Enclosure",
      "Chassis Deflection under full weight: < 0.15 mm",
      "Fiber Minimum Bend Radius: > 30 mm Throughout Route",
      "Thermal Operating Gradient: < 2.0°C Across Optical Plane"
    ],
    images: [
      { src: "assets/images/quila.jpg", caption: "QuILA Rack-Mounted Chassis Assembly" },
      { src: "assets/images/chassis.jpg", caption: "Internal Optical Isolation Sub-Plate Mounting" }
    ],
    outcome: "Hardware successfully deployed on-site with full rack-fit compliance and zero signal degradation from surrounding mechanical equipment."
  },

  "optofluidic-device": {
    title: "Optofluidic Device",
    category: "Micro-scale Design / Nano 3D Printing",
    objective: "Design, model, and fabricate a monolithic micro-scale optofluidic analysis chip using 2-photon polymerization (2PP) nano-scale additive manufacturing.",
    approach: [
      { label: "Micro-CAD Modeling", desc: "Sub-micron solid geometry with fluidic channels and integrated optical interrogation windows." },
      { label: "Nano-Fabrication", desc: "UpNano 2-Photon Polymerization direct laser writing." },
      { label: "Fluidic Coupling", desc: "Zero-dead-volume micro-ports for external capillary tubing interfaces." },
      { label: "Surface Finish", desc: "Optical-quality window fabrication with surface roughness Ra < 15 nm." }
    ],
    engineeringDetails: "CAD models were compensated for photopolymer shrinkage during UV post-curing. Micro-channels feature sheath flow geometry to hydrodynamically focus fluid streams into the beam waist of interrogation lasers.",
    targets: [
      "Channel Dimensional Accuracy: ±200 nm",
      "Optical Window Surface Roughness: Ra < 15 nm",
      "Burst Pressure Resistance: > 4 bar",
      "Dead Volume Target: < 50 nL"
    ],
    images: [
      { src: "assets/images/optofluidic.jpg", caption: "Micro-scale Optofluidic Channel CAD Render" }
    ],
    outcome: "Successfully fabricated monolithic chips on the UpNano system; demonstrated stable fluid flow and unobstructed optical transmission without micro-leaking under pressure."
  },

  "mechanical-systems": {
    title: "Mechanical Systems & Hardware",
    category: "CAD / Product Development",
    objective: "Design, document, and prototype modular laboratory enclosures, optical fixtures, and production-ready mechanical hardware.",
    approach: [
      { label: "Modularity", desc: "Interlocking slot-and-rail architecture for rapid re-configuration." },
      { label: "DFM & Fabrication", desc: "Optimized for 3-axis CNC milling, laser cutting, and sheet metal bending." },
      { label: "GD&T Documentation", desc: "Complete drawing packages per ASME Y14.5 with defined datums and tolerance bounds." },
      { label: "Prototyping", desc: "Rapid FDM/SLA fit verification before final aluminum CNC machining." }
    ],
    engineeringDetails: "Enclosure panels utilize precision labyrinth seals along mating edges, eliminating ambient stray light infiltration for sensitive photon detectors.",
    targets: [
      "Interchangeability: 100% modular component compatibility",
      "Machining Setup Reduction: Minimal multi-axis re-clamp operations",
      "Light Leakage: Complete ambient light attenuation"
    ],
    images: [
      { src: "assets/images/chassis.jpg", caption: "Modular Mechanical Enclosure CAD Drawing" }
    ],
    outcome: "Standardized mechanical parts catalog deployed across multiple projects, shortening prototyping lead times by 40%."
  }
};

// ==========================================================================
// 2. THREE.JS CAD WORKBENCH CLASS
// ==========================================================================
class CADWorkbench {
  constructor(container) {
    this.container = container;
    this.viewport = container.querySelector('.cad-canvas-viewport');
    this.loader = container.querySelector('.cad-loader-screen');
    this.coordsEl = container.querySelector('[data-coords]');
    this.modelSrc = container.dataset.modelSrc;
    this.projectId = container.closest('.workstation-card')?.dataset.projectId || '';

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.modelGroup = new THREE.Group();

    this.autoRotate = true;
    this.isInteracting = false;
    this.idleTimeout = null;
    this.isWireframe = false;

    this.initHUD();
    this.initScene();
  }

  initScene() {
    if (!this.viewport) return;

    const width = this.viewport.clientWidth || 800;
    const height = this.viewport.clientHeight || 520;

    // 1. Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x08090d);

    // 2. Camera
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.set(3.2, 2.4, 4.0);

    // 3. Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.3;
    this.renderer.shadowMap.enabled = true;
    this.viewport.appendChild(this.renderer.domElement);

    // 4. Lighting Rig (Technical studio)
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x00e5ff, 1.4);
    keyLight.position.set(5, 8, 5);
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.85);
    fillLight.position.set(-6, -3, -5);
    this.scene.add(fillLight);

    const topRim = new THREE.DirectionalLight(0xffffff, 0.5);
    topRim.position.set(0, 10, 0);
    this.scene.add(topRim);

    // Subtle Engineering Grid
    const grid = new THREE.GridHelper(10, 20, 0x00e5ff, 0x1a202c);
    grid.position.y = -0.9;
    this.scene.add(grid);

    // 5. Controls
    if (typeof THREE.OrbitControls !== 'undefined') {
      this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.05;

      this.controls.addEventListener('start', () => {
        this.isInteracting = true;
        clearTimeout(this.idleTimeout);
      });

      this.controls.addEventListener('end', () => {
        clearTimeout(this.idleTimeout);
        this.idleTimeout = setTimeout(() => {
          this.isInteracting = false;
        }, 2200);
      });

      this.controls.addEventListener('change', () => {
        if (this.coordsEl && this.camera) {
          const x = this.camera.position.x.toFixed(2);
          const y = this.camera.position.y.toFixed(2);
          const z = this.camera.position.z.toFixed(2);
          this.coordsEl.textContent = `X: ${x} | Y: ${y} | Z: ${z}`;
        }
      });
    }

    this.scene.add(this.modelGroup);

    // 6. Load Geometry
    this.loadGLTFGeometry();

    // 7. Event listeners
    window.addEventListener('resize', () => this.onResize());
    this.animate();
  }

  loadGLTFGeometry() {
    if (this.modelSrc && typeof THREE.GLTFLoader !== 'undefined') {
      const loader = new THREE.GLTFLoader();

      // Extract base path for .bin and texture resolving
      const lastSlashIdx = this.modelSrc.lastIndexOf('/');
      let filename = this.modelSrc;
      if (lastSlashIdx !== -1) {
        const basePath = this.modelSrc.substring(0, lastSlashIdx + 1);
        loader.setPath(basePath);
        loader.setResourcePath(basePath);
        filename = this.modelSrc.substring(lastSlashIdx + 1);
      }

      loader.load(
        filename,
        (gltf) => {
          this.setupLoadedModel(gltf.scene);
        },
        (xhr) => {
          if (xhr.lengthComputable) {
            const percent = Math.round((xhr.loaded / xhr.total) * 100);
            const statusEl = this.loader?.querySelector('.loader-status');
            if (statusEl) statusEl.textContent = `STREAMING GLTF DATA (${percent}%)...`;
          }
        },
        () => {
          // If file not yet in folder, generate clean procedural CAD assembly
          this.buildProceduralCADFallback();
        }
      );
    } else {
      this.buildProceduralCADFallback();
    }
  }

  setupLoadedModel(sceneObj) {
    const box = new THREE.Box3().setFromObject(sceneObj);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 2.4 / (maxDim || 1);

    sceneObj.scale.setScalar(scale);
    sceneObj.position.sub(center.multiplyScalar(scale));

    sceneObj.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (!child.material.map) {
          child.material.roughness = 0.35;
          child.material.metalness = 0.75;
        }
      }
    });

    this.modelGroup.add(sceneObj);
    this.hideLoader();
  }

  buildProceduralCADFallback() {
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1b2028, metalness: 0.85, roughness: 0.3 });
    const silverMetal = new THREE.MeshStandardMaterial({ color: 0x5a6578, metalness: 0.9, roughness: 0.2 });
    const cyanAccent = new THREE.MeshStandardMaterial({ color: 0x00e5ff, metalness: 0.5, roughness: 0.2 });

    if (this.projectId === 'pm-fiber-splicer') {
      // Base plate
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.2, 1.6), darkMetal);
      this.modelGroup.add(base);

      // Linear translation stage
      const stage = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.3, 1.2), silverMetal);
      stage.position.y = 0.25;
      this.modelGroup.add(stage);

      // Theta rotation spindle
      const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.4, 32), silverMetal);
      spindle.rotation.z = Math.PI / 2;
      spindle.position.set(0, 0.6, 0);
      this.modelGroup.add(spindle);

      // Ceramic V-Groove holder
      const vGroove = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.2, 0.5), cyanAccent);
      vGroove.position.set(0, 0.65, 0);
      this.modelGroup.add(vGroove);

      // Micrometer adjustment screws
      const mic1 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.8, 16), silverMetal);
      mic1.rotation.z = Math.PI / 2;
      mic1.position.set(1.2, 0.25, 0);
      this.modelGroup.add(mic1);

    } else if (this.projectId === 'quila-deployment') {
      // 19" 4U Chassis Body
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.0, 1.8), darkMetal);
      this.modelGroup.add(chassis);

      // Rack Mounting Flanges (Ears)
      const earL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 0.15), silverMetal);
      earL.position.set(-1.45, 0, 0.9);
      const earR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 0.15), silverMetal);
      earR.position.set(1.45, 0, 0.9);
      this.modelGroup.add(earL, earR);

      // Optical Isolation Plate
      const optPlate = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.06, 1.4), cyanAccent);
      optPlate.position.set(0, 0.1, 0);
      this.modelGroup.add(optPlate);

    } else {
      // Optofluidic Monolithic Micro-Device
      const chip = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.35, 1.3), new THREE.MeshPhysicalMaterial({
        color: 0x00e5ff,
        transmission: 0.65,
        opacity: 1,
        transparent: true,
        roughness: 0.15,
        metalness: 0.1
      }));
      this.modelGroup.add(chip);

      // Microfluidic Inlets/Outlets
      for (let x = -0.5; x <= 0.5; x += 1.0) {
        const port = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 16), silverMetal);
        port.position.set(x, 0.3, 0);
        this.modelGroup.add(port);
      }
    }

    this.hideLoader();
  }

  hideLoader() {
    if (this.loader) {
      this.loader.style.opacity = '0';
      setTimeout(() => {
        this.loader.style.display = 'none';
      }, 250);
    }
  }

  initHUD() {
    const wireBtn = this.container.querySelector('.toggle-wire-btn');
    const rotBtn = this.container.querySelector('.toggle-rot-btn');
    const resetBtn = this.container.querySelector('.reset-cam-btn');
    const fsBtn = this.container.querySelector('.fs-btn');

    if (wireBtn) {
      wireBtn.addEventListener('click', () => {
        this.isWireframe = !this.isWireframe;
        wireBtn.classList.toggle('active', this.isWireframe);
        this.modelGroup.traverse((child) => {
          if (child.isMesh) {
            child.material.wireframe = this.isWireframe;
          }
        });
      });
    }

    if (rotBtn) {
      rotBtn.addEventListener('click', () => {
        this.autoRotate = !this.autoRotate;
        rotBtn.classList.toggle('active', this.autoRotate);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (this.controls && this.camera) {
          this.camera.position.set(3.2, 2.4, 4.0);
          this.controls.target.set(0, 0, 0);
          this.controls.update();
        }
      });
    }

    if (fsBtn) {
      fsBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
          this.container.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen();
        }
      });
    }
  }

  onResize() {
    if (!this.renderer || !this.camera || !this.viewport) return;
    const width = this.viewport.clientWidth;
    const height = this.viewport.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.controls) {
      this.controls.update();
    }

    if (this.autoRotate && !this.isInteracting && this.modelGroup) {
      this.modelGroup.rotation.y += 0.005;
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

// ==========================================================================
// 3. PAGE INITIALIZATION & MODAL HANDLERS
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {

  // Mobile Navigation Drawer Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerItems = document.querySelectorAll('.drawer-item');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });

    drawerItems.forEach(item => {
      item.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
      });
    });
  }

  // Initialize all CAD Workstations
  const workstationElements = document.querySelectorAll('.cad-workstation:not(.static-render-mode)');
  workstationElements.forEach(el => new CADWorkbench(el));

  // Case Study Modal System
  const modal = document.getElementById('csModal');
  const modalBody = document.getElementById('csModalBody');
  const closeBtn = document.getElementById('csCloseBtn');
  const triggerBtns = document.querySelectorAll('.open-case-study-btn');

  function openCaseStudy(projId) {
    const data = CASE_STUDY_DB[projId];
    if (!data) return;

    let stepsHtml = data.approach.map(step => `
      <div class="step-card">
        <span class="label">${step.label}:</span>
        <span>${step.desc}</span>
      </div>
    `).join('');

    let targetsHtml = data.targets.map(target => `
      <li><span>▪</span> ${target}</li>
    `).join('');

    let galleryHtml = data.images.map(img => `
      <div class="gallery-unit">
        <img src="${img.src}" alt="${img.caption}" class="lightbox-trigger" />
        <div class="gallery-caption">${img.caption}</div>
      </div>
    `).join('');

    modalBody.innerHTML = `
      <div class="cs-header">
        <span class="cs-cat-tag">${data.category}</span>
        <h2 class="cs-heading">${data.title}</h2>
      </div>

      <div class="cs-block">
        <h3 class="cs-block-title">PROJECT OBJECTIVE</h3>
        <p class="cs-body-text">${data.objective}</p>
      </div>

      <div class="cs-block">
        <h3 class="cs-block-title">DESIGN APPROACH & KINEMATICS</h3>
        <div class="cs-steps-grid">${stepsHtml}</div>
      </div>

      <div class="cs-block">
        <h3 class="cs-block-title">ENGINEERING & FABRICATION DETAILS</h3>
        <p class="cs-body-text">${data.engineeringDetails}</p>
      </div>

      <div class="cs-block">
        <h3 class="cs-block-title">TECHNICAL SPECIFICATIONS & TARGETS</h3>
        <ul class="matrix-list">${targetsHtml}</ul>
      </div>

      <div class="cs-block">
        <h3 class="cs-block-title">CAD SCHEMATICS & PROTOTYPES</h3>
        <div class="cs-gallery">${galleryHtml}</div>
      </div>

      <div class="cs-block">
        <h3 class="cs-block-title">OUTCOME & VALIDATION</h3>
        <p class="cs-body-text">${data.outcome}</p>
      </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    bindLightboxTriggers();
  }

  function closeCaseStudy() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', () => openCaseStudy(btn.dataset.target));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeCaseStudy);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCaseStudy();
    });
  }

  // Lightbox Handler
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxLabel = document.getElementById('lightboxLabel');
  const lightboxClose = document.getElementById('lightboxClose');

  function bindLightboxTriggers() {
    document.querySelectorAll('.lightbox-trigger').forEach(img => {
      img.onclick = () => {
        lightboxImg.src = img.src;
        lightboxLabel.textContent = img.alt || "CAD Engineering Detail";
        lightbox.classList.add('active');
      };
    });
  }

  bindLightboxTriggers();
  if (lightboxClose) lightboxClose.onclick = () => lightbox.classList.remove('active');
  if (lightbox) {
    lightbox.onclick = (e) => {
      if (e.target === lightbox) lightbox.classList.remove('active');
    };
  }

  // Escape key listener
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCaseStudy();
      if (lightbox) lightbox.classList.remove('active');
    }
  });
});