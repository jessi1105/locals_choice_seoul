/**
 * K-Local AI Guide - Application Logic
 * Handles multilingual translations, course selection heuristics,
 * terminal AI simulation sequence, interactive Canvas-based neighborhood maps,
 * and simulated real-time tip regeneration.
 */

// Application State
const state = {
  lang: 'en',
  activeItinerary: [], // Selected places for the current generation
  activeDay: 1,        // Current day displayed in the timeline (1-indexed)
  selectedPlace: null, // Selected place detailed object
  isGenerating: false,
  canvasDrawnPlaces: [], // Screen coordinates of places on the canvas for click detection
  selectedPurposes: [],  // Selected categories (multi-select)
  selectedVibes: []       // Selected vibes (multi-select)
};

// Map center points & scales depending on selected region (for stylized canvas rendering)
const REGION_MAP_CONFIGS = {
  Seoul: { centerX: 250, centerY: 180, scale: 3000 },
  Busan: { centerX: 250, centerY: 180, scale: 3000 },
  Jeju: { centerX: 250, centerY: 180, scale: 3000 },
  Gyeongju: { centerX: 250, centerY: 180, scale: 3000 }
};

// Mock local tips for regeneration simulation
const MOCK_AI_TIPS = {
  en: [
    "Ask for the 'service' (free side dish) using the phrase 'Service juseyo' - local merchants love it!",
    "Visit around 3 PM. The sunlight filters through the alleyways perfectly, making it the prime time for photography.",
    "Look out for the hidden staircase at the back left corner; it leads to a quiet rooftop terrace not shown on tourist maps.",
    "The signature spicy pork is excellent, but local students always order it with double extra cheese topping on top.",
    "Show a student ID or Hanbok rental receipt; some neighboring stalls offer hidden 10% discounts for international tourists."
  ],
  ko: [
    "주인분께 '서비스 주세요'라고 말씀해보세요! 현지 시장 상인들이 아주 좋아하십니다.",
    "오후 3시쯤 방문하시면 골목길 사이로 햇살이 아주 예쁘게 들어와 최고의 포토타임을 가질 수 있습니다.",
    "건물 뒤편 왼쪽 구석에 숨겨진 계단을 찾아보세요. 관광 지도에 나오지 않는 조용한 루프탑 테라스로 이어집니다.",
    "시그니처 제육볶음도 맛있지만, 단골 대학생들은 항상 여기에 치즈 사리를 추가해서 먹습니다.",
    "학생증이나 한복 대여 영수증을 제시하면 주변 가게에서 외국인 전용 10% 할인 혜택을 줍니다."
  ],
  ja: [
    "店員さんに『サービス ジュセヨ（おまけ下さい）』と言ってみてください！地元の店主が喜んでおまけをくれますよ。",
    "午後3時頃の訪問がおすすめ。路地に差し込む光がとても綺麗で、最高の写真が撮れます。",
    "裏手の左奥にある隠し階段を探してみて。観光マップには載っていない静かな屋上テラスに出られます。",
    "名物の豚肉炒めも美味しいですが、地元の大学生はいつもチーズトッピングを追加して注文します。",
    "学生証や韓服のレンタル領収書を提示すると、周辺店舗で外国人限定の10%割引を受けられることがあります。"
  ],
  zh: [
    "试着对老板说“Service juseyo”（请给点赠 counsel）！当地商贩非常喜欢这样热情的互动。",
    "建议下午3点左右前往。阳光刚好洒进胡同，是绝佳的拍照时间。",
    "寻找建筑后方左侧角落的隐藏楼梯，它可以通往旅游地图上未标注的安静屋顶露台。",
    "招牌辣炒猪肉非常美味，但当地大学生总是会额外加一份芝士碎拌着吃。",
    "出示学生证或韩服租赁收据，周边的一些小店会为外籍游客提供隐藏的九折优惠。"
  ]
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  // Lucide Icons initialization
  lucide.createIcons();
  
  // Set default state parameters & translations
  applyTranslations();
  setupEventListeners();

  // Handle canvas resize
  window.addEventListener('resize', () => {
    if (state.activeItinerary.length > 0) {
      drawNeighborhoodMap();
    }
  });
});

// Setup Event Listeners
function setupEventListeners() {
  // Language button group
  document.getElementById('btn-lang-en').addEventListener('click', () => changeLanguage('en'));
  document.getElementById('btn-lang-ko').addEventListener('click', () => changeLanguage('ko'));
  document.getElementById('btn-lang-ja').addEventListener('click', () => changeLanguage('ja'));
  document.getElementById('btn-lang-zh').addEventListener('click', () => changeLanguage('zh'));

  // Course generation button
  document.getElementById('btn-generate-course').addEventListener('click', startCourseGenerationFlow);

  // Tip regeneration button
  document.getElementById('btn-regenerate-tips').addEventListener('click', simulateTipRegeneration);

  // Canvas click listener (interactivity)
  const canvas = document.getElementById('local-route-canvas');
  canvas.addEventListener('click', handleCanvasClick);

  // Multi-select custom handlers
  setupMultiSelectHandlers();
}

// Setup Multi-Select pill button toggle handlers
function setupMultiSelectHandlers() {
  // Purpose pills
  const purposeContainer = document.getElementById('purpose-pills');
  purposeContainer.querySelectorAll('.pill-btn').forEach(btn => {
    const value = btn.getAttribute('data-value');
    btn.addEventListener('click', () => {
      if (state.selectedPurposes.includes(value)) {
        // Don't deselect if it's the last one (keep at least one)
        if (state.selectedPurposes.length > 1) {
          state.selectedPurposes = state.selectedPurposes.filter(item => item !== value);
          btn.classList.remove('active');
        } else {
          showToast(state.lang === 'ko' ? "최소 하나의 목적은 선택해야 합니다." : "You must select at least one purpose.");
        }
      } else {
        state.selectedPurposes.push(value);
        btn.classList.add('active');
      }
    });
  });

  // Vibe pills
  const vibeContainer = document.getElementById('vibe-pills');
  vibeContainer.querySelectorAll('.pill-btn').forEach(btn => {
    const value = btn.getAttribute('data-value');
    btn.addEventListener('click', () => {
      if (state.selectedVibes.includes(value)) {
        // Don't deselect if it's the last one
        if (state.selectedVibes.length > 1) {
          state.selectedVibes = state.selectedVibes.filter(item => item !== value);
          btn.classList.remove('active');
        } else {
          showToast(state.lang === 'ko' ? "최소 하나의 분위기는 선택해야 합니다." : "You must select at least one vibe.");
        }
      } else {
        state.selectedVibes.push(value);
        btn.classList.add('active');
      }
    });
  });

  // Pre-select default values
  const defaultPurposes = ['cafe', 'food', 'sightseeing'];
  const defaultVibes = ['aesthetic', 'trendy'];

  defaultPurposes.forEach(val => {
    state.selectedPurposes.push(val);
    const btn = purposeContainer.querySelector(`.pill-btn[data-value="${val}"]`);
    if (btn) btn.classList.add('active');
  });

  defaultVibes.forEach(val => {
    state.selectedVibes.push(val);
    const btn = vibeContainer.querySelector(`.pill-btn[data-value="${val}"]`);
    if (btn) btn.classList.add('active');
  });
}

// Multi-lingual handler
function changeLanguage(langCode) {
  state.lang = langCode;
  
  // Update button active states
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.getElementById(`btn-lang-${langCode}`).classList.add('active');
  
  // Translate UI labels
  applyTranslations();
  
  // Re-render course items if generated
  if (state.activeItinerary.length > 0) {
    renderTimeline();
    renderDetailedCard();
    drawNeighborhoodMap();
  }
  
  showToast(state.lang === 'ko' ? "언어가 변경되었습니다." : "Language switched successfully.");
}

// Apply translated texts to DOM elements
function applyTranslations() {
  const dictionary = TRANSLATIONS[state.lang];
  
  // Set simple text elements
  document.getElementById('brand-title').innerText = dictionary.logo_title;
  document.getElementById('brand-subtitle').innerText = dictionary.logo_subtitle;
  document.getElementById('badge-status-text').innerText = dictionary.badge_status;
  document.getElementById('planner-section-title').innerText = dictionary.planner_title;
  
  // Form Labels & Select options
  document.getElementById('label-region').innerText = dictionary.label_region;
  document.getElementById('label-purpose').innerText = dictionary.label_purpose;
  document.getElementById('label-vibe').innerText = dictionary.label_vibe;
  document.getElementById('label-duration').innerText = dictionary.label_duration;
  
  // Select values translations (Form Inputs)
  document.getElementById('opt-purpose-cafe').innerHTML = `☕ ` + dictionary.purpose_cafe;
  document.getElementById('opt-purpose-food').innerHTML = `🍔 ` + dictionary.purpose_food;
  document.getElementById('opt-purpose-shopping').innerHTML = `🛍️ ` + dictionary.purpose_shopping;
  document.getElementById('opt-purpose-culture').innerHTML = `🏛️ ` + dictionary.purpose_culture;
  document.getElementById('opt-purpose-nature').innerHTML = `🌲 ` + dictionary.purpose_nature;
  document.getElementById('opt-purpose-sightseeing').innerHTML = `📸 ` + dictionary.purpose_sightseeing;

  document.getElementById('opt-vibe-aesthetic').innerHTML = `✨ ` + dictionary.vibe_aesthetic;
  document.getElementById('opt-vibe-traditional').innerHTML = `⛩️ ` + dictionary.vibe_traditional;
  document.getElementById('opt-vibe-nightview').innerHTML = `🌙 ` + dictionary.vibe_nightview;
  document.getElementById('opt-vibe-local').innerHTML = `🗺️ ` + dictionary.vibe_local;
  document.getElementById('opt-vibe-trendy').innerHTML = `🔥 ` + dictionary.vibe_trendy;

  // Select option duration tags
  const durationSelect = document.getElementById('select-duration');
  durationSelect.options[0].text = dictionary.duration_1;
  durationSelect.options[1].text = dictionary.duration_2;
  durationSelect.options[2].text = dictionary.duration_3;

  // Button text
  if (!state.isGenerating) {
    document.getElementById('btn-generate-text').innerText = dictionary.btn_generate;
  }

  // AI console messages
  document.getElementById('console-title').innerText = dictionary.console_title;
  document.getElementById('console-txt-1').innerText = dictionary.console_step_1;
  document.getElementById('console-txt-2').innerText = dictionary.console_step_2;
  document.getElementById('console-txt-3').innerText = dictionary.console_step_3;
  document.getElementById('console-txt-4').innerText = dictionary.console_step_4;

  // Empty state placeholder
  document.getElementById('empty-state-title').innerText = state.lang === 'ko' ? "한국 여행을 시작할 준비가 되셨나요?" : "Ready for Your Korean Adventure?";
  document.getElementById('empty-state-text').innerText = state.lang === 'ko' ? 
    "선호하는 지역, 일정, 분위기를 선택하고 생성 버튼을 누르면 외국인 방문객의 솔직한 인터뷰 데이터를 토대로 최적화된 동네 코스를 AI가 실시간으로 매칭해 드립니다." : 
    "Configure your destination, duration, and vibe, then click 'Generate' to construct your personalized local roadmap backed by real foreigner traveler insights.";

  // Results panel titles
  document.getElementById('timeline-panel-title').innerText = dictionary.timeline_title;
  document.getElementById('map-panel-title').innerText = dictionary.map_title;
  document.getElementById('legend-place-txt').innerText = dictionary.map_legend_place;
  document.getElementById('legend-path-txt').innerText = dictionary.map_legend_path;

  // Specs labels
  document.getElementById('lbl-spec-address').innerText = dictionary.info_address;
  document.getElementById('lbl-spec-english').innerText = dictionary.info_english;
  document.getElementById('lbl-spec-menu').innerText = dictionary.info_menu;
  document.getElementById('lbl-spec-subway').innerText = dictionary.info_subway;

  document.getElementById('lbl-interview-title').innerText = dictionary.info_reviews;
  document.getElementById('lbl-tip-title').innerText = dictionary.info_tip;
  document.getElementById('btn-regenerate-tips-txt').innerText = dictionary.btn_ai_regenerate;
  document.getElementById('detail-placeholder').innerText = dictionary.details_click_prompt;
}

// Display a floating Toast Notification
function showToast(message, isError = false) {
  const container = document.getElementById('global-toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${isError ? 'error' : ''}`;
  toast.innerHTML = `
    <i data-lucide="${isError ? 'alert-triangle' : 'info'}" style="width: 16px; height: 16px;"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  lucide.createIcons({ attrs: { 'stroke-width': 2 } });

  // Slide up and auto destroy
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    toast.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// Simulated AI Processing Pipeline
function startCourseGenerationFlow() {
  if (state.isGenerating) return;

  state.isGenerating = true;
  
  // Get planner configurations
  const region = document.getElementById('select-region').value;
  const duration = parseInt(document.getElementById('select-duration').value);

  // Validate selections
  if (state.selectedPurposes.length === 0) {
    showToast(state.lang === 'ko' ? "최소 하나의 여행 목적을 선택해주세요." : "Please select at least one Travel Purpose.", true);
    state.isGenerating = false;
    return;
  }
  if (state.selectedVibes.length === 0) {
    showToast(state.lang === 'ko' ? "최소 하나의 선호 분위기를 선택해주세요." : "Please select at least one Preferred Vibe.", true);
    state.isGenerating = false;
    return;
  }

  // Reset console step indicators
  const steps = ['1', '2', '3', '4'];
  steps.forEach(num => {
    const el = document.getElementById(`console-step-${num}`);
    el.className = 'console-step pending';
  });
  document.getElementById('console-progress-fill').style.width = '0%';

  // Show console view & hide standard states
  document.getElementById('workspace-empty-state').style.display = 'none';
  document.getElementById('results-workspace').style.display = 'none';
  document.getElementById('ai-console-block').style.display = 'block';

  // Update button text & disable
  const btnText = document.getElementById('btn-generate-text');
  btnText.innerText = TRANSLATIONS[state.lang].btn_generating;
  document.getElementById('btn-generate-course').disabled = true;

  // Core Course Recommendation Algorithm Heuristic
  const generatedCourse = runMatchingAlgorithm(region, duration, state.selectedPurposes, state.selectedVibes);
  state.activeItinerary = generatedCourse;
  state.activeDay = 1;
  if (generatedCourse.length > 0) {
    state.selectedPlace = generatedCourse[0];
  } else {
    state.selectedPlace = null;
  }

  // Chain of Console Steps Simulation
  executeConsoleStep(1, 25, () => {
    executeConsoleStep(2, 50, () => {
      executeConsoleStep(3, 75, () => {
        executeConsoleStep(4, 100, () => {
          // Final delay to complete animation
          setTimeout(() => {
            state.isGenerating = false;
            
            // Toggle screen displays
            document.getElementById('ai-console-block').style.display = 'none';
            document.getElementById('results-workspace').style.display = 'flex';
            document.getElementById('btn-generate-course').disabled = false;
            btnText.innerText = TRANSLATIONS[state.lang].btn_generate;

            // Render output views
            renderTimeline();
            renderDetailedCard();
            drawNeighborhoodMap();

            showToast(state.lang === 'ko' ? "성공적으로 코스가 매칭되었습니다!" : "AI Custom Course Generated!");
          }, 600);
        });
      });
    });
  });
}

// Executes a single console progress line
function executeConsoleStep(stepNumber, progressPercent, callback) {
  const currentStep = document.getElementById(`console-step-${stepNumber}`);
  currentStep.className = 'console-step active';
  lucide.createIcons();

  setTimeout(() => {
    currentStep.className = 'console-step done';
    document.getElementById('console-progress-fill').style.width = `${progressPercent}%`;
    lucide.createIcons();
    callback();
  }, 600);
}

// AI Matching & Route Geographic Sorting Algorithm
function runMatchingAlgorithm(region, durationDays, targetPurposes, targetVibes) {
  // 1. Gather all candidates in the selected region
  const regionPlaces = LOCAL_PLACES_DATA.filter(place => place.region === region);
  
  if (regionPlaces.length === 0) return [];

  // 2. Score candidates based on Vibe and Category matches
  const scoredPlaces = regionPlaces.map(place => {
    let score = 0;
    
    // Category Match (Strong preference)
    if (targetPurposes.includes(place.category)) {
      score += 50;
    }
    
    // Vibe match
    let vibeMatches = 0;
    place.vibes.forEach(v => {
      if (targetVibes.includes(v)) {
        vibeMatches++;
      }
    });
    score += vibeMatches * 20; // 20 points per matching vibe
    
    // Rating bonus
    score += place.rating * 4; // up to 20 pts
    
    return { ...place, matchScore: score };
  });

  // Sort candidates by matchScore descending
  scoredPlaces.sort((a, b) => b.matchScore - a.matchScore);

  // 3. Determine number of spots needed
  // 1 Day -> 3 spots, 2 Days -> 5 spots, 3 Days -> 7 spots
  const totalSlotsNeeded = durationDays === 1 ? 3 : (durationDays === 2 ? 5 : 7);
  const selectedSpots = [];

  // Grab the top scored spots up to the amount needed
  for (let i = 0; i < Math.min(totalSlotsNeeded, scoredPlaces.length); i++) {
    selectedSpots.push(scoredPlaces[i]);
  }

  // If we don't have enough matches in that region, pull back from general database
  if (selectedSpots.length < totalSlotsNeeded) {
    const backupPlaces = LOCAL_PLACES_DATA.filter(place => 
      place.region === region && !selectedSpots.some(s => s.id === place.id)
    );
    for (let i = 0; i < backupPlaces.length && selectedSpots.length < totalSlotsNeeded; i++) {
      selectedSpots.push(backupPlaces[i]);
    }
  }

  // 4. Sort spots geographically to minimize travel zigzag (Nearest-Neighbor sequence starting from first node)
  const sortedItinerary = [];
  if (selectedSpots.length > 0) {
    let current = selectedSpots[0];
    sortedItinerary.push(current);
    const unvisited = selectedSpots.slice(1);
    
    while (unvisited.length > 0) {
      let nearestIndex = 0;
      let minDistance = Infinity;
      
      for (let i = 0; i < unvisited.length; i++) {
        const d = Math.hypot(current.lat - unvisited[i].lat, current.lng - unvisited[i].lng);
        if (d < minDistance) {
          minDistance = d;
          nearestIndex = i;
        }
      }
      
      current = unvisited[nearestIndex];
      sortedItinerary.push(current);
      unvisited.splice(nearestIndex, 1);
    }
  }

  return sortedItinerary;
}

// Render Timeline Interface (Itinerary panel)
function renderTimeline() {
  const dictionary = TRANSLATIONS[state.lang];
  const totalDays = parseInt(document.getElementById('select-duration').value);
  
  // Render Day selection tabs
  const tabContainer = document.getElementById('day-tabs-container');
  tabContainer.innerHTML = '';
  
  for (let i = 1; i <= totalDays; i++) {
    const tab = document.createElement('button');
    tab.className = `day-tab ${state.activeDay === i ? 'active' : ''}`;
    tab.id = `tab-day-${i}`;
    tab.innerText = `${dictionary.day_prefix}${i}`;
    tab.addEventListener('click', () => {
      state.activeDay = i;
      renderTimeline();
      drawNeighborhoodMap();
    });
    tabContainer.appendChild(tab);
  }

  // Render nodes for the active day
  const timelineNodes = document.getElementById('course-timeline-nodes');
  timelineNodes.innerHTML = '';

  // Get index offsets based on active day
  // Day 1: spots 0, 1, 2
  // Day 2: spots 3, 4
  // Day 3: spots 5, 6
  let daySpots = [];
  let startIndex = 0;
  
  if (state.activeDay === 1) {
    daySpots = state.activeItinerary.slice(0, 3);
    startIndex = 0;
  } else if (state.activeDay === 2) {
    daySpots = state.activeItinerary.slice(3, 5);
    startIndex = 3;
  } else if (state.activeDay === 3) {
    daySpots = state.activeItinerary.slice(5, 7);
    startIndex = 5;
  }

  const slotLabels = [dictionary.slot_morning, dictionary.slot_afternoon, dictionary.slot_evening];

  daySpots.forEach((place, index) => {
    const absoluteIndex = startIndex + index;
    const isNodeActive = state.selectedPlace && state.selectedPlace.id === place.id;
    
    // Timeline Card Node
    const nodeEl = document.createElement('div');
    nodeEl.className = `timeline-node ${isNodeActive ? 'active' : ''}`;
    nodeEl.id = `timeline-node-${place.id}`;
    nodeEl.innerHTML = `
      <div class="node-dot"></div>
      <div class="node-card">
        <div class="node-slot">${slotLabels[index] || dictionary.slot_morning}</div>
        <div class="node-name">${place.name[state.lang] || place.name['en']}</div>
        <div class="node-meta">
          <span><i data-lucide="map-pin"></i> ${place.subRegion}</span>
          <span><i data-lucide="star" style="fill: var(--color-accent); stroke: var(--color-accent);"></i> ${place.rating}</span>
        </div>
      </div>
    `;

    // Click handler to select card details
    nodeEl.addEventListener('click', () => {
      state.selectedPlace = place;
      renderTimeline();
      renderDetailedCard();
      drawNeighborhoodMap();
    });

    timelineNodes.appendChild(nodeEl);

    // If there is another node ahead of this on the same day, draw walking distance indicator
    if (index < daySpots.length - 1) {
      const nextPlace = daySpots[index + 1];
      const distanceWalkMins = calculateWalkMinutes(place, nextPlace);
      
      const gapEl = document.createElement('div');
      gapEl.className = 'travel-gap';
      gapEl.id = `travel-gap-${place.id}-${nextPlace.id}`;
      gapEl.innerHTML = `
        <i data-lucide="footprints"></i>
        <span>${dictionary.map_walk_time}${distanceWalkMins} min</span>
      `;
      timelineNodes.appendChild(gapEl);
    }
  });

  lucide.createIcons();
}

// Calculate walk duration between locations
function calculateWalkMinutes(p1, p2) {
  // Abstract coordinates mapping delta
  const latDelta = Math.abs(p1.lat - p2.lat) * 111000; // in meters approx
  const lngDelta = Math.abs(p1.lng - p2.lng) * 88000;
  const meters = Math.round(Math.hypot(latDelta, lngDelta));
  // Walking speed 80 meters per min
  const mins = Math.max(3, Math.round(meters / 80));
  return mins;
}

// Render Detailed Profile Card for selected place
function renderDetailedCard() {
  const dictionary = TRANSLATIONS[state.lang];
  const activeContent = document.getElementById('detail-active-content');
  const placeholder = document.getElementById('detail-placeholder');

  if (!state.selectedPlace) {
    activeContent.style.display = 'none';
    placeholder.style.display = 'block';
    return;
  }

  placeholder.style.display = 'none';
  activeContent.style.display = 'flex';

  const place = state.selectedPlace;

  // Large Image
  document.getElementById('detail-img').src = place.image;
  document.getElementById('detail-img').alt = place.name[state.lang];
  document.getElementById('detail-rating-val').innerText = place.rating;

  // Texts translations
  document.getElementById('detail-name').innerText = place.name[state.lang] || place.name['en'];
  document.getElementById('detail-subregion').innerText = `${place.region} / ${place.subRegion}`;
  document.getElementById('detail-desc').innerText = place.description[state.lang] || place.description['en'];

  // Grid Specs
  document.getElementById('spec-address-val').innerText = place.foreignerInfo.subwayExit;
  document.getElementById('spec-english-val').innerText = place.foreignerInfo.staffEnglish;
  document.getElementById('spec-menu-val').innerText = place.foreignerInfo.englishMenu;
  document.getElementById('spec-subway-val').innerText = place.foreignerInfo.cardsAccepted ? "Accepted (Card/QR)" : "Cash Preferred";

  // Customer Interview
  const review = place.reviews[0] || { traveler: "Sarah (USA)", quote: "Very friendly and authentic!", tip: "Order the signature menu." };
  document.getElementById('interview-quote-val').innerText = `"${review.quote}"`;
  document.getElementById('interview-author-val').innerText = `- ${review.traveler}`;
  document.getElementById('local-tip-content-val').innerText = review.tip;

  lucide.createIcons();
}

// Local Canvas Map Drawing
function drawNeighborhoodMap() {
  const canvas = document.getElementById('local-route-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const rect = canvas.parentNode.getBoundingClientRect();
  
  // Set dimensions for high DPI sharpness
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = (rect.width * 0.6) * dpr; // aspect ratio 16:10
  ctx.scale(dpr, dpr);

  const displayWidth = rect.width;
  const displayHeight = rect.width * 0.6;

  // Clear background
  ctx.fillStyle = '#f3f6f1';
  ctx.fillRect(0, 0, displayWidth, displayHeight);

  // 1. Draw grid background lines
  ctx.strokeStyle = 'rgba(18, 29, 14, 0.03)';
  ctx.lineWidth = 1;
  const gridSize = 40;
  for (let x = 0; x < displayWidth; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, displayHeight);
    ctx.stroke();
  }
  for (let y = 0; y < displayHeight; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(displayWidth, y);
    ctx.stroke();
  }

  // Get current active day spots
  let daySpots = [];
  if (state.activeDay === 1) {
    daySpots = state.activeItinerary.slice(0, 3);
  } else if (state.activeDay === 2) {
    daySpots = state.activeItinerary.slice(3, 5);
  } else if (state.activeDay === 3) {
    daySpots = state.activeItinerary.slice(5, 7);
  }

  if (daySpots.length === 0) return;

  // 2. Map coordinates relative to the canvas
  // Calculate bounding box of active day spots to fit nicely in canvas
  let minLat = Infinity, maxLat = -Infinity;
  let minLng = Infinity, maxLng = -Infinity;

  daySpots.forEach(s => {
    if (s.lat < minLat) minLat = s.lat;
    if (s.lat > maxLat) maxLat = s.lat;
    if (s.lng < minLng) minLng = s.lng;
    if (s.lng > maxLng) maxLng = s.lng;
  });

  // Padding to ensure dots are not on border edges
  const latSpan = maxLat - minLat || 0.01;
  const lngSpan = maxLng - minLng || 0.01;

  // Store canvas coordinates of drawn places for click detection
  state.canvasDrawnPlaces = [];

  // Generate mapping functions
  const padding = 60;
  const getX = (lng) => padding + ((lng - minLng) / lngSpan) * (displayWidth - padding * 2);
  const getY = (lat) => displayHeight - padding - ((lat - minLat) / latSpan) * (displayHeight - padding * 2);

  // 3. Draw simulated neighborhood background streets
  ctx.strokeStyle = '#dbe3da';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  // Draw randomized abstract road networks connecting standard intersections
  ctx.beginPath();
  // Draw primary boulevard
  ctx.moveTo(0, displayHeight * 0.4);
  ctx.quadraticCurveTo(displayWidth * 0.5, displayHeight * 0.3, displayWidth, displayHeight * 0.5);
  ctx.stroke();
  
  // Secondary pathways cross
  ctx.beginPath();
  ctx.moveTo(displayWidth * 0.2, 0);
  ctx.lineTo(displayWidth * 0.45, displayHeight);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(displayWidth * 0.75, 0);
  ctx.lineTo(displayWidth * 0.6, displayHeight);
  ctx.stroke();

  // 4. Draw route path lines between place nodes (Dotted Neon Coral Red)
  if (daySpots.length > 1) {
    ctx.strokeStyle = '#ff4e6e';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    
    daySpots.forEach((spot, idx) => {
      const cx = getX(spot.lng);
      const cy = getY(spot.lat);
      if (idx === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    });
    ctx.stroke();
    ctx.setLineDash([]); // Reset dash
  }

  // 5. Draw place nodes
  daySpots.forEach((spot, idx) => {
    const cx = getX(spot.lng);
    const cy = getY(spot.lat);
    const isSelected = state.selectedPlace && state.selectedPlace.id === spot.id;

    // Save display reference for click detection
    state.canvasDrawnPlaces.push({
      place: spot,
      x: cx,
      y: cy,
      radius: 18
    });

    // Outer glow for selected place node (vibrant lime yellow)
    if (isSelected) {
      const gradient = ctx.createRadialGradient(cx, cy, 4, cx, cy, 20);
      gradient.addColorStop(0, 'rgba(213, 245, 43, 0.8)');
      gradient.addColorStop(1, 'rgba(213, 245, 43, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.fill();
    }

    // Node body
    ctx.fillStyle = isSelected ? '#121b10' : '#ff4e6e';
    ctx.beginPath();
    ctx.arc(cx, cy, isSelected ? 9 : 7, 0, Math.PI * 2);
    ctx.fill();

    // Node ring outline
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, isSelected ? 9 : 7, 0, Math.PI * 2);
    ctx.stroke();

    // Number index label
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px Outfit';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(idx + 1, cx, cy);

    // Label Text next to the node
    ctx.fillStyle = isSelected ? '#121b10' : '#687864';
    ctx.font = isSelected ? 'bold 11px Outfit, Noto Sans KR' : '10px Outfit, Noto Sans KR';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(spot.name[state.lang] || spot.name['en'], cx, cy + 14);
  });
}

// Handle map click selection
function handleCanvasClick(event) {
  const canvas = document.getElementById('local-route-canvas');
  const rect = canvas.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const clickY = event.clientY - rect.top;

  // Search if click matches coordinates of any node
  let clickedPlace = null;
  
  for (let i = 0; i < state.canvasDrawnPlaces.length; i++) {
    const node = state.canvasDrawnPlaces[i];
    const dist = Math.hypot(clickX - node.x, clickY - node.y);
    if (dist <= node.radius) {
      clickedPlace = node.place;
      break;
    }
  }

  // If clicked a node, select it
  if (clickedPlace) {
    state.selectedPlace = clickedPlace;
    renderTimeline();
    renderDetailedCard();
    drawNeighborhoodMap();
    showToast(`${state.lang === 'ko' ? "장소 선택:" : "Selected:"} ${clickedPlace.name[state.lang]}`);
  }
}

// Simulates real-time AI Tip Regeneration
function simulateTipRegeneration() {
  const button = document.getElementById('btn-regenerate-tips');
  const icon = button.querySelector('i');
  const dictionary = TRANSLATIONS[state.lang];

  button.disabled = true;
  if (icon) {
    icon.style.animation = 'rotate 1s linear infinite';
  }
  
  showToast(dictionary.regenerating_toast);

  // Simulated backend API latency
  setTimeout(() => {
    if (icon) {
      icon.style.animation = '';
    }
    button.disabled = false;

    // Pick a random mock tip from the language list
    const tipsList = MOCK_AI_TIPS[state.lang];
    const randomIndex = Math.floor(Math.random() * tipsList.length);
    const newTip = tipsList[randomIndex];

    // Inject into DOM
    document.getElementById('local-tip-content-val').innerText = newTip;

    showToast(state.lang === 'ko' ? "새로운 로컬 맞춤 꿀팁이 반영되었습니다!" : "New local tips updated via AI!");
  }, 1000);
}
