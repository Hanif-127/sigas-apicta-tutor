(function () {
  const DATA = window.SIGAS_DATA;
  const STORAGE_KEY = "sigas_apicta_tutor_v2";
  const SPEAKER_SVG = '<svg class="ic-sm" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';

  const state = loadState();
  let speechRate = 0.78;
  let activeDay = 0;
  let activeDissectIdx = 0;

  // Slide 11 state
  let slideMode = "full";
  let slideFocusView = true;
  let activeSlideStep = 0;
  let playAllQueue = false;

  // Dictionary state
  let activeDictCat = "all";

  // Quiz & Builder state
  let quizIdx = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let builderIdx = 0;
  let builderChosen = [];

  // Q&A state
  let openQnaId = 3; // Default open UPS battery question so user immediately sees it

  // Stopwatch state
  let timerRunning = false;
  let timerStart = 0;
  let timerElapsed = 0;
  let timerRaf = null;

  function defaultState() {
    return { roadmapDone: {}, masteredWords: {}, bestQuizPct: 0 };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("sigas_apicta_tutor_v1");
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (_) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    updateStats();
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== AUDIO ====================
  function pickVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find(v => /en-US/i.test(v.lang) && /Google|Natural|Aria|Jenny|Zira|David/i.test(v.name)) ||
      voices.find(v => /en-US/i.test(v.lang)) ||
      voices.find(v => /^en/i.test(v.lang)) ||
      null
    );
  }

  function stopSpeech() {
    playAllQueue = false;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    document.querySelectorAll(".speaking").forEach(el => el.classList.remove("speaking"));
  }

  function speakText(text, onEnd) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/\(.*?\)/g, "").trim();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "en-US";
    u.rate = speechRate;
    const v = pickVoice();
    if (v) u.voice = v;
    if (typeof onEnd === "function") {
      u.onend = onEnd;
      u.onerror = onEnd;
    }
    window.speechSynthesis.speak(u);
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => pickVoice();
  }

  // ==================== NAVIGATION & SPEED ====================
  function switchTab(tabName) {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tabName}`));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-jump]").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jump));
  });

  document.querySelectorAll("[data-rate]").forEach(btn => {
    btn.addEventListener("click", () => {
      speechRate = parseFloat(btn.dataset.rate) || 0.78;
      document.querySelectorAll("[data-rate]").forEach(b => {
        b.classList.toggle("active", parseFloat(b.dataset.rate) === speechRate);
      });
    });
  });

  // ==================== STATS & ROADMAP ====================
  function updateStats() {
    const totalTasks = DATA.roadmap.reduce((a, d) => a + d.tasks.length, 0);
    const doneTasks = Object.values(state.roadmapDone).filter(Boolean).length;
    const mastered = Object.values(state.masteredWords).filter(Boolean).length;

    document.getElementById("stat-roadmap-done").textContent = `${doneTasks}/${totalTasks}`;
    document.getElementById("stat-dict-mastered").textContent = `${mastered}/${DATA.dictionary.length}`;
    document.getElementById("stat-quiz-score").textContent = `${state.bestQuizPct}%`;

    const pct = Math.round(
      (doneTasks / totalTasks) * 50 +
      (Math.min(mastered, 30) / 30) * 25 +
      (state.bestQuizPct / 100) * 25
    );
    document.getElementById("global-progress-text").textContent = `${pct}%`;
    document.getElementById("global-progress-bar").style.width = `${pct}%`;
    document.getElementById("mobile-progress-text").textContent = `${pct}%`;
  }

  function renderRoadmap() {
    const day = DATA.roadmap[activeDay];
    const stage = document.getElementById("roadmap-stage");
    stage.innerHTML = `
      <div class="day-head-inner">
        <p class="kicker">${esc(day.day)} · ${esc(day.date)}</p>
        <h2>${esc(day.title)}</h2>
        <p>${esc(day.subtitle)}</p>
      </div>
      <div class="task-list">
        ${day.tasks.map(t => {
          const checked = !!state.roadmapDone[t.id];
          return `
            <label class="task-row ${checked ? "done" : ""}">
              <input type="checkbox" data-tid="${t.id}" ${checked ? "checked" : ""}>
              <div>
                <span class="task-title">${esc(t.text)}</span>
                <span class="task-sub">${esc(t.meta)}</span>
              </div>
            </label>
          `;
        }).join("")}
      </div>
    `;
    stage.querySelectorAll("input[data-tid]").forEach(cb => {
      cb.addEventListener("change", () => {
        state.roadmapDone[cb.dataset.tid] = cb.checked;
        cb.closest(".task-row").classList.toggle("done", cb.checked);
        saveState();
      });
    });
  }

  document.querySelectorAll("#day-switcher .seg-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeDay = Number(btn.dataset.day);
      document.querySelectorAll("#day-switcher .seg-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderRoadmap();
    });
  });

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (!confirm("Reset semua checklist, kata hafal, dan skor kuis?")) return;
    state.roadmapDone = {};
    state.masteredWords = {};
    state.bestQuizPct = 0;
    saveState();
    renderRoadmap();
    renderDictionary();
  });

  // ==================== PANCAVIP & RULES & DISSECTOR ====================
  document.querySelectorAll("#grammar-switcher .seg-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#grammar-switcher .seg-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.sub;
      ["pos", "rules", "dissect"].forEach(k => {
        document.getElementById(`sub-${k}`).classList.toggle("active", k === target);
      });
    });
  });

  function renderPancavip() {
    const grid = document.getElementById("pancavip-grid");
    grid.innerHTML = DATA.pancavip.map((item, i) => `
      <article class="pos-card">
        <div class="pos-head">
          <div class="pos-id">
            <span class="pos-letter">${item.letter}</span>
            <div>
              <div class="pos-name">${esc(item.name)}</div>
              <div class="pos-indo">${esc(item.indo)}</div>
            </div>
          </div>
          <button type="button" class="icon-pill-btn" data-speak-pos="${i}">${SPEAKER_SVG} Dengar</button>
        </div>
        <p class="muted-line">${esc(item.desc)}</p>
        <div class="pos-ex">${esc(item.examples)}</div>
      </article>
    `).join("");

    grid.querySelectorAll("[data-speak-pos]").forEach(btn => {
      btn.addEventListener("click", () => speakText(DATA.pancavip[Number(btn.dataset.speakPos)].speak));
    });
  }

  function renderRules() {
    const list = document.getElementById("rules-list");
    list.innerHTML = DATA.rules.map(r => `
      <article class="rule-card">
        <p class="kicker">${esc(r.num)}</p>
        <h3 class="rule-title">${esc(r.title)}</h3>
        <div class="rule-formula">${esc(r.formula)}</div>
        <p class="muted-line">${esc(r.explain)}</p>
        <div class="rule-grid">
          ${r.comparisons.map(c => `
            <div class="cmp-box">
              <div class="cmp-bad">${esc(c.wrong)}</div>
              <div class="cmp-ok">${esc(c.right)}</div>
              <div class="cmp-why">${esc(c.note)}</div>
            </div>
          `).join("")}
        </div>
      </article>
    `).join("");
  }

  function renderDissector() {
    const sel = document.getElementById("dissector-selector");
    sel.innerHTML = DATA.dissectSentences.map((s, idx) => `
      <button type="button" class="filter-pill ${idx === activeDissectIdx ? "active" : ""}" data-didx="${idx}">${esc(s.label)}</button>
    `).join("");

    sel.querySelectorAll(".filter-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        activeDissectIdx = Number(btn.dataset.didx);
        renderDissector();
      });
    });

    const cur = DATA.dissectSentences[activeDissectIdx];
    const tokWrap = document.getElementById("dissector-tokens");
    tokWrap.innerHTML = cur.tokens.map((t, ti) => `
      <button type="button" class="token-chip" data-tidx="${ti}">
        <span class="token-w">${esc(t.w)}</span>
        <span class="pos-tag tag-${t.pos}">${esc(t.pos)}</span>
      </button>
    `).join("");

    document.getElementById("dissector-meaning").textContent = `Arti: "${cur.meaning}"`;
    const detail = document.getElementById("dissector-detail");
    detail.innerHTML = "Klik kata mana saja di atas untuk melihat jenis PANCAVIP dan alasan urutannya.";

    tokWrap.querySelectorAll(".token-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        tokWrap.querySelectorAll(".token-chip").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const tk = cur.tokens[Number(btn.dataset.tidx)];
        detail.innerHTML = `
          <strong>"${esc(tk.w)}"</strong> · <span class="pos-tag tag-${tk.pos}">${esc(tk.pos)}</span> · Arti: <strong>${esc(tk.id)}</strong><br>
          <span>${esc(tk.why)}</span>
        `;
        speakText(tk.w);
      });
    });
  }

  document.getElementById("btn-speak-dissect").addEventListener("click", () => {
    speakText(DATA.dissectSentences[activeDissectIdx].full);
  });

  // ==================== SLIDE 11 ====================
  function buildSlideStepBody(s, idx) {
    if (slideMode === "full") {
      return `
        <div class="big-sentence">"${esc(s.en)}"</div>
        <div class="pron-line">Cara baca: ${esc(s.pron)}</div>
        <p class="muted-line">${esc(s.id)}</p>
        <div class="why-note">Pola PANCAVIP: ${esc(s.why)}</div>
      `;
    }
    if (slideMode === "cue") {
      return `
        <div class="cue-list">${s.cues.map(c => `<span class="cue-word">${esc(c)}</span>`).join("")}</div>
        <p class="muted-line">${esc(s.id)}</p>
        <div class="why-note hidden" data-peek="${idx}">"${esc(s.en)}"</div>
        <button type="button" class="link-btn" style="margin-top:10px;" data-peek-btn="${idx}">Intip teks penuh</button>
      `;
    }
    return `
      <p class="muted-line">Ucapkan kalimat untuk <strong>${esc(s.part)}</strong> sambil melakukan gerakan di atas tanpa membaca teks.</p>
      <div class="why-note hidden" data-peek="${idx}">
        <strong>"${esc(s.en)}"</strong><br>
        <span>Cara baca: ${esc(s.pron)}</span>
      </div>
      <button type="button" class="btn btn-light btn-xs" style="margin-top:12px;" data-peek-btn="${idx}">Buka / Tutup Kunci</button>
    `;
  }

  function renderSlide11() {
    const wrap = document.getElementById("slide11-steps");
    if (slideFocusView) {
      const s = DATA.slide11[activeSlideStep];
      wrap.innerHTML = `
        <article class="focus-card" id="slide-step-${activeSlideStep}">
          <div class="step-meta-line">
            <div>
              <span class="step-tag">Langkah ${s.step} dari ${DATA.slide11.length} · ${esc(s.part)}</span>
            </div>
            <div class="btn-group">
              <span class="gesture-tag">${esc(s.gesture)}</span>
              <button type="button" class="icon-pill-btn" data-speak-step="${activeSlideStep}">${SPEAKER_SVG} Dengar</button>
            </div>
          </div>
          ${buildSlideStepBody(s, activeSlideStep)}
          <div class="focus-nav">
            <button type="button" class="btn btn-light btn-sm" id="btn-step-prev" ${activeSlideStep === 0 ? "disabled" : ""}>Sebelumnya</button>
            <div class="step-dots">
              ${DATA.slide11.map((_, i) => `<button type="button" class="dot-btn ${i === activeSlideStep ? "active" : ""}" data-dot="${i}" aria-label="Langkah ${i + 1}"></button>`).join("")}
            </div>
            <button type="button" class="btn btn-dark btn-sm" id="btn-step-next" ${activeSlideStep === DATA.slide11.length - 1 ? "disabled" : ""}>Berikutnya</button>
          </div>
        </article>
      `;

      document.getElementById("btn-step-prev").addEventListener("click", () => {
        if (activeSlideStep > 0) { activeSlideStep -= 1; renderSlide11(); }
      });
      document.getElementById("btn-step-next").addEventListener("click", () => {
        if (activeSlideStep < DATA.slide11.length - 1) { activeSlideStep += 1; renderSlide11(); }
      });
      wrap.querySelectorAll("[data-dot]").forEach(dot => {
        dot.addEventListener("click", () => {
          activeSlideStep = Number(dot.dataset.dot);
          renderSlide11();
        });
      });
    } else {
      wrap.innerHTML = DATA.slide11.map((s, idx) => `
        <article class="step-row" id="slide-step-${idx}">
          <div class="step-meta-line">
            <span class="step-tag">${s.step}. ${esc(s.part)}</span>
            <div class="btn-group">
              <span class="gesture-tag">${esc(s.gesture)}</span>
              <button type="button" class="icon-pill-btn" data-speak-step="${idx}">${SPEAKER_SVG} Dengar</button>
            </div>
          </div>
          ${buildSlideStepBody(s, idx)}
        </article>
      `).join("");
    }

    wrap.querySelectorAll("[data-speak-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        stopSpeech();
        const i = Number(btn.dataset.speakStep);
        const card = document.getElementById(`slide-step-${i}`);
        if (card) card.classList.add("speaking");
        speakText(DATA.slide11[i].en, () => {
          if (card) card.classList.remove("speaking");
        });
      });
    });

    wrap.querySelectorAll("[data-peek-btn]").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = wrap.querySelector(`[data-peek="${btn.dataset.peekBtn}"]`);
        if (box) box.classList.toggle("hidden");
      });
    });
  }

  document.querySelectorAll("#slide-mode-pills .seg-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      slideMode = btn.dataset.mode;
      document.querySelectorAll("#slide-mode-pills .seg-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderSlide11();
    });
  });

  const btnViewToggle = document.getElementById("btn-slide-view-toggle");
  btnViewToggle.addEventListener("click", () => {
    slideFocusView = !slideFocusView;
    btnViewToggle.textContent = slideFocusView ? "Mode: Fokus 1 Kartu" : "Mode: Lihat Semua";
    renderSlide11();
  });

  document.getElementById("btn-play-all-slide").addEventListener("click", () => {
    stopSpeech();
    playAllQueue = true;
    let i = 0;
    function nextLine() {
      if (!playAllQueue || i >= DATA.slide11.length) {
        stopSpeech();
        return;
      }
      if (slideFocusView) {
        activeSlideStep = i;
        renderSlide11();
      }
      document.querySelectorAll(".speaking").forEach(el => el.classList.remove("speaking"));
      const card = document.getElementById(`slide-step-${i}`);
      if (card) card.classList.add("speaking");
      const text = DATA.slide11[i].en;
      i += 1;
      speakText(text, () => {
        if (playAllQueue) setTimeout(nextLine, 500);
      });
    }
    nextLine();
  });

  document.getElementById("btn-stop-speech").addEventListener("click", stopSpeech);

  // Stopwatch
  const timerDisplay = document.getElementById("timer-display");
  const timerStatus = document.getElementById("timer-status");
  const btnTimerToggle = document.getElementById("btn-timer-toggle");

  function renderTimer() {
    const sec = timerElapsed / 1000;
    timerDisplay.textContent = `${sec.toFixed(1).padStart(4, "0")}s`;
    timerStatus.className = "timer-hint";
    if (sec === 0) timerStatus.textContent = "Target 25–35 dtk";
    else if (sec >= 25 && sec <= 38) {
      timerStatus.textContent = "Tempo pas APICTA";
      timerStatus.classList.add("good");
    } else if (sec > 38) {
      timerStatus.textContent = "Agak panjang (>38s)";
      timerStatus.classList.add("warn");
    } else {
      timerStatus.textContent = "Berjalan...";
    }
  }

  function tickTimer() {
    if (!timerRunning) return;
    timerElapsed = performance.now() - timerStart;
    renderTimer();
    timerRaf = requestAnimationFrame(tickTimer);
  }

  btnTimerToggle.addEventListener("click", () => {
    if (timerRunning) {
      timerRunning = false;
      cancelAnimationFrame(timerRaf);
      btnTimerToggle.textContent = "Lanjut";
    } else {
      timerRunning = true;
      timerStart = performance.now() - timerElapsed;
      btnTimerToggle.textContent = "Stop";
      tickTimer();
    }
  });

  document.getElementById("btn-timer-reset").addEventListener("click", () => {
    timerRunning = false;
    cancelAnimationFrame(timerRaf);
    timerElapsed = 0;
    btnTimerToggle.textContent = "Mulai";
    renderTimer();
  });

  // ==================== DICTIONARY ====================
  const dictSearch = document.getElementById("dict-search");
  const dictPos = document.getElementById("dict-pos-filter");
  const dictUnmastered = document.getElementById("dict-unmastered-only");

  document.querySelectorAll("#dict-cat-pills .filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      activeDictCat = pill.dataset.cat;
      document.querySelectorAll("#dict-cat-pills .filter-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      renderDictionary();
    });
  });

  function renderDictionary() {
    const q = (dictSearch.value || "").trim().toLowerCase();
    const pos = dictPos.value;
    const onlyUn = dictUnmastered.checked;

    const filtered = DATA.dictionary.filter(item => {
      if (activeDictCat !== "all" && item.cat !== activeDictCat) return false;
      if (pos !== "all" && item.pos !== pos) return false;
      if (onlyUn && state.masteredWords[item.w]) return false;
      if (q) {
        const hay = `${item.w} ${item.id} ${item.pron} ${item.ex} ${item.cat}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById("dict-counter").textContent = `${filtered.length} / ${DATA.dictionary.length} kata`;
    const list = document.getElementById("dict-list");
    if (!filtered.length) {
      list.innerHTML = `<p class="muted-line" style="padding:18px 0;">Tidak ada kosakata yang cocok.</p>`;
      return;
    }

    list.innerHTML = filtered.map(item => {
      const done = !!state.masteredWords[item.w];
      return `
        <div class="dict-row">
          <div class="dict-main">
            <div class="dict-top-line">
              <span class="dict-w">${esc(item.w)}</span>
              <span class="dict-p">/${esc(item.pron)}/</span>
              <span class="pos-tag tag-${item.pos}">${esc(item.pos)}</span>
            </div>
            <div class="dict-meaning">${esc(item.id)}</div>
            <div class="dict-ex">"${esc(item.ex)}"</div>
          </div>
          <div class="dict-actions">
            <button type="button" class="icon-pill-btn" data-dict-speak="${esc(item.w)}" aria-label="Dengarkan">${SPEAKER_SVG}</button>
            <button type="button" class="check-pill ${done ? "done" : ""}" data-master="${esc(item.w)}">${done ? "Hafal" : "Tandai"}</button>
          </div>
        </div>
      `;
    }).join("");

    list.querySelectorAll("[data-dict-speak]").forEach(btn => {
      btn.addEventListener("click", () => speakText(btn.dataset.dictSpeak));
    });
    list.querySelectorAll("[data-master]").forEach(btn => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.master;
        state.masteredWords[k] = !state.masteredWords[k];
        saveState();
        renderDictionary();
      });
    });
  }

  [dictSearch, dictPos, dictUnmastered].forEach(el => {
    el.addEventListener("input", renderDictionary);
    el.addEventListener("change", renderDictionary);
  });

  // ==================== PRACTICE ====================
  document.querySelectorAll("#practice-switcher .seg-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#practice-switcher .seg-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      ["quiz", "builder"].forEach(k => {
        document.getElementById(`practice-${k}`).classList.toggle("active", k === btn.dataset.practice);
      });
    });
  });

  function renderQuiz() {
    const item = DATA.quizzes[quizIdx];
    quizAnswered = false;
    document.getElementById("quiz-progress").textContent = `Soal ${quizIdx + 1} / ${DATA.quizzes.length}`;
    document.getElementById("quiz-score-badge").textContent = `Benar: ${quizScore}`;
    document.getElementById("quiz-question").textContent = item.q;
    document.getElementById("quiz-hint").textContent = item.hint;

    const fb = document.getElementById("quiz-feedback");
    fb.className = "feedback-box hidden";
    const btnNext = document.getElementById("btn-quiz-next");
    btnNext.classList.add("hidden");
    btnNext.textContent = quizIdx === DATA.quizzes.length - 1 ? "Lihat Skor" : "Soal Berikutnya";

    const opts = document.getElementById("quiz-options");
    opts.innerHTML = item.options.map((opt, oi) => `
      <button type="button" class="opt-btn" data-oi="${oi}">${esc(opt)}</button>
    `).join("");

    opts.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const chosen = Number(btn.dataset.oi);
        const ok = chosen === item.correct;
        if (ok) quizScore += 1;
        opts.querySelectorAll(".opt-btn").forEach((b, i) => {
          b.disabled = true;
          if (i === item.correct) b.classList.add("correct");
          else if (i === chosen && !ok) b.classList.add("wrong");
        });
        fb.className = `feedback-box ${ok ? "ok" : "bad"}`;
        fb.innerHTML = `<strong>${ok ? "Benar." : "Belum tepat."}</strong> ${esc(item.explain)}`;
        document.getElementById("quiz-score-badge").textContent = `Benar: ${quizScore}`;
        btnNext.classList.remove("hidden");
        speakText(item.options[item.correct]);
      });
    });
  }

  document.getElementById("btn-quiz-next").addEventListener("click", () => {
    if (quizIdx < DATA.quizzes.length - 1) {
      quizIdx += 1;
      renderQuiz();
    } else {
      const pct = Math.round((quizScore / DATA.quizzes.length) * 100);
      if (pct > state.bestQuizPct) {
        state.bestQuizPct = pct;
        saveState();
      }
      const fb = document.getElementById("quiz-feedback");
      fb.className = "feedback-box ok";
      fb.innerHTML = `<strong>Kuis selesai.</strong> Skor kamu: <strong>${quizScore}/${DATA.quizzes.length} (${pct}%)</strong>.`;
      document.getElementById("btn-quiz-next").classList.add("hidden");
    }
  });

  document.getElementById("btn-quiz-restart").addEventListener("click", () => {
    quizIdx = 0;
    quizScore = 0;
    renderQuiz();
  });

  function renderBuilder() {
    const item = DATA.builders[builderIdx];
    document.getElementById("builder-progress").textContent = `Latihan ${builderIdx + 1} / ${DATA.builders.length}`;
    document.getElementById("builder-rule-tag").textContent = item.rule;
    document.getElementById("builder-indo").textContent = `"${item.indo}"`;

    const ansZone = document.getElementById("builder-answer-zone");
    if (!builderChosen.length) {
      ansZone.innerHTML = `<span class="muted-line">Klik potongan kata di bawah untuk menyusun kalimat...</span>`;
    } else {
      ansZone.innerHTML = builderChosen.map((bp, i) => `
        <button type="button" class="word-chip" data-rem="${i}">${esc(item.shuffled[bp])}</button>
      `).join("");
      ansZone.querySelectorAll("[data-rem]").forEach(btn => {
        btn.addEventListener("click", () => {
          builderChosen.splice(Number(btn.dataset.rem), 1);
          renderBuilder();
        });
      });
    }

    const bank = document.getElementById("builder-bank");
    bank.innerHTML = item.shuffled.map((w, i) => `
      <button type="button" class="word-chip ${builderChosen.includes(i) ? "used" : ""}" data-add="${i}">${esc(w)}</button>
    `).join("");

    bank.querySelectorAll("[data-add]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.add);
        if (!builderChosen.includes(idx)) {
          builderChosen.push(idx);
          renderBuilder();
        }
      });
    });
  }

  document.getElementById("btn-builder-clear").addEventListener("click", () => {
    builderChosen = [];
    document.getElementById("builder-feedback").className = "feedback-box hidden";
    renderBuilder();
  });

  document.getElementById("btn-builder-check").addEventListener("click", () => {
    const item = DATA.builders[builderIdx];
    const userStr = builderChosen.map(i => item.shuffled[i]).join(" ");
    const rightStr = item.answer.join(" ");
    const fb = document.getElementById("builder-feedback");
    if (userStr === rightStr) {
      fb.className = "feedback-box ok";
      fb.innerHTML = `<strong>Tepat!</strong> "${esc(rightStr)}"`;
      speakText(rightStr);
    } else {
      fb.className = "feedback-box bad";
      fb.innerHTML = `<strong>Belum tepat.</strong> Urutan benar: <strong>"${esc(rightStr)}"</strong>`;
    }
  });

  document.getElementById("btn-builder-next").addEventListener("click", () => {
    builderIdx = (builderIdx + 1) % DATA.builders.length;
    builderChosen = [];
    document.getElementById("builder-feedback").className = "feedback-box hidden";
    renderBuilder();
  });

  // ==================== Q&A ACCORDION & RANDOM JUDGE ====================
  function renderQna() {
    const list = document.getElementById("qna-list");
    list.innerHTML = DATA.qna.map(item => {
      const isOpen = openQnaId === item.id;
      return `
        <div class="qna-row">
          <button type="button" class="qna-trigger" data-qopen="${item.id}">
            <div>
              <p class="kicker" style="margin-bottom:2px;">#${item.id} · ${esc(item.pattern)}</p>
              <div class="qna-q-title">${esc(item.qEn)}</div>
              <div class="qna-q-sub">${esc(item.qId)}</div>
            </div>
            <span class="subtle-pill">${isOpen ? "Tutup" : "Buka"}</span>
          </button>
          <div class="qna-body ${isOpen ? "" : "hidden"}">
            <div class="qna-ans-card">
              <div class="qna-ans-en">"${esc(item.ansSimple)}"</div>
              <div class="pron-line" style="margin:0;">Cara baca: ${esc(item.pron)}</div>
              <p class="muted-line">${esc(item.ansId)}</p>
              <div class="btn-group" style="margin-top:6px;">
                <button type="button" class="icon-pill-btn" data-ask-q="${item.id}">${SPEAKER_SVG} Suara Juri</button>
                <button type="button" class="icon-pill-btn" data-ask-a="${item.id}">${SPEAKER_SVG} Suara Jawaban</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    list.querySelectorAll("[data-qopen]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.qopen);
        openQnaId = openQnaId === id ? null : id;
        renderQna();
      });
    });

    list.querySelectorAll("[data-ask-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        const f = DATA.qna.find(x => x.id === Number(btn.dataset.askQ));
        if (f) speakText(f.qEn);
      });
    });

    list.querySelectorAll("[data-ask-a]").forEach(btn => {
      btn.addEventListener("click", () => {
        const f = DATA.qna.find(x => x.id === Number(btn.dataset.askA));
        if (f) speakText(f.ansSimple);
      });
    });
  }

  document.getElementById("btn-random-qna").addEventListener("click", () => {
    const pool = DATA.qna.slice(0, 11);
    const picked = pool[Math.floor(Math.random() * pool.length)];
    const spot = document.getElementById("qna-spotlight");
    spot.classList.remove("hidden");
    spot.innerHTML = `
      <p class="kicker">Simulasi Dadakan · ${esc(picked.pattern)}</p>
      <h3 class="prompt-title" style="margin-bottom:4px;">"${esc(picked.qEn)}"</h3>
      <p class="muted-line" style="margin-bottom:12px;">${esc(picked.qId)} — Jawab dulu dengan suaramu 10–15 detik.</p>
      <div class="btn-group" style="margin-bottom:10px;">
        <button type="button" class="btn btn-dark btn-sm" id="spot-ask">Ulangi Suara Juri</button>
        <button type="button" class="btn btn-light btn-sm" id="spot-reveal">Lihat Kunci Jawaban</button>
        <button type="button" class="btn btn-ghost btn-sm" id="spot-close">Tutup</button>
      </div>
      <div id="spot-ans" class="qna-ans-card hidden">
        <div class="qna-ans-en">"${esc(picked.ansSimple)}"</div>
        <div class="pron-line" style="margin:0;">Cara baca: ${esc(picked.pron)}</div>
        <p class="muted-line">${esc(picked.ansId)}</p>
        <div><button type="button" class="icon-pill-btn" id="spot-speak-ans">${SPEAKER_SVG} Dengar Jawaban</button></div>
      </div>
    `;
    speakText(picked.qEn);
    document.getElementById("spot-ask").addEventListener("click", () => speakText(picked.qEn));
    document.getElementById("spot-reveal").addEventListener("click", () => {
      document.getElementById("spot-ans").classList.toggle("hidden");
    });
    document.getElementById("spot-close").addEventListener("click", () => spot.classList.add("hidden"));
    document.getElementById("spot-speak-ans").addEventListener("click", () => speakText(picked.ansSimple));
  });

  // INIT
  renderRoadmap();
  renderPancavip();
  renderRules();
  renderDissector();
  renderSlide11();
  renderDictionary();
  renderQuiz();
  renderBuilder();
  renderQna();
  updateStats();
})();
