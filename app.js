(() => {
  const data = window.PORTFOLIO_DATA || { videos: [], images: [], chocolates: { images: [], reelIds: [] } };
  const videos = data.videos || [];
  const images = data.images || [];
  const chocoImages = (data.chocolates && data.chocolates.images) || [];
  const chocoReelIds = (data.chocolates && data.chocolates.reelIds) || [];

  const marqueeStage = document.getElementById("videoMarquee");
  const marqueeTrack = document.getElementById("videoTrack");
  const pauseBtn = document.getElementById("marqueePauseBtn");
  const prevBtn = document.getElementById("marqueePrevBtn");
  const nextBtn = document.getElementById("marqueeNextBtn");
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));

  const cmPhotoGrid = document.getElementById("cmPhotoGrid");
  const cmReelsGrid = document.getElementById("cmReelsGrid");
  const galleryGrid = document.getElementById("galleryGrid");

  const clipModal = document.getElementById("clipModal");
  const clipModalTag = document.getElementById("clipModalTag");
  const clipModalTitle = document.getElementById("clipModalTitle");
  const clipModalSummary = document.getElementById("clipModalSummary");
  const clipModalSpecs = document.getElementById("clipModalSpecs");
  const clipModalDetails = document.getElementById("clipModalDetails");
  const clipModalMedia = document.getElementById("clipModalMedia");
  const clipModalIg = document.getElementById("clipModalIg");
  const clipModalLocalNote = document.getElementById("clipModalLocalNote");
  const clipModalPrev = document.getElementById("clipModalPrev");
  const clipModalNext = document.getElementById("clipModalNext");
  const clipModalClose = document.getElementById("clipModalClose");

  const lightboxModal = document.getElementById("imageLightbox");
  const lbTag = document.getElementById("lbTag");
  const lbImg = document.getElementById("lbImg");
  const lbTitle = document.getElementById("lbTitle");
  const lbNote = document.getElementById("lbNote");
  const lbTools = document.getElementById("lbTools");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  const lbClose = document.getElementById("lbClose");

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeFilter = "all";
  let userPaused = reducedMotion;
  let isHovered = false;
  let isFocusInside = false;
  let isDragging = false;
  let isTouching = false;
  let suppressClick = false;
  let activeClipList = videos;
  let activeClipIndex = 0;
  let activeLightboxList = images;
  let activeImageIndex = 0;

  let scrollPos = 0;
  let lastFrameTime = 0;
  let isInternalScroll = false;
  let manualCooldownUntil = 0;
  let nudgeAnim = null;
  const AUTO_SPEED = 42; // px per second

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function aspectClass(aspect) {
    if (aspect === "16/9") return "aspect-16-9";
    if (aspect === "4/5") return "aspect-4-5";
    if (aspect === "1/1") return "aspect-1-1";
    return "";
  }

  function createVideoCard(clip, isClone) {
    const card = el(
      "button",
      `video-card tone-${clip.tone || "warm"} ${aspectClass(clip.aspect)}`.trim()
    );
    card.type = "button";
    card.dataset.clipId = clip.id;
    if (isClone) {
      card.classList.add("marquee-clone");
      card.setAttribute("aria-hidden", "true");
      card.tabIndex = -1;
    } else {
      card.setAttribute("aria-label", `${clip.number}: ${clip.title}. Abrir ficha del video`);
    }

    const top = el("div", "vc-top");
    top.append(
      el("span", "vc-num", clip.number),
      el("span", "vc-badge", clip.categoryLabel || clip.category)
    );

    const poster = el("div", "vc-poster");
    const img = document.createElement("img");
    img.src = clip.poster;
    img.alt = isClone ? "" : clip.posterAlt || clip.title;
    img.loading = "lazy";
    poster.appendChild(img);

    const overlay = el("div", "vc-overlay");
    const pillsTop = el("div", "vc-pills-top");
    if (clip.inputImage) {
      pillsTop.appendChild(el("span", "vc-pill", "Entrada → Resultado"));
    } else {
      pillsTop.appendChild(el("span", ""));
    }
    if (clip.duration) {
      pillsTop.appendChild(el("span", "vc-pill", clip.duration));
    }

    const overlayFoot = el("div", "vc-overlay-foot");
    overlayFoot.append(
      el("span", "vc-play", clip.videoSrc ? "▶ Reproducir / Ficha" : "▶ Ver proceso"),
      el("span", "", clip.aspect || "9:16")
    );

    overlay.append(pillsTop, overlayFoot);
    poster.appendChild(overlay);

    const body = el("div", "vc-body");
    body.appendChild(el("h3", "vc-title", clip.title));
    if (clip.summary) {
      body.appendChild(el("p", "vc-summary", clip.summary));
    }

    if (Array.isArray(clip.tools) && clip.tools.length) {
      const toolsWrap = el("div", "vc-tools");
      clip.tools.slice(0, 3).forEach((tool) => {
        toolsWrap.appendChild(el("span", "vc-tool", tool));
      });
      body.appendChild(toolsWrap);
    }

    card.append(top, poster, body);
    return card;
  }

  function getLoopWidth() {
    if (!marqueeTrack) return 0;
    const firstClone = marqueeTrack.querySelector(".marquee-clone");
    return firstClone ? firstClone.offsetLeft : marqueeTrack.scrollWidth / 2;
  }

  function normalizeScroll(pos, loopWidth) {
    if (!loopWidth || loopWidth <= 0) return 0;
    return ((pos % loopWidth) + loopWidth) % loopWidth;
  }

  function setStageScroll(pos) {
    if (!marqueeStage) return;
    const loopWidth = getLoopWidth();
    scrollPos = loopWidth > 0 ? normalizeScroll(pos, loopWidth) : Math.max(0, pos);
    isInternalScroll = true;
    marqueeStage.scrollLeft = scrollPos;
    isInternalScroll = false;
  }

  function renderMarquee() {
    if (!marqueeTrack) return;
    activeClipList =
      activeFilter === "all"
        ? videos
        : videos.filter((v) => v.category === activeFilter);

    marqueeTrack.innerHTML = "";
    if (!activeClipList.length) return;

    const fragment = document.createDocumentFragment();
    activeClipList.forEach((clip) => fragment.appendChild(createVideoCard(clip, false)));
    activeClipList.forEach((clip) => fragment.appendChild(createVideoCard(clip, true)));
    marqueeTrack.appendChild(fragment);

    nudgeAnim = null;
    setStageScroll(0);
  }

  function shouldAutoScroll() {
    const modalOpen = (clipModal && clipModal.open) || (lightboxModal && lightboxModal.open);
    if (userPaused || isHovered || isFocusInside || isDragging || isTouching || modalOpen) {
      return false;
    }
    if (nudgeAnim) return false;
    if (performance.now() < manualCooldownUntil) return false;
    return true;
  }

  function tickMarquee(now) {
    if (!lastFrameTime) lastFrameTime = now;
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    if (nudgeAnim) {
      const elapsed = now - nudgeAnim.startTime;
      const t = Math.min(1, elapsed / nudgeAnim.duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setStageScroll(nudgeAnim.from + nudgeAnim.delta * eased);
      if (t >= 1) nudgeAnim = null;
    } else if (shouldAutoScroll()) {
      setStageScroll(scrollPos + AUTO_SPEED * dt);
    }

    requestAnimationFrame(tickMarquee);
  }

  function nudgeMarquee(delta) {
    if (!marqueeStage) return;
    const current = marqueeStage.scrollLeft;
    scrollPos = current;
    nudgeAnim = {
      from: current,
      delta,
      startTime: performance.now(),
      duration: 320
    };
    manualCooldownUntil = performance.now() + 900;
  }

  function syncPauseState() {
    if (!pauseBtn) return;
    pauseBtn.setAttribute("aria-pressed", String(userPaused));
    pauseBtn.textContent = userPaused ? "▶ Reanudar" : "❚❚ Pausar";
  }

  function stopModalVideo() {
    if (!clipModalMedia) return;
    const vid = clipModalMedia.querySelector("video");
    if (vid) {
      vid.pause();
      vid.removeAttribute("src");
      vid.load();
    }
  }

  function openClipModalById(clipId, listOverride) {
    const list = Array.isArray(listOverride) && listOverride.length ? listOverride : activeClipList;
    activeClipList = list;
    const idx = list.findIndex((c) => c.id === clipId);
    activeClipIndex = idx >= 0 ? idx : 0;
    renderClipModal();
    if (!clipModal.open) clipModal.showModal();
    syncPauseState();
  }

  function buildOutputStage(clip) {
    const outCol = el("div", "io-out");
    outCol.appendChild(el("span", "io-label", clip.outputLabel || "Resultado"));

    if (clip.videoSrc) {
      const frame = el("div", "io-out-frame");
      frame.style.aspectRatio = clip.aspect || "9/16";
      const vid = document.createElement("video");
      vid.src = clip.videoSrc;
      vid.poster = clip.poster;
      vid.controls = true;
      vid.playsInline = true;
      vid.preload = "none";
      frame.appendChild(vid);
      outCol.appendChild(frame);
      return outCol;
    }

    const outFrame = el("a", "io-out-frame");
    outFrame.href = clip.instagramUrl || "#";
    outFrame.target = "_blank";
    outFrame.rel = "noopener";
    outFrame.style.aspectRatio = clip.aspect || "9/16";
    const outImg = document.createElement("img");
    outImg.src = clip.poster;
    outImg.alt = clip.posterAlt || clip.title;
    outFrame.appendChild(outImg);
    outCol.appendChild(outFrame);
    return outCol;
  }

  function renderClipModal() {
    const clip = activeClipList[activeClipIndex];
    if (!clip) return;

    stopModalVideo();
    clipModal.className = `clip-modal tone-${clip.tone || "warm"}`;
    clipModalTag.textContent = `${clip.number} · ${clip.tag}`;
    clipModalTitle.textContent = clip.title;
    clipModalSummary.textContent = clip.summary || "";
    clipModalSummary.style.display = clip.summary ? "block" : "none";

    clipModalSpecs.innerHTML = "";
    (clip.specs || []).forEach((s) => {
      const box = document.createElement("div");
      box.append(el("dt", "", s.label), el("dd", "", s.value));
      clipModalSpecs.appendChild(box);
    });

    clipModalDetails.innerHTML = "";
    if (clip.challenge) {
      const block = el("div", "p-block");
      block.append(
        el("h3", "p-sub", clip.challengeTitle || "El reto"),
        el("p", "", clip.challenge)
      );
      clipModalDetails.appendChild(block);
    }

    if (Array.isArray(clip.steps) && clip.steps.length) {
      const block = el("div", "p-block");
      block.appendChild(el("h3", "p-sub", "Proceso"));
      const ol = el("ol", "steps");
      clip.steps.forEach((step) => {
        const li = document.createElement("li");
        li.append(
          el("span", "step-tool", step.tool),
          el("span", "step-what", step.what)
        );
        ol.appendChild(li);
      });
      block.appendChild(ol);
      clipModalDetails.appendChild(block);
    }

    if (clip.extraText) {
      const block = el("div", "p-block");
      block.append(
        el("h3", "p-sub", clip.extraTitle || "Detalle"),
        el("p", "", clip.extraText)
      );
      clipModalDetails.appendChild(block);
    }

    clipModalMedia.innerHTML = "";
    if (clip.inputImage) {
      clipModalMedia.classList.remove("single-media");

      const inCol = el("div", "io-in");
      inCol.appendChild(el("span", "io-label", "Entrada"));
      const thumb = el("div", "io-thumb");
      const inImg = document.createElement("img");
      inImg.src = clip.inputImage;
      inImg.alt = clip.inputLabel || "Imagen de entrada";
      thumb.append(inImg, el("span", "", clip.inputLabel || "Entrada"));
      inCol.appendChild(thumb);

      clipModalMedia.append(inCol, buildOutputStage(clip));
    } else {
      clipModalMedia.classList.add("single-media");
      clipModalMedia.appendChild(buildOutputStage(clip));
    }

    if (clip.instagramUrl) {
      clipModalIg.href = clip.instagramUrl;
      clipModalIg.style.display = "inline-flex";
      clipModalLocalNote.style.display = "none";
    } else {
      clipModalIg.style.display = "none";
      clipModalLocalNote.style.display = "inline-block";
    }

    const single = activeClipList.length <= 1;
    clipModalPrev.disabled = single;
    clipModalNext.disabled = single;
  }

  function buildGalleryCards(list, targetGrid, extraClass, groupName) {
    if (!targetGrid) return;
    targetGrid.innerHTML = "";
    const fragment = document.createDocumentFragment();

    list.forEach((item, index) => {
      const card = el("button", `gallery-card ${extraClass || ""}`.trim());
      card.type = "button";
      card.dataset.imageIndex = String(index);
      card.dataset.imageGroup = groupName;
      card.setAttribute("aria-label", `Ampliar imagen: ${item.title}`);

      const frame = el("div", "gc-frame");
      if (item.aspect) frame.style.aspectRatio = item.aspect;
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || item.title;
      img.loading = "lazy";
      frame.append(img, el("span", "gc-zoom", "⤢ Ampliar"));

      const meta = el("div", "gc-meta");
      meta.append(
        el("div", "gc-tag", item.tag),
        el("h3", "gc-title", item.title),
        el("div", "gc-tools", item.tools || "")
      );

      card.append(frame, meta);
      fragment.appendChild(card);
    });

    targetGrid.appendChild(fragment);
  }

  function renderChocolatesSection() {
    buildGalleryCards(chocoImages, cmPhotoGrid, "cm-photo-card", "chocolates");

    if (!cmReelsGrid) return;
    cmReelsGrid.innerHTML = "";
    const reels = chocoReelIds
      .map((id) => videos.find((v) => v.id === id))
      .filter(Boolean);

    const fragment = document.createDocumentFragment();
    reels.forEach((clip) => {
      const btn = el("button", "cm-reel-card");
      btn.type = "button";
      btn.dataset.clipId = clip.id;
      btn.setAttribute("aria-label", `Reproducir reel: ${clip.title}`);

      const thumb = el("div", "cm-reel-thumb");
      const img = document.createElement("img");
      img.src = clip.poster;
      img.alt = clip.posterAlt || clip.title;
      img.loading = "lazy";
      thumb.appendChild(img);
      if (clip.duration) {
        thumb.appendChild(el("span", "cm-reel-dur", clip.duration));
      }

      const info = el("div", "cm-reel-info");
      info.append(
        el("div", "gc-tag", `${clip.number} · ${clip.tag}`),
        el("h4", "", clip.title),
        el("p", "", clip.summary || ""),
        el("div", "vc-tool", "▶ Reproducir y ver proceso")
      );

      btn.append(thumb, info);
      fragment.appendChild(btn);
    });
    cmReelsGrid.appendChild(fragment);
  }

  function openLightbox(list, index) {
    if (!list || !list.length) return;
    activeLightboxList = list;
    activeImageIndex = (index + list.length) % list.length;
    const item = list[activeImageIndex];
    lbTag.textContent = item.tag;
    lbImg.src = item.src;
    lbImg.alt = item.alt || item.title;
    lbTitle.textContent = item.title;
    lbNote.textContent = item.note || "";
    lbTools.textContent = item.tools || "";
    if (!lightboxModal.open) lightboxModal.showModal();
    syncPauseState();
  }

  // Event listeners
  if (marqueeTrack) {
    marqueeTrack.addEventListener("click", (e) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressClick = false;
        return;
      }
      const card = e.target.closest(".video-card");
      if (!card) return;
      const currentFiltered =
        activeFilter === "all"
          ? videos
          : videos.filter((v) => v.category === activeFilter);
      openClipModalById(card.dataset.clipId, currentFiltered);
    });
  }

  if (marqueeStage) {
    let dragStartX = 0;
    let dragStartScroll = 0;

    marqueeStage.addEventListener("dragstart", (e) => e.preventDefault());
    marqueeStage.addEventListener("mouseenter", () => { isHovered = true; });
    marqueeStage.addEventListener("mouseleave", () => { isHovered = false; });
    marqueeStage.addEventListener("focusin", () => { isFocusInside = true; });
    marqueeStage.addEventListener("focusout", () => { isFocusInside = false; });

    marqueeStage.addEventListener("touchstart", () => {
      isTouching = true;
      nudgeAnim = null;
    }, { passive: true });
    marqueeStage.addEventListener("touchend", () => {
      isTouching = false;
      manualCooldownUntil = performance.now() + 900;
    }, { passive: true });

    marqueeStage.addEventListener("scroll", () => {
      if (isInternalScroll) return;
      const loopWidth = getLoopWidth();
      const raw = marqueeStage.scrollLeft;
      if (loopWidth > 0 && raw >= loopWidth) {
        setStageScroll(raw);
      } else {
        scrollPos = raw;
      }
    }, { passive: true });

    marqueeStage.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && e.deltaX < 0 && marqueeStage.scrollLeft <= 1) {
        const loopWidth = getLoopWidth();
        if (loopWidth > 0) setStageScroll(loopWidth - 2);
      }
    }, { passive: true });

    marqueeStage.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      isDragging = true;
      suppressClick = false;
      nudgeAnim = null;
      dragStartX = e.clientX;
      dragStartScroll = marqueeStage.scrollLeft;
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 6) {
        suppressClick = true;
        marqueeStage.classList.add("is-dragging");
      }
      if (suppressClick) {
        setStageScroll(dragStartScroll - dx);
      }
    });

    window.addEventListener("mouseup", () => {
      if (!isDragging) return;
      isDragging = false;
      marqueeStage.classList.remove("is-dragging");
      if (suppressClick) {
        manualCooldownUntil = performance.now() + 700;
        setTimeout(() => { suppressClick = false; }, 50);
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => nudgeMarquee(-290));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => nudgeMarquee(290));
  }

  if (cmReelsGrid) {
    cmReelsGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".cm-reel-card");
      if (!card) return;
      const chocoReels = chocoReelIds
        .map((id) => videos.find((v) => v.id === id))
        .filter(Boolean);
      openClipModalById(card.dataset.clipId, chocoReels);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderMarquee();
    });
  });

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      userPaused = !userPaused;
      syncPauseState();
    });
  }

  if (clipModalPrev) {
    clipModalPrev.addEventListener("click", () => {
      activeClipIndex = (activeClipIndex - 1 + activeClipList.length) % activeClipList.length;
      renderClipModal();
    });
  }
  if (clipModalNext) {
    clipModalNext.addEventListener("click", () => {
      activeClipIndex = (activeClipIndex + 1) % activeClipList.length;
      renderClipModal();
    });
  }
  if (clipModalClose) {
    clipModalClose.addEventListener("click", () => clipModal.close());
  }
  if (clipModal) {
    clipModal.addEventListener("click", (e) => {
      if (e.target === clipModal) clipModal.close();
    });
    clipModal.addEventListener("close", () => {
      stopModalVideo();
      syncPauseState();
    });
  }

  if (cmPhotoGrid) {
    cmPhotoGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".gallery-card");
      if (!card) return;
      openLightbox(chocoImages, Number(card.dataset.imageIndex || 0));
    });
  }
  if (galleryGrid) {
    galleryGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".gallery-card");
      if (!card) return;
      openLightbox(images, Number(card.dataset.imageIndex || 0));
    });
  }
  if (lbPrev) {
    lbPrev.addEventListener("click", () => openLightbox(activeLightboxList, activeImageIndex - 1));
  }
  if (lbNext) {
    lbNext.addEventListener("click", () => openLightbox(activeLightboxList, activeImageIndex + 1));
  }
  if (lbClose) {
    lbClose.addEventListener("click", () => lightboxModal.close());
  }
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) lightboxModal.close();
    });
    lightboxModal.addEventListener("close", syncPauseState);
  }

  renderMarquee();
  syncPauseState();
  requestAnimationFrame(tickMarquee);
  renderChocolatesSection();
  buildGalleryCards(images, galleryGrid, "", "general");
})();
