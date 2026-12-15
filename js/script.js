(() => {
  'use strict';

  const EMAIL_ADDRESS = 'glimgraphix@gmail.com';

  /* ========================================================================
     1. Verified Portfolio Plan Data (5 Actual Uploaded Designs)
     ======================================================================== */
  const PLANS = [
    {
      title: 'Commercial Food-Prep & Storage Facility Plan',
      shortRef: 'SAMPLE 01 // COMMERCIAL',
      category: 'Commercial',
      previewSrc: 'assets/images/previews/Commercial%20Facility%20Evacuation%20Plan.png',
      fullSrc: 'assets/images/originals/Commercial%20Facility%20Evacuation%20Plan.png',
      alt: 'Commercial food-prep and storage facility evacuation diagram showing primary and alternative exit routes, fire equipment icons, extinguisher suitability chart, and 5-stage evacuation procedure',
      description:
        'Commercial kitchen & cold-storage evacuation diagram with 5-stage procedure sidebar and extinguisher suitability chart.',
      comparePoints: [
        'Multi-zone layout covering Food Prep, Kitchen, Freezer, ICE, and Delivery Storage',
        'Distinct primary (solid green) and alternative (dotted) exit pathways',
        'Right-hand 5-stage Emergency Evacuation Procedure & mobility guidance sidebar',
        'Bottom strip combining equipment legend, extinguisher chart, and R.A.C.E. steps'
      ],
      annotations: [
        { x: 31, y: 54, label: 'Orientation Marker', note: 'High-contrast "YOU ARE HERE" pin anchors viewer orientation immediately beside the main exit corridor.' },
        { x: 20, y: 58, label: 'Primary Exit Route', note: 'Bold green directional arrow leads clearly out of the interior corridor toward the outdoor Assembly Area.' },
        { x: 86, y: 36, label: '5-Stage Procedure Sidebar', note: 'Structured right-side panel organizes Stage 1 through Stage 5 instructions with clean typographic hierarchy.' },
        { x: 48, y: 88, label: 'Extinguisher Matrix & Legend', note: 'Bottom reference band pairs crisp vector equipment symbols with a color-coded extinguisher suitability table.' }
      ]
    },
    {
      title: 'Hospitality & Recreation Complex Escape Plan',
      shortRef: 'SAMPLE 02 // HOSPITALITY',
      category: 'Hospitality',
      previewSrc: 'assets/images/previews/Large%20Facility%20Escape%20Plan.png',
      fullSrc: 'assets/images/originals/Large%20Facility%20Escape%20Plan.png',
      alt: 'Large multi-wing hospitality and recreation complex escape plan covering lobby, pool, gym, spa suite, meeting room, and eatery with corridor directional routing',
      description:
        'Multi-wing facility escape layout spanning lobby, pool, gym, spa suite, and eatery with overview inset map.',
      comparePoints: [
        'Expansive L-shaped multi-wing layout (Pool, Gym, Lobby, Spa Suite, Meeting Room, Eatery)',
        'Continuous green directional corridor routing across long hallways',
        'Dedicated Overview Plan inset box showing building footprint and Assembly Point',
        'High-detail multi-wing vector drafting designed for large-format wall mounting'
      ],
      annotations: [
        { x: 52, y: 24, label: 'Building Overview Inset', note: 'Simplified gray silhouette inset helps guests orient themselves across the entire multi-wing complex.' },
        { x: 13, y: 24, label: 'Emergency Resources Key', note: 'Top-left legend box highlights First Aid, Fire Extinguishers, Fire Alarm Pulls, and the "YOU ARE HERE" triangle.' },
        { x: 86, y: 38, label: 'Multi-Wing Corridor Flow', note: 'Consistent green arrows guide circulation cleanly through the spa wing and connecting corridors.' },
        { x: 17, y: 81, label: 'Assembly Point Callout', note: 'Prominent exterior Assembly Point icon anchors the bottom-left perimeter path outside the pool and lobby.' }
      ]
    },
    {
      title: 'School & Educational Facility Escape Plan',
      shortRef: 'SAMPLE 03 // EDUCATIONAL',
      category: 'Educational',
      previewSrc: 'assets/images/previews/School%20Evacuation%20Plan.png',
      fullSrc: 'assets/images/originals/School%20Evacuation%20Plan.png',
      alt: 'School and educational facility emergency escape plan showing classrooms, auditorium seating, computer labs, offices, and Standing Evacuation Orders sidebar',
      description:
        'Institutional floor plan with Standing Evacuation Orders for fire & tornado guidance and color-coded exit routes.',
      comparePoints: [
        'Detailed institutional floor plan (Classrooms, Auditorium, Computer Labs, Art Room, Offices)',
        'Left-side Standing Evacuation Orders covering both Fire and Tornado guidance',
        'Color-coded primary exit routes (green) and alternative routes (magenta dashed)',
        'Clear restroom, elevator lobby, and reception landmarks for quick orientation'
      ],
      annotations: [
        { x: 8, y: 34, label: 'Standing Evacuation Orders', note: 'Dedicated left sidebar separates concise Fire and Tornado bullet guidance for staff and students.' },
        { x: 69, y: 30, label: 'You Are Here & Routes', note: 'Prominent marker near the staff area pairs solid green primary and dashed magenta alternative route lines.' },
        { x: 52, y: 54, label: 'Auditorium & Classrooms', note: 'Subtle muted seating geometry preserves room recognition without competing against bright exit lines.' },
        { x: 20, y: 76, label: 'Exterior Assembly Point', note: 'Large green Assembly Point icon sits clearly outside the reception and elevator lobby exits.' }
      ]
    },
    {
      title: 'Multi-Unit Apartment Evacuation Plan',
      shortRef: 'SAMPLE 04 // RESIDENTIAL',
      category: 'Residential',
      previewSrc: 'assets/images/previews/Apartment%20Evacuation%20Plan.png',
      fullSrc: 'assets/images/originals/Apartment%20Evacuation%20Plan.png',
      alt: 'Multi-unit apartment evacuation diagram for Unit 302 Level Three showing stairwell exits, lift separation, street-level site plan, and extinguisher usage guide',
      description:
        'Unit 302 Level Three apartment diagram with stairwell exit routing, street-level site plan, and R.A.C.E. panel.',
      comparePoints: [
        'Clean residential unit layout (Living/Dining, Kitchen, 2 Bedrooms, Terrace, Lift, Stairwell)',
        'Right-hand Site Plan inset with street names, compass orientation, and Assembly Area',
        'Equipment callouts (hose reel, under-sink extinguisher & blanket) clearly linked by leader lines',
        'Bottom band integrating R.A.C.E. response, full symbol legend, and extinguisher usage matrix'
      ],
      annotations: [
        { x: 41, y: 48, label: 'Unit Orientation Pin', note: 'Central "YOU ARE HERE" marker sits in the Living/Dining zone with direct visual lines to the stairwell exits.' },
        { x: 25, y: 52, label: 'Stairwell & Lift Separation', note: 'Clear exit routing directs occupants toward stairwells while distinctly labeling the adjacent lift.' },
        { x: 86, y: 38, label: 'Street-Level Site Plan', note: 'Right-hand site inset shows Simpson Street, Bardo Ln, Darrbrook Road, compass north, and the Assembly Area.' },
        { x: 62, y: 88, label: 'Extinguisher & R.A.C.E. Guide', note: 'Structured bottom footer combines PASS extinguisher steps, suitability matrix, and emergency legend.' }
      ]
    },
    {
      title: 'Single-Family Residential Evacuation Plan',
      shortRef: 'SAMPLE 05 // RESIDENTIAL',
      category: 'Residential',
      previewSrc: 'assets/images/previews/Residential%20property.png',
      fullSrc: 'assets/images/originals/Residential%20property.png',
      alt: 'Single-family residential property emergency evacuation diagram with primary and secondary exit arrows, driveway assembly map, R.A.C.E. procedure, and symbol legend',
      description:
        'Single-family home evacuation diagram with primary/secondary exit arrows, driveway assembly map, and legend.',
      comparePoints: [
        'Minimalist residential home layout (Garage, Living, Dining, Kitchen, 2 Bedrooms, Alfresco)',
        'Distinct Primary (dark green) and Secondary (olive dotted) exit arrows',
        'Bottom street-level inset locating the Assembly Point in front of the driveway',
        'Right-hand R.A.C.E. procedure sidebar, emergency dial callout, and compact legend'
      ],
      annotations: [
        { x: 31, y: 46, label: 'Primary & Secondary Routes', note: 'Two distinct dotted arrow styles separate the primary front exit path from the secondary alfresco exit.' },
        { x: 54, y: 54, label: 'Kitchen Safety Equipment', note: 'Fire Blanket (FB) and 4.5 kg ABE extinguisher icons are placed cleanly beside the kitchen workspace.' },
        { x: 59, y: 86, label: 'Driveway Assembly Map', note: 'Dedicated street-level inset clearly marks the residential parcel and front driveway Assembly Point.' },
        { x: 88, y: 30, label: 'R.A.C.E. & Emergency Panel', note: 'Right sidebar pairs color-blocked R.A.C.E. steps with a high-visibility emergency dial callout and legend.' }
      ]
    }
  ];

  /* ========================================================================
     2. Footer Year, Mobile Drawer, Nav Active Tracking, Scroll Reveals
     ======================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.hidden = !open;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      setDrawerOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileDrawer.hidden) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  const navLinks = document.querySelectorAll('[data-nav]');
  const trackedIds = ['home', 'portfolio', 'problem-solution', 'walkthrough', 'symbols', 'services', 'process', 'contact', 'faq'];
  const trackedSections = trackedIds.map((id) => document.getElementById(id)).filter(Boolean);

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
          });
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    trackedSections.forEach((sec) => navObserver.observe(sec));
  }

  const revealItems = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     3. Phase 3: Hero Interactive Workspace Plan Switcher
     ======================================================================== */
  const heroTabs = document.querySelectorAll('[data-hero-plan]');
  const heroImg = document.getElementById('hero-preview-img');
  const heroTitle = document.getElementById('hero-plan-title');
  const heroSheetRef = document.getElementById('hero-sheet-ref');
  const heroOpenBtn = document.getElementById('hero-open-explorer');

  heroTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.getAttribute('data-hero-plan'));
      const plan = PLANS[idx];
      if (!plan) return;

      heroTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (heroImg) {
        heroImg.style.opacity = '0.35';
        window.setTimeout(() => {
          heroImg.src = plan.previewSrc;
          heroImg.alt = plan.alt;
          heroImg.style.opacity = '1';
        }, prefersReducedMotion ? 0 : 120);
      }
      if (heroTitle) heroTitle.textContent = plan.title;
      if (heroSheetRef) heroSheetRef.textContent = plan.shortRef;
      if (heroOpenBtn) heroOpenBtn.setAttribute('data-lightbox-index', String(idx));
    });
  });

  /* ========================================================================
     4. Phase 4: Editorial Showcase Category Filtering
     ======================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const caseStudies = document.querySelectorAll('.case-study');
  const caseDiptych = document.querySelector('.case-diptych');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });

      caseStudies.forEach((card) => {
        card.hidden = selected !== 'all' && card.getAttribute('data-category') !== selected;
      });

      if (caseDiptych) {
        const anyVisible = Array.from(caseDiptych.querySelectorAll('.case-study')).some((c) => !c.hidden);
        caseDiptych.hidden = !anyVisible;
      }
    });
  });

  /* ========================================================================
     5. Phase 5: Advanced Interactive Plan Explorer (Zoom + Pan + Fullscreen + Mini-Nav)
     ======================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxShell = document.getElementById('lightbox-shell');
  const lightboxViewport = document.getElementById('lightbox-viewport');
  const lightboxCanvas = document.getElementById('lightbox-canvas');
  const lightboxImage = document.getElementById('lightbox-image');
  const annotationsLayer = document.getElementById('annotations-layer');
  const annotationReadout = document.getElementById('annotation-readout');
  const annotationsToggleBtn = document.getElementById('annotations-toggle-btn');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxDesc = document.getElementById('lightbox-description');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const zoomReadout = document.getElementById('zoom-readout');
  const zoomInBtn = document.getElementById('zoom-in-btn');
  const zoomOutBtn = document.getElementById('zoom-out-btn');
  const zoomResetBtn = document.getElementById('zoom-reset-btn');
  const fullscreenBtn = document.getElementById('fullscreen-btn');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const miniNavBtns = document.querySelectorAll('[data-mini-plan]');

  let currentIndex = 0;
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let annotationsVisible = true;
  let lastTrigger = null;

  function updateTransform() {
    if (lightboxCanvas) {
      lightboxCanvas.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
    }
    if (zoomReadout) {
      zoomReadout.textContent = `${Math.round(zoom * 100)}%`;
    }
  }

  function setZoom(nextZoom) {
    zoom = Math.min(3, Math.max(1, Number(nextZoom.toFixed(2))));
    if (zoom === 1) {
      panX = 0;
      panY = 0;
    }
    updateTransform();
  }

  function syncAnnotationsBounds() {
    if (!annotationsLayer || !lightboxImage || !lightboxImage.offsetWidth) return;
    annotationsLayer.style.left = `${lightboxImage.offsetLeft}px`;
    annotationsLayer.style.top = `${lightboxImage.offsetTop}px`;
    annotationsLayer.style.width = `${lightboxImage.offsetWidth}px`;
    annotationsLayer.style.height = `${lightboxImage.offsetHeight}px`;
    annotationsLayer.style.right = 'auto';
    annotationsLayer.style.bottom = 'auto';
  }

  function renderAnnotations(plan) {
    if (!annotationsLayer) return;
    annotationsLayer.innerHTML = '';
    plan.annotations.forEach((ann, idx) => {
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'annotation-pin';
      pin.style.left = `${ann.x}%`;
      pin.style.top = `${ann.y}%`;
      pin.textContent = String(idx + 1);
      pin.setAttribute('aria-label', `${ann.label}: ${ann.note}`);
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        annotationsLayer.querySelectorAll('.annotation-pin').forEach((p) => p.classList.remove('is-active'));
        pin.classList.add('is-active');
        if (annotationReadout) {
          annotationReadout.textContent = `Pin ${idx + 1} — ${ann.label}: ${ann.note}`;
        }
      });
      annotationsLayer.appendChild(pin);
    });
    annotationsLayer.classList.toggle('is-hidden', !annotationsVisible);
    syncAnnotationsBounds();
  }

  function renderLightbox(index) {
    currentIndex = (index + PLANS.length) % PLANS.length;
    const plan = PLANS[currentIndex];
    zoom = 1;
    panX = 0;
    panY = 0;
    updateTransform();

    if (lightboxImage) {
      lightboxImage.onload = syncAnnotationsBounds;
      lightboxImage.src = plan.fullSrc;
      lightboxImage.alt = plan.alt;
    }
    if (lightboxTitle) lightboxTitle.textContent = plan.title;
    if (lightboxCategory) lightboxCategory.textContent = plan.category;
    if (lightboxDesc) lightboxDesc.textContent = plan.description;
    if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${PLANS.length}`;
    if (annotationReadout) {
      annotationReadout.textContent =
        'Tip: Zoom in and drag the plan to inspect details, or click any numbered amber pin to read a design note.';
    }
    miniNavBtns.forEach((btn) => {
      const active = Number(btn.getAttribute('data-mini-plan')) === currentIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderAnnotations(plan);
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox || typeof lightbox.showModal !== 'function') return;
    lastTrigger = triggerEl || null;
    renderLightbox(index);
    lightbox.showModal();
  }

  function closeLightbox() {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    if (!lightbox || !lightbox.open) return;
    lightbox.close();
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('[data-lightbox-index]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.getAttribute('data-lightbox-index'));
      if (!Number.isNaN(idx)) openLightbox(idx, trigger);
    });
  });

  miniNavBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-mini-plan'));
      if (!Number.isNaN(idx)) renderLightbox(idx);
    });
  });

  if (annotationsToggleBtn) {
    annotationsToggleBtn.addEventListener('click', () => {
      annotationsVisible = !annotationsVisible;
      annotationsToggleBtn.setAttribute('aria-pressed', String(annotationsVisible));
      annotationsToggleBtn.textContent = `Annotations: ${annotationsVisible ? 'On' : 'Off'}`;
      if (annotationsLayer) annotationsLayer.classList.toggle('is-hidden', !annotationsVisible);
    });
  }

  if (zoomInBtn) zoomInBtn.addEventListener('click', () => setZoom(zoom + 0.35));
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => setZoom(zoom - 0.35));
  if (zoomResetBtn) zoomResetBtn.addEventListener('click', () => setZoom(1));
  if (prevBtn) prevBtn.addEventListener('click', () => renderLightbox(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderLightbox(currentIndex + 1));
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  if (fullscreenBtn && lightboxShell) {
    fullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        lightboxShell.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });
  }

  if (lightboxViewport) {
    lightboxViewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.annotation-pin')) return;
      isDragging = true;
      dragStartX = e.clientX - panX;
      dragStartY = e.clientY - panY;
      lightboxViewport.classList.add('is-dragging');
      lightboxViewport.setPointerCapture?.(e.pointerId);
    });

    lightboxViewport.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      panX = e.clientX - dragStartX;
      panY = e.clientY - dragStartY;
      updateTransform();
    });

    const endDrag = () => {
      isDragging = false;
      lightboxViewport.classList.remove('is-dragging');
    };
    lightboxViewport.addEventListener('pointerup', endDrag);
    lightboxViewport.addEventListener('pointercancel', endDrag);

    lightboxViewport.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        setZoom(zoom + (e.deltaY < 0 ? 0.2 : -0.2));
      },
      { passive: false }
    );
  }

  window.addEventListener('resize', () => {
    if (lightbox && lightbox.open) syncAnnotationsBounds();
  });

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        renderLightbox(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        renderLightbox(currentIndex + 1);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoom(zoom + 0.35);
      } else if (e.key === '-') {
        e.preventDefault();
        setZoom(zoom - 0.35);
      } else if (e.key === '0') {
        e.preventDefault();
        setZoom(1);
      }
    });
  }

  /* ========================================================================
     6. Phase 6: Interactive 5-Step Plan Walkthrough (with Full Plan Reset)
     ======================================================================== */
  const WALKTHROUGH_STEPS = [
    { left: 14, top: 25, width: 50, height: 45, tag: 'Step 1: Building Layout' },
    { left: 16, top: 44, width: 28, height: 26, tag: 'Step 2: Escape Routes' },
    { left: 36, top: 28, width: 39, height: 28, tag: 'Step 3: Exit & Safety Symbols' },
    { left: 75, top: 18, width: 22, height: 45, tag: 'Step 4: Assembly Area & Site Plan' },
    { left: 2, top: 77, width: 74, height: 20, tag: 'Step 5: Legend & Procedure Band' }
  ];

  const wtHighlight = document.getElementById('walkthrough-highlight');
  const wtTag = document.getElementById('walkthrough-tag');
  const wtCounter = document.getElementById('walkthrough-counter');
  const wtProgressFill = document.getElementById('wt-progress-fill');
  const wtStepBtns = document.querySelectorAll('[data-wt-step]');
  const wtPrevBtn = document.getElementById('wt-prev-btn');
  const wtNextBtn = document.getElementById('wt-next-btn');
  const wtFullBtn = document.getElementById('wt-full-btn');
  let wtIndex = 0;

  function setWalkthroughStep(idx) {
    wtIndex = (idx + WALKTHROUGH_STEPS.length) % WALKTHROUGH_STEPS.length;
    const step = WALKTHROUGH_STEPS[wtIndex];
    if (wtHighlight) {
      wtHighlight.classList.remove('is-hidden');
      wtHighlight.style.left = `${step.left}%`;
      wtHighlight.style.top = `${step.top}%`;
      wtHighlight.style.width = `${step.width}%`;
      wtHighlight.style.height = `${step.height}%`;
    }
    if (wtTag) wtTag.textContent = step.tag;
    if (wtCounter) wtCounter.textContent = `STEP ${wtIndex + 1} OF ${WALKTHROUGH_STEPS.length}`;
    if (wtProgressFill) wtProgressFill.style.width = `${((wtIndex + 1) / WALKTHROUGH_STEPS.length) * 100}%`;
    wtStepBtns.forEach((btn, i) => {
      const active = i === wtIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  wtStepBtns.forEach((btn) => {
    btn.addEventListener('click', () => setWalkthroughStep(Number(btn.getAttribute('data-wt-step'))));
  });
  if (wtPrevBtn) wtPrevBtn.addEventListener('click', () => setWalkthroughStep(wtIndex - 1));
  if (wtNextBtn) wtNextBtn.addEventListener('click', () => setWalkthroughStep(wtIndex + 1));
  if (wtFullBtn) {
    wtFullBtn.addEventListener('click', () => {
      if (wtHighlight) wtHighlight.classList.add('is-hidden');
      if (wtCounter) wtCounter.textContent = 'FULL UNMODIFIED PLAN VIEW';
    });
  }

  /* ========================================================================
     7. Phase 7: Interactive 7-Symbol Explorer (with Live Portfolio Link)
     ======================================================================== */
  const SYMBOLS = {
    exit: {
      tag: 'WAYFINDING SYMBOL',
      name: 'Emergency Exit',
      meaning: 'Indicates a designated doorway or egress point used to leave the building or reach a protected stairwell.',
      placement: 'Placed directly at exterior exit doors, stairwell entries, and corridor egress points along primary and alternative routes.',
      example: 'Featured clearly along corridor exits in the Commercial Food-Prep & Storage Facility Plan.',
      planIndex: 0
    },
    route: {
      tag: 'DIRECTIONAL INDICATOR',
      name: 'Escape Route',
      meaning: 'Shows the displayed travel direction from interior zones toward designated emergency exits.',
      placement: 'Drawn along hallways, corridors, and stairwells using solid or dashed directional lines to differentiate primary and alternative routes.',
      example: 'Demonstrated across multi-wing corridors in the Hospitality & Recreation Complex Escape Plan.',
      planIndex: 1
    },
    extinguisher: {
      tag: 'FIRE EQUIPMENT',
      name: 'Fire Extinguisher',
      meaning: 'Marks the location of a portable fire extinguisher (often paired with an extinguisher suitability chart in the legend band).',
      placement: 'Positioned along corridor walls, near kitchens, electrical rooms, or storage entries based on supplied building information.',
      example: 'Shown with an extinguisher suitability chart in the Commercial Facility & Apartment Evacuation Plans.',
      planIndex: 0
    },
    alarm: {
      tag: 'ALERTING EQUIPMENT',
      name: 'Fire Alarm / Manual Call Point',
      meaning: 'Identifies manual fire alarm pull stations or break-glass alarm call points.',
      placement: 'Commonly placed near primary exits, lobbies, stairwell approaches, and main corridors.',
      example: 'Included in the Emergency Resources key of the Hospitality & Recreation Complex Escape Plan.',
      planIndex: 1
    },
    firstaid: {
      tag: 'MEDICAL SUPPORT',
      name: 'First Aid Point',
      meaning: 'Indicates the displayed location of a first aid kit or medical supply station.',
      placement: 'Typically placed in lobbies, reception desks, staff areas, or commercial prep zones.',
      example: 'Highlighted in the Lobby zone of the Hospitality Complex Plan and equipment bar of the Commercial Plan.',
      planIndex: 1
    },
    assembly: {
      tag: 'EXTERIOR GATHERING',
      name: 'Assembly Point',
      meaning: 'Marks the designated outdoor meeting location shown outside the building footprint or on an accompanying site plan.',
      placement: 'Displayed in exterior margin space or within a street-level Site Plan / Overview inset.',
      example: 'Displayed in the street-level Site Plan inset of the Multi-Unit Apartment & Residential Home Plans.',
      planIndex: 3
    },
    youarehere: {
      tag: 'ORIENTATION ANCHOR',
      name: 'You Are Here Marker',
      meaning: 'Shows the exact viewing location of the mounted diagram so the reader can orient the floor plan immediately.',
      placement: 'Placed at the specific corridor, lobby, or unit wall where each individual printed plan will be installed.',
      example: 'Prominently positioned as a central orientation pin in the Multi-Unit Apartment & School Escape Plans.',
      planIndex: 2
    }
  };

  const symbolBtns = document.querySelectorAll('[data-symbol]');
  const symTag = document.getElementById('symbol-category-tag');
  const symName = document.getElementById('symbol-name');
  const symMeaning = document.getElementById('symbol-meaning');
  const symPlacement = document.getElementById('symbol-placement');
  const symExample = document.getElementById('symbol-example');
  const symInspectBtn = document.getElementById('symbol-inspect-btn');

  symbolBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-symbol');
      const data = SYMBOLS[key];
      if (!data) return;

      symbolBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (symTag) symTag.textContent = data.tag;
      if (symName) symName.textContent = data.name;
      if (symMeaning) symMeaning.textContent = data.meaning;
      if (symPlacement) symPlacement.textContent = data.placement;
      if (symExample) symExample.textContent = data.example;
      if (symInspectBtn) symInspectBtn.setAttribute('data-lightbox-index', String(data.planIndex));
    });
  });

  /* ========================================================================
     8. Genuine Design Detail Comparison
     ======================================================================== */
  const compareLeftSelect = document.getElementById('compare-left');
  const compareRightSelect = document.getElementById('compare-right');

  function renderCompareSide(side, planIndex) {
    const plan = PLANS[planIndex];
    if (!plan) return;
    const img = document.getElementById(`compare-img-${side}`);
    const cat = document.getElementById(`compare-cat-${side}`);
    const title = document.getElementById(`compare-title-${side}`);
    const list = document.getElementById(`compare-points-${side}`);

    if (img) {
      img.src = plan.previewSrc;
      img.alt = plan.alt;
    }
    if (cat) cat.textContent = plan.category;
    if (title) title.textContent = plan.title;
    if (list) {
      list.innerHTML = '';
      plan.comparePoints.forEach((pt) => {
        const li = document.createElement('li');
        li.textContent = pt;
        list.appendChild(li);
      });
    }
  }

  if (compareLeftSelect && compareRightSelect) {
    renderCompareSide('left', Number(compareLeftSelect.value));
    renderCompareSide('right', Number(compareRightSelect.value));
    compareLeftSelect.addEventListener('change', () => renderCompareSide('left', Number(compareLeftSelect.value)));
    compareRightSelect.addEventListener('change', () => renderCompareSide('right', Number(compareRightSelect.value)));
  }

  /* ========================================================================
     9. Interactive 5-Step Process Timeline
     ======================================================================== */
  const PROCESS_STEPS = [
    {
      tag: 'STEP 01 OF 05',
      title: 'Requirement Collection',
      desc: 'You share your building type, number of floors, preferred layout orientation, emergency contact numbers, and any existing floor plans or sketches using the Guided Consultation below.'
    },
    {
      tag: 'STEP 02 OF 05',
      title: 'Review of Supplied Building Information',
      desc: 'I review your supplied architectural drawings, sketches, room labels, exit locations, safety equipment placements, and assembly point details to clarify scope before drafting begins.'
    },
    {
      tag: 'STEP 03 OF 05',
      title: 'Design Preparation in CorelDRAW',
      desc: 'Your floor plan is drafted cleanly in vector format with high-contrast escape routes, consistent safety symbols, site or assembly insets, and structured emergency procedure panels.'
    },
    {
      tag: 'STEP 04 OF 05',
      title: 'Client Feedback & Agreed Revisions',
      desc: 'You inspect the visual draft to verify room names, route directions, "You Are Here" points, and text details, and I apply any agreed refinements cleanly.'
    },
    {
      tag: 'STEP 05 OF 05',
      title: 'Final Print-Ready File Delivery',
      desc: 'Once approved, your finalized evacuation plans are delivered as crisp, high-resolution print-ready PDF files (with any additional optional formats discussed beforehand).'
    }
  ];

  const timelineNodes = document.querySelectorAll('[data-process-step]');
  const timelineProgress = document.getElementById('timeline-progress');
  const processStepTag = document.getElementById('process-step-tag');
  const processStepTitle = document.getElementById('process-step-title');
  const processStepDesc = document.getElementById('process-step-desc');

  timelineNodes.forEach((node) => {
    node.addEventListener('click', () => {
      const idx = Number(node.getAttribute('data-process-step'));
      const data = PROCESS_STEPS[idx];
      if (!data) return;

      timelineNodes.forEach((n, i) => {
        const active = i === idx;
        n.classList.toggle('is-active', active);
        n.setAttribute('aria-selected', String(active));
      });
      if (timelineProgress) timelineProgress.style.width = `${((idx + 1) / PROCESS_STEPS.length) * 100}%`;
      if (processStepTag) processStepTag.textContent = data.tag;
      if (processStepTitle) processStepTitle.textContent = data.title;
      if (processStepDesc) processStepDesc.textContent = data.desc;
    });
  });

  /* ========================================================================
     10. Phase 10: Conversational 7-Step Studio Consultation & Live Brief
     ======================================================================== */
  const CONSULT_TITLES = [
    'STEP 01 OF 07 // BUILDING TYPE',
    'STEP 02 OF 07 // PROJECT SIZE',
    'STEP 03 OF 07 // EXISTING FLOOR PLAN',
    'STEP 04 OF 07 // PROJECT REQUIREMENT',
    'STEP 05 OF 07 // DELIVERABLES',
    'STEP 06 OF 07 // ADDITIONAL NOTES',
    'STEP 07 OF 07 // CONTACT INFORMATION'
  ];

  const builderForm = document.getElementById('brief-builder-form');
  const consultPanes = document.querySelectorAll('[data-consult-pane]');
  const stepPills = document.querySelectorAll('[data-goto-step]');
  const consultLabel = document.getElementById('consult-step-label');
  const consultProgress = document.getElementById('consult-progress-fill');
  const consultPrevBtn = document.getElementById('consult-prev-btn');
  const consultNextBtn = document.getElementById('consult-next-btn');
  const briefOutput = document.getElementById('brief-output');
  const formStatus = document.getElementById('form-status');
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  const emailBriefBtn = document.getElementById('email-brief-btn');
  const voiceNotesBtn = document.getElementById('voice-notes-btn');

  let consultStep = 0;

  function setStatus(message, isError) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.toggle('is-error', Boolean(isError));
    formStatus.classList.toggle('is-success', !isError);
  }

  function showConsultStep(idx) {
    consultStep = Math.max(0, Math.min(consultPanes.length - 1, idx));
    consultPanes.forEach((pane, i) => {
      const active = i === consultStep;
      pane.hidden = !active;
      pane.classList.toggle('is-active', active);
    });
    stepPills.forEach((pill, i) => {
      pill.classList.toggle('is-active', i === consultStep);
      pill.classList.toggle('is-done', i < consultStep);
    });
    if (consultLabel) consultLabel.textContent = CONSULT_TITLES[consultStep];
    if (consultProgress) consultProgress.style.width = `${((consultStep + 1) / consultPanes.length) * 100}%`;
    if (consultPrevBtn) consultPrevBtn.disabled = consultStep === 0;
    if (consultNextBtn) {
      consultNextBtn.textContent = consultStep === consultPanes.length - 1 ? 'Review Final Brief ✓' : 'Next Step →';
    }
  }

  function collectBriefData() {
    const getRadio = (name) => document.querySelector(`input[name="${name}"]:checked`)?.value || 'Not selected';
    const formats = Array.from(document.querySelectorAll('input[name="formats"]:checked')).map((el) => el.value);
    return {
      buildingType: getRadio('buildingType'),
      floors: getRadio('floors'),
      hasPlan: getRadio('hasPlan'),
      projectType: getRadio('projectType'),
      formats: formats.length ? formats : ['Print-Ready PDF (Confirmed Standard)'],
      notes: document.getElementById('b-notes')?.value.trim() || 'None specified yet',
      name: document.getElementById('b-name')?.value.trim() || '[Your name]',
      email: document.getElementById('b-email')?.value.trim() || '[Your email / preferred contact]'
    };
  }

  function formatProjectBrief(d) {
    return [
      'GLIM GRAPHIX — FIRE EVACUATION PLAN PROJECT BRIEF',
      '=================================================',
      `Client: ${d.name}`,
      `Contact: ${d.email}`,
      '',
      'PROJECT REQUIREMENTS',
      `• Building Type: ${d.buildingType}`,
      `• Project Size: ${d.floors}`,
      `• Existing Floor Plan: ${d.hasPlan}`,
      `• Requirement: ${d.projectType}`,
      `• Deliverables: ${d.formats.join(', ')}`,
      '',
      'ADDITIONAL NOTES',
      d.notes,
      '',
      '(Note: Inquiry brief only — pricing and timeline are confirmed after reviewing supplied files.)'
    ].join('\n');
  }

  function refreshBriefPreview() {
    if (!briefOutput) return '';
    const text = formatProjectBrief(collectBriefData());
    briefOutput.textContent = text;
    return text;
  }

  if (consultPrevBtn) consultPrevBtn.addEventListener('click', () => showConsultStep(consultStep - 1));
  if (consultNextBtn) {
    consultNextBtn.addEventListener('click', () => {
      if (consultStep < consultPanes.length - 1) {
        showConsultStep(consultStep + 1);
      } else {
        refreshBriefPreview();
        setStatus('Your project brief is ready on the right. Copy it to paste into WhatsApp or open a prefilled email.', false);
      }
    });
  }

  stepPills.forEach((pill) => {
    pill.addEventListener('click', () => showConsultStep(Number(pill.getAttribute('data-goto-step'))));
  });

  // Pre-fill from Editorial "Request Similar Design" & Service buttons
  document.querySelectorAll('[data-request-similar]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-request-similar');
      const radio = document.querySelector(`input[name="buildingType"][value="${val}"]`);
      if (radio) radio.checked = true;
      showConsultStep(0);
      refreshBriefPreview();
      document.getElementById('contact')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      setStatus(`Pre-selected "${val}" in Step 1 of the consultation.`, false);
    });
  });

  document.querySelectorAll('[data-select-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-select-service');
      const radio = document.querySelector(`input[name="projectType"][value="${val}"]`);
      if (radio) radio.checked = true;
      showConsultStep(3);
      refreshBriefPreview();
      document.getElementById('contact')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      setStatus(`Pre-selected "${val}" in Step 4 of the consultation.`, false);
    });
  });

  if (builderForm) {
    showConsultStep(0);
    refreshBriefPreview();
    builderForm.addEventListener('input', refreshBriefPreview);
    builderForm.addEventListener('change', refreshBriefPreview);
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const text = refreshBriefPreview();
      try {
        await navigator.clipboard.writeText(text);
        setStatus('Project brief copied to clipboard! You can now paste it directly into WhatsApp or Fiverr.', false);
      } catch {
        setStatus('Clipboard access was blocked. You can select and copy the brief text directly from the preview box.', true);
      }
    });
  }

  if (emailBriefBtn) {
    emailBriefBtn.addEventListener('click', () => {
      const d = collectBriefData();
      const text = refreshBriefPreview();
      const subject = encodeURIComponent(`Fire Evacuation Plan Inquiry — ${d.buildingType}`);
      window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${encodeURIComponent(text)}`;
      setStatus(`Opening your email app addressed to ${EMAIL_ADDRESS}.`, false);
    });
  }

  // Optional Browser Speech-to-Text Dictation (shown only when supported)
  const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognitionAPI && voiceNotesBtn) {
    voiceNotesBtn.hidden = false;
    let recognition = null;
    let listening = false;

    voiceNotesBtn.addEventListener('click', () => {
      if (listening && recognition) {
        recognition.stop();
        return;
      }
      recognition = new SpeechRecognitionAPI();
      recognition.lang = 'en-US';
      recognition.interimResults = false;

      recognition.onstart = () => {
        listening = true;
        voiceNotesBtn.classList.add('is-listening');
        voiceNotesBtn.textContent = 'Stop Dictation';
      };
      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript || '';
        const notesEl = document.getElementById('b-notes');
        if (notesEl && transcript) {
          notesEl.value = notesEl.value ? `${notesEl.value} ${transcript}` : transcript;
          refreshBriefPreview();
        }
      };
      recognition.onend = () => {
        listening = false;
        voiceNotesBtn.classList.remove('is-listening');
        voiceNotesBtn.textContent = 'Dictate Notes';
      };
      recognition.onerror = () => {
        listening = false;
        voiceNotesBtn.classList.remove('is-listening');
        voiceNotesBtn.textContent = 'Dictate Notes';
      };
      recognition.start();
    });
  }
})();
