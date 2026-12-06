(function () {
  const DATA = window.SIGAS_DATA;
  const STORAGE_KEY = "sigas_apicta_tutor_v1";

  const state = loadState();
  let speechRate = 0.78;
  let playAllQueue = false;
  let slideMode = "full";
  let activeDissectIdx = 0;

  // Quiz state
  let quizIdx = 0;
  let quizScore = 0;
  let quizAnswered = false;

  // Builder state
  let builderIdx = 0;
  let builderChosen = [];

  // Stopwatch state
  let timerRunning = false;
  let timerStart = 0;
  let timerElapsed = 0;
  let timerRaf = null;

  function defaultState() {
    return {
      roadmapDone: {},
      masteredWords: {},
      bestQuizPct: 0
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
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

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== SPEECH SYNTHESIS ====================
  function pickEnglishVoice() {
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
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    document.querySelectorAll(".step-card.speaking").forEach(el => el.classList.remove("speaking"));
  }

  function speakText(text, onEnd) {
    if (!("speechSynthesis" in window)) {
      alert("Browser tidak mendukung audio Web Speech API.");
      return;
    }
    window.speechSynthesis.cancel();
    const clean = text.replace(/\(.*?\)/g, "").trim();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "en-US";
    u.rate = speechRate;
    const voice = pickEnglishVoice();
    if (voice) u.voice = voice;
    if (typeof onEnd === "function") {
      u.onend = onEnd;
      u.onerror = onEnd;
    }
    window.speechSynthesis.speak(u);
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => pickEnglishVoice();
  }

  // ==================== TABS & SPEED ====================
  function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.tab === tabName);
    });
    document.querySelectorAll(".tab-panel").forEach(p => {
      p.classList.toggle("active", p.id === `tab-${tabName}`);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-jump]").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jump));
  });

  document.querySelectorAll(".speed-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      speechRate = parseFloat(btn.dataset.rate) || 0.78;
      document.querySelectorAll(".speed-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // ==================== STATS & ROADMAP ====================
  function updateStats() {
    const totalTasks = DATA.roadmap.reduce((acc, d) => acc + d.tasks.length, 0);
    const doneTasks = Object.values(state.roadmapDone).filter(Boolean).length;
    const masteredCount = Object.values(state.masteredWords).filter(Boolean).length;

    document.getElementById("stat-roadmap-done").textContent = `${doneTasks}/${totalTasks}`;
    document.getElementById("stat-dict-mastered").textContent = `${masteredCount}/${DATA.dictionary.length}`;
    document.getElementById("stat-quiz-score").textContent = `${state.bestQuizPct}%`;

    const pct = Math.round(
      ((doneTasks / totalTasks) * 50) +
      (Math.min(masteredCount, 30) / 30) * 25 +
      (state.bestQuizPct / 100) * 25
    );
    document.getElementById("global-progress-text").textContent = `Siap APICTA: ${pct}%`;
  }

  function renderRoadmap() {
    const grid = document.getElementById("roadmap-grid");
    grid.innerHTML = DATA.roadmap.map(day => {
      const tasksHtml = day.tasks.map(t => {
        const checked = !!state.roadmapDone[t.id];
        return `
          <label class="task-item ${checked ? "done" : ""}">
            <input type="checkbox" data-task-id="${t.id}" ${checked ? "checked" : ""}>
            <div>
              <span class="task-text">${escapeHtml(t.text)}</span>
              <span class="task-meta">${escapeHtml(t.meta)}</span>
            </div>
          </label>
        `;
      }).join("");
      return `
        <article class="day-card">
          <div class="day-header">
            <span class="day-badge">${escapeHtml(day.day)} · ${escapeHtml(day.date)}</span>
            <h4>${escapeHtml(day.title)}</h4>
            <p>${escapeHtml(day.subtitle)}</p>
          </div>
          <div class="day-tasks">${tasksHtml}</div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("input[data-task-id]").forEach(cb => {
      cb.addEventListener("change", () => {
        state.roadmapDone[cb.dataset.taskId] = cb.checked;
        cb.closest(".task-item").classList.toggle("done", cb.checked);
        saveState();
      });
    });
  }

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (!confirm("Reset semua checklist, kata hafal, dan skor kuis?")) return;
    state.roadmapDone = {};
    state.masteredWords = {};
    state.bestQuizPct = 0;
    saveState();
    renderRoadmap();
    renderDictionary();
  });

  // ==================== PANCAVIP & GOLDEN RULES & DISSECTOR ====================
  function renderPancavip() {
    const grid = document.getElementById("pancavip-grid");
    grid.innerHTML = DATA.pancavip.map((item, i) => `
      <article class="pos-card">
        <div class="pos-top">
          <span class="pos-letter">${item.letter}</span>
          <button type="button" class="speak-icon-btn" data-speak-pos="${i}">🔊 Dengar</button>
        </div>
        <div>
          <div class="pos-name">${escapeHtml(item.name)}</div>
          <div class="pos-indo">${escapeHtml(item.indo)}</div>
        </div>
        <p class="pos-desc">${escapeHtml(item.desc)}</p>
        <div class="pos-examples">${escapeHtml(item.examples)}</div>
      </article>
    `).join("");

    grid.querySelectorAll("[data-speak-pos]").forEach(btn => {
      btn.addEventListener("click", () => {
        speakText(DATA.pancavip[Number(btn.dataset.speakPos)].speak);
      });
    });
  }

  function renderRules() {
    const list = document.getElementById("rules-list");
    list.innerHTML = DATA.rules.map(r => `
      <article class="rule-card">
        <div class="rule-head">
          <span class="rule-num">${escapeHtml(r.num)}</span>
          <h4>${escapeHtml(r.title)}</h4>
        </div>
        <div class="rule-formula">${escapeHtml(r.formula)}</div>
        <p class="rule-explain">${escapeHtml(r.explain)}</p>
        <div class="rule-compare">
          ${r.comparisons.map(c => `
            <div class="cmp-item">
              <div class="cmp-wrong">✗ ${escapeHtml(c.wrong)}</div>
              <div class="cmp-right">✓ ${escapeHtml(c.right)}</div>
              <div class="cmp-note">${escapeHtml(c.note)}</div>
            </div>
          `).join("")}
        </div>
      </article>
    `).join("");
  }

  function renderDissector() {
    const sel = document.getElementById("dissector-selector");
    sel.innerHTML = DATA.dissectSentences.map((s, idx) => `
      <button type="button" class="dissect-pick ${idx === activeDissectIdx ? "active" : ""}" data-didx="${idx}">
        ${escapeHtml(s.label)}
      </button>
    `).join("");

    sel.querySelectorAll(".dissect-pick").forEach(btn => {
      btn.addEventListener("click", () => {
        activeDissectIdx = Number(btn.dataset.didx);
        renderDissector();
      });
    });

    const cur = DATA.dissectSentences[activeDissectIdx];
    const tokensEl = document.getElementById("dissector-tokens");
    tokensEl.innerHTML = cur.tokens.map((t, ti) => `
      <button type="button" class="token-btn" data-tidx="${ti}">
        <span class="token-word">${escapeHtml(t.w)}</span>
        <span class="pos-tag tag-${t.pos}">${escapeHtml(t.pos)}</span>
      </button>
    `).join("");

    document.getElementById("dissector-meaning").textContent = `Arti: "${cur.meaning}"`;
    const detailEl = document.getElementById("dissector-detail");
    detailEl.innerHTML = "Klik salah satu kata di atas untuk melihat bedah PANCAVIP dan alasan susunannya.";

    tokensEl.querySelectorAll(".token-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        tokensEl.querySelectorAll(".token-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const tk = cur.tokens[Number(btn.dataset.tidx)];
        detailEl.innerHTML = `
          <strong>"${escapeHtml(tk.w)}"</strong> · <span class="pos-tag tag-${tk.pos}">${escapeHtml(tk.pos)}</span>
          · Arti: <strong>${escapeHtml(tk.id)}</strong><br>
          <span>Kenapa di sini? ${escapeHtml(tk.why)}</span>
        `;
        speakText(tk.w);
      });
    });
  }

  document.getElementById("btn-speak-dissect").addEventListener("click", () => {
    speakText(DATA.dissectSentences[activeDissectIdx].full);
  });

  // ==================== SLIDE 11 TUTOR & STOPWATCH ====================
  function renderSlide11() {
    const wrap = document.getElementById("slide11-steps");
    wrap.innerHTML = DATA.slide11.map((s, idx) => {
      let bodyHtml = "";
      if (slideMode === "full") {
        bodyHtml = `
          <div class="step-en">"${escapeHtml(s.en)}"</div>
          <div class="step-pron">Cara baca: ${escapeHtml(s.pron)}</div>
          <div class="step-id">Arti: ${escapeHtml(s.id)}</div>
          <div class="step-why">Pola PANCAVIP: ${escapeHtml(s.why)}</div>
        `;
      } else if (slideMode === "cue") {
        bodyHtml = `
          <div class="step-cues">
            ${s.cues.map(c => `<span class="cue-chip">${escapeHtml(c)}</span>`).join("")}
          </div>
          <div class="step-id">Arti: ${escapeHtml(s.id)}</div>
          <div class="step-why hidden" data-peek="${idx}">"${escapeHtml(s.en)}"</div>
          <button type="button" class="btn btn-ghost btn-sm" data-peek-btn="${idx}">Intip kalimat penuh</button>
        `;
      } else {
        bodyHtml = `
          <p class="sub">Ucapkan kalimat untuk <strong>${escapeHtml(s.part)}</strong> sambil melakukan gerakan di atas tanpa melihat teks!</p>
          <div class="step-why hidden" data-peek="${idx}">
            <strong>"${escapeHtml(s.en)}"</strong><br>
            <span>Cara baca: ${escapeHtml(s.pron)}</span>
          </div>
          <button type="button" class="btn btn-outline btn-sm" style="margin-top:8px;" data-peek-btn="${idx}">Buka / Tutup Kunci Teks</button>
        `;
      }

      return `
        <article class="step-card" id="slide-step-${idx}">
          <div class="step-top">
            <div class="step-badge-group">
              <span class="step-num">Langkah ${s.step} · ${escapeHtml(s.part)}</span>
              <span class="step-gesture">👉 ${escapeHtml(s.gesture)}</span>
            </div>
            <button type="button" class="speak-icon-btn" data-speak-step="${idx}">🔊 Dengarkan</button>
          </div>
          ${bodyHtml}
        </article>
      `;
    }).join("");

    wrap.querySelectorAll("[data-speak-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        stopSpeech();
        const i = Number(btn.dataset.speakStep);
        const card = document.getElementById(`slide-step-${i}`);
        card.classList.add("speaking");
        speakText(DATA.slide11[i].en, () => card.classList.remove("speaking"));
      });
    });

    wrap.querySelectorAll("[data-peek-btn]").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = wrap.querySelector(`[data-peek="${btn.dataset.peekBtn}"]`);
        if (box) box.classList.toggle("hidden");
      });
    });
  }

  document.querySelectorAll("#slide-mode-pills .mode-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      slideMode = pill.dataset.mode;
      document.querySelectorAll("#slide-mode-pills .mode-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      renderSlide11();
    });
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
      document.querySelectorAll(".step-card.speaking").forEach(el => el.classList.remove("speaking"));
      const card = document.getElementById(`slide-step-${i}`);
      if (card) {
        card.classList.add("speaking");
        card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      const curText = DATA.slide11[i].en;
      i += 1;
      speakText(curText, () => {
        if (playAllQueue) setTimeout(nextLine, 550);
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
    timerDisplay.textContent = `${sec.toFixed(1).padStart(4, "0")} dtk`;
    timerStatus.className = "timer-status";
    if (sec === 0) {
      timerStatus.textContent = "Target: 25–35 dtk";
    } else if (sec >= 25 && sec <= 38) {
      timerStatus.textContent = "Pas banget! Tempo ideal APICTA.";
      timerStatus.classList.add("good");
    } else if (sec > 38) {
      timerStatus.textContent = "Agak panjang (>38 dtk), coba ringkas sedikit.";
      timerStatus.classList.add("warn");
    } else {
      timerStatus.textContent = "Berjalan... santai & jelas.";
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
      btnTimerToggle.textContent = "Lanjut Timer";
    } else {
      timerRunning = true;
      timerStart = performance.now() - timerElapsed;
      btnTimerToggle.textContent = "Stop Timer";
      tickTimer();
    }
  });

  document.getElementById("btn-timer-reset").addEventListener("click", () => {
    timerRunning = false;
    cancelAnimationFrame(timerRaf);
    timerElapsed = 0;
    btnTimerToggle.textContent = "Mulai Timer";
    renderTimer();
  });

  // ==================== DICTIONARY ====================
  const dictSearch = document.getElementById("dict-search");
  const dictCat = document.getElementById("dict-cat-filter");
  const dictPos = document.getElementById("dict-pos-filter");
  const dictUnmastered = document.getElementById("dict-unmastered-only");

  function renderDictionary() {
    const q = (dictSearch.value || "").trim().toLowerCase();
    const cat = dictCat.value;
    const pos = dictPos.value;
    const onlyUn = dictUnmastered.checked;

    const filtered = DATA.dictionary.filter(item => {
      if (cat !== "all" && item.cat !== cat) return false;
      if (pos !== "all" && item.pos !== pos) return false;
      if (onlyUn && state.masteredWords[item.w]) return false;
      if (q) {
        const hay = `${item.w} ${item.id} ${item.pron} ${item.ex} ${item.cat}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById("dict-counter").textContent = `Menampilkan ${filtered.length} dari ${DATA.dictionary.length} kata`;
    const grid = document.getElementById("dict-grid");
    if (!filtered.length) {
      grid.innerHTML = `<p class="sub">Tidak ada kata yang cocok dengan filter pencarian.</p>`;
      return;
    }

    grid.innerHTML = filtered.map((item, idx) => {
      const isMastered = !!state.masteredWords[item.w];
      return `
        <article class="dict-card ${isMastered ? "mastered" : ""}">
          <div class="dict-card-top">
            <div>
              <div class="dict-word">${escapeHtml(item.w)}</div>
              <div class="dict-pron">/${escapeHtml(item.pron)}/</div>
            </div>
            <button type="button" class="speak-icon-btn" data-dict-speak="${escapeHtml(item.w)}">🔊</button>
          </div>
          <div class="dict-indo">${escapeHtml(item.id)}</div>
          <div class="dict-ex">"${escapeHtml(item.ex)}"</div>
          <div class="dict-foot">
            <div>
              <span class="pos-tag tag-${item.pos}">${escapeHtml(item.pos)}</span>
              <span class="cat-chip"> · ${escapeHtml(item.cat)}</span>
            </div>
            <button type="button" class="master-btn ${isMastered ? "active" : ""}" data-master-word="${escapeHtml(item.w)}">
              ${isMastered ? "✓ Hafal" : "Tandai Hafal"}
            </button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-dict-speak]").forEach(btn => {
      btn.addEventListener("click", () => speakText(btn.dataset.dictSpeak));
    });

    grid.querySelectorAll("[data-master-word]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.masterWord;
        state.masteredWords[key] = !state.masteredWords[key];
        saveState();
        renderDictionary();
      });
    });
  }

  [dictSearch, dictCat, dictPos, dictUnmastered].forEach(el => {
    el.addEventListener("input", renderDictionary);
    el.addEventListener("change", renderDictionary);
  });

  // ==================== PRACTICE: QUIZ ====================
  document.querySelectorAll("[data-practice]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-practice]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".practice-pane").forEach(p => {
        p.classList.toggle("active", p.id === `practice-${btn.dataset.practice}`);
      });
    });
  });

  function renderQuiz() {
    const item = DATA.quizzes[quizIdx];
    quizAnswered = false;
    document.getElementById("quiz-progress").textContent = `Soal ${quizIdx + 1} / ${DATA.quizzes.length}`;
    document.getElementById("quiz-score-badge").textContent = `Benar: ${quizScore}`;
    document.getElementById("quiz-question").textContent = item.q;
    document.getElementById("quiz-hint").textContent = `Petunjuk: ${item.hint}`;

    const fb = document.getElementById("quiz-feedback");
    fb.className = "quiz-feedback hidden";
    fb.textContent = "";

    const btnNext = document.getElementById("btn-quiz-next");
    btnNext.classList.add("hidden");
    btnNext.textContent = quizIdx === DATA.quizzes.length - 1 ? "Lihat Skor Akhir" : "Soal Berikutnya →";

    const opts = document.getElementById("quiz-options");
    opts.innerHTML = item.options.map((opt, oi) => `
      <button type="button" class="opt-btn" data-oi="${oi}">${escapeHtml(opt)}</button>
    `).join("");

    opts.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const chosen = Number(btn.dataset.oi);
        const ok = chosen === item.correct;
        if (ok) quizScore += 1;

        opts.querySelectorAll(".opt-btn").forEach((b, idx) => {
          b.disabled = true;
          if (idx === item.correct) b.classList.add("correct");
          else if (idx === chosen && !ok) b.classList.add("wrong");
        });

        fb.className = `quiz-feedback ${ok ? "ok" : "bad"}`;
        fb.innerHTML = `<strong>${ok ? "Benar!" : "Belum tepat."}</strong> ${escapeHtml(item.explain)}`;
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
      fb.className = "quiz-feedback ok";
      fb.innerHTML = `<strong>Kuis Selesai!</strong> Skor kamu: <strong>${quizScore}/${DATA.quizzes.length} (${pct}%)</strong>. ${pct >= 80 ? "Mantap, kamu sudah paham 5 Aturan Emas PANCAVIP!" : "Coba ulangi sekali lagi agar tembus ≥ 80%!"}`;
      document.getElementById("btn-quiz-next").classList.add("hidden");
    }
  });

  document.getElementById("btn-quiz-restart").addEventListener("click", () => {
    quizIdx = 0;
    quizScore = 0;
    renderQuiz();
  });

  // ==================== PRACTICE: WORD BUILDER ====================
  function renderBuilder() {
    const item = DATA.builders[builderIdx];
    document.getElementById("builder-progress").textContent = `Latihan ${builderIdx + 1} / ${DATA.builders.length}`;
    document.getElementById("builder-rule-tag").textContent = item.rule;
    document.getElementById("builder-indo").textContent = `"${item.indo}"`;

    const ansZone = document.getElementById("builder-answer-zone");
    if (!builderChosen.length) {
      ansZone.innerHTML = `<span class="placeholder-txt">Klik potongan kata di bawah untuk menyusun kalimat...</span>`;
    } else {
      ansZone.innerHTML = builderChosen.map((bankPos, idx) => `
        <button type="button" class="word-chip" data-remove-pos="${idx}">${escapeHtml(item.shuffled[bankPos])}</button>
      `).join("");
      ansZone.querySelectorAll("[data-remove-pos]").forEach(btn => {
        btn.addEventListener("click", () => {
          builderChosen.splice(Number(btn.dataset.removePos), 1);
          renderBuilder();
        });
      });
    }

    const bankZone = document.getElementById("builder-bank");
    bankZone.innerHTML = item.shuffled.map((word, idx) => {
      const used = builderChosen.includes(idx);
      return `<button type="button" class="word-chip ${used ? "used" : ""}" data-bank-pos="${idx}">${escapeHtml(word)}</button>`;
    }).join("");

    bankZone.querySelectorAll("[data-bank-pos]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pos = Number(btn.dataset.bankPos);
        if (!builderChosen.includes(pos)) {
          builderChosen.push(pos);
          renderBuilder();
        }
      });
    });
  }

  document.getElementById("btn-builder-clear").addEventListener("click", () => {
    builderChosen = [];
    const fb = document.getElementById("builder-feedback");
    fb.className = "quiz-feedback hidden";
    renderBuilder();
  });

  document.getElementById("btn-builder-check").addEventListener("click", () => {
    const item = DATA.builders[builderIdx];
    const userWords = builderChosen.map(i => item.shuffled[i]).join(" ");
    const correctStr = item.answer.join(" ");
    const fb = document.getElementById("builder-feedback");
    if (userWords === correctStr) {
      fb.className = "quiz-feedback ok";
      fb.innerHTML = `<strong>Sempurna!</strong> "${escapeHtml(correctStr)}" — susunan PANCAVIP-nya 100% tepat!`;
      speakText(correctStr);
    } else {
      fb.className = "quiz-feedback bad";
      fb.innerHTML = `<strong>Masih ada yang terbalik.</strong><br>Susunan benar: <strong>"${escapeHtml(correctStr)}"</strong>`;
    }
  });

  document.getElementById("btn-builder-next").addEventListener("click", () => {
    builderIdx = (builderIdx + 1) % DATA.builders.length;
    builderChosen = [];
    document.getElementById("builder-feedback").className = "quiz-feedback hidden";
    renderBuilder();
  });

  // ==================== Q&A SIMULATOR ====================
  let qnaAllOpen = false;

  function renderQna() {
    const grid = document.getElementById("qna-grid");
    grid.innerHTML = DATA.qna.map(item => `
      <article class="qna-card" id="qna-card-${item.id}">
        <div class="qna-q-head">
          <div>
            <span class="qna-pattern">#${item.id} · ${escapeHtml(item.pattern)}</span>
            <div class="qna-q-en">${escapeHtml(item.qEn)}</div>
            <div class="qna-q-id">${escapeHtml(item.qId)}</div>
          </div>
          <button type="button" class="speak-icon-btn" data-qna-ask="${item.id}">🔊 Juri</button>
        </div>
        <div>
          <button type="button" class="btn btn-outline btn-sm" data-qna-toggle="${item.id}">Buka / Tutup Jawaban</button>
        </div>
        <div class="qna-answer-box ${qnaAllOpen ? "" : "hidden"}" id="qna-ans-${item.id}">
          <div class="qna-ans-en">"${escapeHtml(item.ansSimple)}"</div>
          <div class="qna-ans-pron">Cara baca: ${escapeHtml(item.pron)}</div>
          <div class="qna-ans-id">Arti: ${escapeHtml(item.ansId)}</div>
          <div>
            <button type="button" class="speak-icon-btn" data-qna-speak-ans="${item.id}">🔊 Dengarkan Jawaban</button>
          </div>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll("[data-qna-ask]").forEach(btn => {
      btn.addEventListener("click", () => {
        const found = DATA.qna.find(x => x.id === Number(btn.dataset.qnaAsk));
        if (found) speakText(found.qEn);
      });
    });

    grid.querySelectorAll("[data-qna-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(`qna-ans-${btn.dataset.qnaToggle}`);
        if (box) box.classList.toggle("hidden");
      });
    });

    grid.querySelectorAll("[data-qna-speak-ans]").forEach(btn => {
      btn.addEventListener("click", () => {
        const found = DATA.qna.find(x => x.id === Number(btn.dataset.qnaSpeakAns));
        if (found) speakText(found.ansSimple);
      });
    });
  }

  document.getElementById("btn-toggle-all-qna").addEventListener("click", () => {
    qnaAllOpen = !qnaAllOpen;
    document.querySelectorAll(".qna-answer-box").forEach(b => {
      b.classList.toggle("hidden", !qnaAllOpen);
    });
  });

  document.getElementById("btn-random-qna").addEventListener("click", () => {
    const technicalQna = DATA.qna.slice(0, 10);
    const picked = technicalQna[Math.floor(Math.random() * technicalQna.length)];
    const spot = document.getElementById("qna-spotlight");
    spot.classList.remove("hidden");
    spot.innerHTML = `
      <span class="eyebrow">SIMULASI DADAKAN JURI APICTA</span>
      <div class="qna-q-en" style="margin-bottom:4px;">"${escapeHtml(picked.qEn)}"</div>
      <div class="qna-q-id" style="margin-bottom:10px;">(${escapeHtml(picked.qId)}) — Coba jawab dulu pakai suaramu selama 10–15 detik!</div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
        <button type="button" class="btn btn-primary btn-sm" id="spot-ask">🔊 Ulangi Suara Juri</button>
        <button type="button" class="btn btn-outline btn-sm" id="spot-reveal">Lihat Kunci Jawaban</button>
      </div>
      <div id="spot-ans" class="qna-answer-box hidden">
        <div class="qna-ans-en">"${escapeHtml(picked.ansSimple)}"</div>
        <div class="qna-ans-pron">Cara baca: ${escapeHtml(picked.pron)}</div>
        <div class="qna-ans-id">Arti: ${escapeHtml(picked.ansId)}</div>
        <div><button type="button" class="speak-icon-btn" id="spot-speak-ans">🔊 Dengarkan Jawaban</button></div>
      </div>
    `;
    speakText(picked.qEn);
    document.getElementById("spot-ask").addEventListener("click", () => speakText(picked.qEn));
    document.getElementById("spot-reveal").addEventListener("click", () => {
      document.getElementById("spot-ans").classList.toggle("hidden");
    });
    document.getElementById("spot-speak-ans").addEventListener("click", () => speakText(picked.ansSimple));
  });

  // ==================== INIT ====================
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
