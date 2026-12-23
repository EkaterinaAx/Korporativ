
(() => {
  "use strict";

  const QUESTIONS = [
    {
      category: "НОВОГОДНЯЯ ПСИХОЛОГИЯ",
      q: "Что первым делом делает человек 1 января?",
      a: [
        "Начинает новую жизнь.",
        "Проверяет, осталась ли еда.",
        "Обещает больше никогда не пить.",
        "Пытается вспомнить, какой сегодня день."
      ],
      correct: 3,
      comment: "Поздравляем! Ваш мозг успешно загрузился. Обновление системы завершено на 3%."
    },
    {
      category: "ОФИСНЫЙ НОВЫЙ ГОД",
      q: "Если коллега говорит «Я буквально на пять минут», сколько это?",
      a: [
        "Пять минут.",
        "Пятнадцать минут.",
        "До следующего Нового года.",
        "Пока не закончится кофе."
      ],
      correct: 2,
      comment: "Пять минут в офисе — это отдельная единица измерения времени."
    },
    {
      category: "ДЕД МОРОЗ",
      q: "Почему Дед Мороз не работает в офисе?",
      a: [
        "Не любит дедлайны.",
        "Не хочет заполнять отчёты.",
        "У него слишком много красных флагов.",
        "Все варианты правильные."
      ],
      correct: 3,
      comment: "Отдел кадров уже пытается его найти. Но он опять ушёл в отпуск."
    },
    {
      category: "НОВОГОДНЕЕ ЧУДО",
      q: "Что самое невероятное может произойти 31 декабря?",
      a: [
        "Все задачи выполнены.",
        "Никто не опоздал.",
        "Принтер работает.",
        "Все варианты одновременно."
      ],
      correct: 3,
      comment: "Это не чудо. Это сбой в матрице."
    },
    {
      category: "ПРАЗДНИЧНЫЙ ИНТЕЛЛЕКТ",
      q: "Как понять, что праздник удался?",
      a: [
        "Все танцуют.",
        "Все смеются.",
        "Кто-то уже фотографируется с ёлкой.",
        "Никто не помнит, кто включил музыку."
      ],
      correct: 3,
      comment: "Следствие ведут корпоративные детективы."
    },
    {
      category: "ОЛИВЬЕ",
      q: "Что произойдёт, если оставить тазик оливье без присмотра?",
      a: [
        "Он исчезнет.",
        "Появится второй тазик.",
        "Кто-то скажет: «Я только попробовать».",
        "Всё перечисленное."
      ],
      correct: 3,
      comment: "Оливье — это не салат. Это образ жизни."
    },
    {
      category: "НОВОГОДНЯЯ МАГИЯ",
      q: "Что нельзя говорить человеку 31 декабря?",
      a: [
        "С Новым годом!",
        "Где салаты?",
        "Давай обсудим рабочие задачи.",
        "Передай мандарины."
      ],
      correct: 2,
      comment: "За такое можно лишиться мандарина и уважения коллектива."
    },
    {
      category: "СНЕГОВИК",
      q: "Почему снеговик не ходит в спортзал?",
      a: [
        "Боится растаять.",
        "У него нет абонемента.",
        "Он и так в отличной форме.",
        "Не хочет худеть к лету."
      ],
      correct: 0,
      comment: "Главное — не перегреваться. Особенно на корпоративе."
    },
    {
      category: "НОВОГОДНИЙ БЮДЖЕТ",
      q: "Куда исчезают деньги перед Новым годом?",
      a: [
        "Подарки.",
        "Продукты.",
        "Украшения.",
        "В другое измерение."
      ],
      correct: 3,
      comment: "Финансовая аналитика подтверждает: деньги ушли за мандаринами и не вернулись."
    },
    {
      category: "УТРО ПОСЛЕ КОРПОРАТИВА",
      q: "Что является самым важным навыком 1 января?",
      a: [
        "Быстро находить воду.",
        "Узнавать людей по голосу.",
        "Проверять фотографии.",
        "Делать вид, что всё было под контролем."
      ],
      correct: 3,
      comment: "Профессиональный уровень: корпоративный ниндзя."
    },
    {
      category: "НОВОГОДНИЕ ОБЕЩАНИЯ",
      q: "Какое обещание чаще всего даётся в новогоднюю ночь?",
      a: [
        "Начну заниматься спортом.",
        "Буду правильно питаться.",
        "Буду меньше сидеть в телефоне.",
        "Всё сразу, начиная с понедельника."
      ],
      correct: 3,
      comment: "Понедельник уже направил официальный отказ."
    },
    {
      category: "ПОДАРКИ",
      q: "Что самое страшное получить на корпоративе?",
      a: [
        "Носки.",
        "Ежедневник.",
        "Кружку с надписью «Лучший сотрудник».",
        "Подарок, который ты сам подарил год назад."
      ],
      correct: 3,
      comment: "Экономика замкнутого подарочного цикла."
    },
    {
      category: "ЁЛКА",
      q: "Почему ёлка лучше некоторых людей?",
      a: [
        "Всегда нарядная.",
        "Не спорит.",
        "Не задаёт вопросов.",
        "Не просит срочно созвониться."
      ],
      correct: 3,
      comment: "Ёлка — идеальный коллега. Особенно в декабре."
    },
    {
      category: "ТАЙНА МАНДАРИНОВ",
      q: "Сколько мандаринов можно съесть за один вечер?",
      a: [
        "Один.",
        "Три.",
        "Пять.",
        "Пока не начнёшь пахнуть Новым годом."
      ],
      correct: 3,
      comment: "Вы официально стали главным источником витамина С."
    },
    {
      category: "КОРПОРАТИВНЫЙ ТАНЦПОЛ",
      q: "Кто обычно первым выходит танцевать?",
      a: [
        "Самый смелый.",
        "Самый весёлый.",
        "Тот, кто сказал, что не будет танцевать.",
        "Директор танцевального движения."
      ],
      correct: 2,
      comment: "Классический сюжет: обещал сидеть, теперь танцует с салфеткой."
    },
    {
      category: "НОВОГОДНИЙ ДЕДЛАЙН",
      q: "Когда лучше всего выполнять рабочие задачи перед праздниками?",
      a: [
        "За месяц.",
        "За неделю.",
        "За день.",
        "Когда уже выключили свет."
      ],
      correct: 3,
      comment: "Это называется управление временем по новогодней системе."
    },
    {
      category: "ОФИСНЫЙ ГОРОСКОП",
      q: "Что ждёт человека, который в январе сказал «В этом году точно без стресса»?",
      a: [
        "Спокойствие.",
        "Гармония.",
        "Дзен.",
        "Первое срочное совещание 3 января."
      ],
      correct: 3,
      comment: "Звёзды предупреждали. Просто календарь не читали."
    },
    {
      category: "НОВОГОДНИЙ ИНТЕЛЛЕКТ",
      q: "Что общего у Деда Мороза и хорошего руководителя?",
      a: [
        "Оба появляются неожиданно.",
        "Оба обещают подарки.",
        "Оба знают, кто плохо себя вёл.",
        "Всё перечисленное."
      ],
      correct: 3,
      comment: "Служба внутреннего контроля уже выехала."
    },
    {
      category: "ПРЕДСКАЗАНИЕ",
      q: "Что обязательно произойдёт в новом году?",
      a: [
        "Будет много планов.",
        "Появятся новые задачи.",
        "Кто-то скажет «Давайте после праздников».",
        "Всё перечисленное."
      ],
      correct: 3,
      comment: "Предсказание настолько точное, что даже календарь испугался."
    },
    {
      category: "ГЛАВНЫЙ ВОПРОС ГОДА",
      q: "Что на самом деле самое главное в Новом году?",
      a: [
        "Деньги.",
        "Успех.",
        "Здоровье.",
        "Чтобы все были счастливы, здоровы, рядом и чтобы было поменьше рабочих чатов."
      ],
      correct: 3,
      comment: "Вот это правильный ответ! Пусть в новом году будет больше радости, путешествий, любви, денег и мира в наших домах!"
    }
  ];

  const $ = id => document.getElementById(id);

  const screens = {
    start: $("startScreen"),
    game: $("gameScreen"),
    final: $("finalScreen")
  };

  const STORE = "novogodniy-bespredel-2027-v1";

  let state = {
    index: 0,
    score: 0,
    answers: Array(20).fill(null),
    duration: 20,
    remaining: 20,
    paused: false,
    started: false,
    finished: false
  };

  let timerId = null;
  let audioCtx = null;
  let masterGain = null;
  let musicTimer = null;
  let musicOn = true;
  let volume = .45;
  let toastTimer = null;

  const letters = ["А", "Б", "В", "Г"];

  // СОХРАНЕНИЕ И ВОССТАНОВЛЕНИЕ

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE));

      if (
        saved &&
        Array.isArray(saved.answers) &&
        saved.answers.length === 20
      ) {
        state = {
          ...state,
          ...saved,
          answers: saved.answers.slice(0, 20)
        };

        // После перезагрузки игра всегда ставится на паузу.
        state.paused = true;

        state.remaining = Math.max(
          0,
          Math.min(state.duration, Number(state.remaining) || state.duration)
        );
      }
    } catch (e) {
      console.warn("Не удалось восстановить сохранение", e);
    }
  }

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
    } catch (e) {
      showToast("Не удалось сохранить прогресс в браузере");
    }
  }

  function answered() {
    return state.answers.filter(x => x !== null).length;
  }

  function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove("active"));
    screens[name].classList.add("active");
  }

  // ЗВУКИ И МУЗЫКА

  function audioInit() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;

      if (!AC) return;

      audioCtx = new AC();

      masterGain = audioCtx.createGain();
      masterGain.gain.value = volume;
      masterGain.connect(audioCtx.destination);
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function tone(freq, duration, type = "sine", gain = .12, delay = 0) {
    if (!audioCtx || !musicOn) return;

    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    const t = audioCtx.currentTime + delay;

    o.type = type;
    o.frequency.setValueAtTime(freq, t);

    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(
      Math.max(.001, gain),
      t + .02
    );
    g.gain.exponentialRampToValueAtTime(
      .0001,
      t + duration
    );

    o.connect(g);
    g.connect(masterGain);

    o.start(t);
    o.stop(t + duration + .03);
  }

  function sound(kind) {
    audioInit();

    if (!audioCtx || !musicOn) return;

    const sets = {
      correct: [
        [523, .12],
        [659, .12],
        [784, .2]
      ],
      wrong: [
        [180, .18],
        [130, .25]
      ],
      tick: [
        [880, .06]
      ],
      end: [
        [523, .15],
        [659, .15],
        [784, .15],
        [1046, .4]
      ],
      start: [
        [392, .12],
        [523, .12],
        [659, .12],
        [784, .25]
      ]
    };

    (sets[kind] || []).forEach((n, i) => {
      tone(
        n[0],
        n[1],
        kind === "wrong" ? "triangle" : "sine",
        kind === "tick" ? .04 : .13,
        i * .11
      );
    });
  }

  function startMusic() {
    audioInit();

    if (!audioCtx || !musicOn || musicTimer) return;

    const notes = [
      392, 494, 587, 494,
      440, 523, 659, 523,
      392, 494, 587, 784,
      659, 587, 523, 440
    ];

    let i = 0;

    musicTimer = setInterval(() => {
      if (!musicOn || state.paused) return;

      tone(notes[i % notes.length], .34, "sine", .025);
      i++;
    }, 410);
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function setMusic(on) {
    musicOn = on;

    $("soundToggle").textContent = on ? "🔊" : "🔇";

    if (on) {
      audioInit();
      startMusic();
    } else {
      stopMusic();
    }
  }

  // УВЕДОМЛЕНИЯ

  function showToast(message) {
    const el = $("toast");

    el.textContent = message;
    el.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 2200);
  }

  // ТАЙМЕР

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimer() {
    stopTimer();

    if (
      state.paused ||
      state.finished ||
      !state.started ||
      state.answers[state.index] !== null
    ) {
      return;
    }

    timerId = setInterval(() => {
      state.remaining = Math.max(0, state.remaining - 1);

      updateTimer();
      save();

      if (state.remaining <= 0) {
        stopTimer();

        sound("wrong");

        $("questionStatus").textContent = "ВРЕМЯ ВЫШЛО";

        showToast(
          "⏰ Время! Дед Мороз уже забрал секундомер."
        );
      }
    }, 1000);
  }

  function updateTimer() {
    const n = $("timer");

    n.textContent = state.remaining;

    $("timerLabel").textContent = state.duration + " СЕК";

    $("timerBar").style.width =
      (state.remaining / state.duration * 100) + "%";

    $("timerBar").classList.toggle(
      "urgent",
      state.remaining <= 5
    );

    n.classList.toggle(
      "urgent",
      state.remaining <= 5
    );
  }

  // ОТОБРАЖЕНИЕ ВОПРОСА

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));
  }

  function render() {
    const q = QUESTIONS[state.index];

    $("questionNumber").textContent =
      String(state.index + 1).padStart(2, "0");

    $("category").textContent = q.category;
    $("questionText").textContent = q.q;
    $("score").textContent = state.score;

    $("progressBar").style.width =
      ((state.index + 1) / 20 * 100) + "%";

    $("answeredCount").textContent = answered();
    $("remainingCount").textContent = 20 - answered();

    $("prevBtn").disabled = state.index === 0;
    $("prevBtn").style.opacity =
      state.index === 0 ? ".4" : "1";

    $("nextBtn").textContent =
      state.index === 19
        ? "Завершить шоу →"
        : "Следующий вопрос →";

    const chosen = state.answers[state.index];

    $("answers").innerHTML = "";

    q.a.forEach((answer, i) => {
      const btn = document.createElement("button");

      btn.className = "answer-btn";
      btn.type = "button";

      btn.innerHTML = `
        <span class="answer-letter">${letters[i]}</span>
        <span>${escapeHtml(answer)}</span>
      `;

      btn.addEventListener("click", () => choose(i));

      if (chosen !== null) {
        btn.disabled = true;

        if (i === q.correct) {
          btn.classList.add("correct");
        } else if (i === chosen) {
          btn.classList.add("wrong");
        }
      }

      $("answers").appendChild(btn);
    });

    const feedback = $("feedback");

    if (chosen !== null) {
      feedback.hidden = false;

      $("feedbackIcon").textContent =
        chosen === q.correct ? "🎉" : "🫠";

      $("feedbackTitle").textContent =
        chosen === q.correct
          ? "ВОТ ЭТО МОЗГОВАЯ АКТИВНОСТЬ! +1 БАЛЛ"
          : "ОЙ. МЫСЛЬ БЫЛА, НО НЕ ТУДА.";

      $("feedbackComment").textContent = q.comment;

      $("questionStatus").textContent = "ОТВЕТ ЗАФИКСИРОВАН";
    } else {
      feedback.hidden = true;

      $("questionStatus").textContent = "ВЫБИРАЕМ ОТВЕТ";
    }

    if (chosen === null && state.remaining === 0) {
      $("questionStatus").textContent = "ВРЕМЯ ВЫШЛО";
    }

    updateTimer();

    $("pauseBtn").textContent =
      state.paused ? "▶ ПРОДОЛЖИТЬ" : "Ⅱ ПАУЗА";

    $("jumpQuestion").value = String(state.index + 1);

    save();
  }

  // ВЫБОР ОТВЕТА

  function choose(i) {
    if (
      !state.started ||
      state.finished ||
      state.paused ||
      state.answers[state.index] !== null
    ) {
      return;
    }

    audioInit();

    const q = QUESTIONS[state.index];

    state.answers[state.index] = i;

    if (i === q.correct) {
      state.score++;
      sound("correct");
    } else {
      sound("wrong");
    }

    stopTimer();
    render();
  }

  // РАСКРЫТИЕ ПРАВИЛЬНОГО ОТВЕТА

  function reveal() {
    if (!state.started) return;

    const q = QUESTIONS[state.index];

    if (state.answers[state.index] === null) {
      state.answers[state.index] = q.correct;
      state.score++;

      sound("correct");
    } else {
      showToast(
        "Ответ уже зафиксирован — повторно балл не начисляется."
      );
      return;
    }

    stopTimer();
    render();
  }

  // ПЕРЕХОДЫ

  function move(delta) {
    if (!state.started) return;

    const next = state.index + delta;

    if (next < 0 || next >= 20) {
      if (delta > 0 && state.index === 19) {
        finish();
      }

      return;
    }

    state.index = next;
    state.remaining = state.duration;
    state.paused = false;

    render();
    startTimer();
  }

  function skip() {
    if (!state.started) return;

    if (state.answers[state.index] === null) {
      state.answers[state.index] = -1;
    }

    stopTimer();

    if (state.index === 19) {
      finish();
      return;
    }

    move(1);
  }

  // ПАУЗА

  function togglePause() {
    if (!state.started || state.finished) return;

    state.paused = !state.paused;

    if (state.paused) {
      stopTimer();
    } else {
      startTimer();
    }

    render();
    save();
  }

  // ФИНАЛ

  function finish() {
    stopTimer();

    state.finished = true;
    state.paused = false;

    save();

    showScreen("final");

    const pct = Math.round(state.score / 20 * 100);

    $("finalScore").textContent = state.score;
    $("finalPercent").textContent = pct + "%";
    $("finalAnswered").textContent = answered();

    let title;
    let txt;

    if (state.score >= 18) {
      title = "НОВОГОДНИЙ ГЕНИЙ!";
      txt = "Даже Дед Мороз списывает у вас!";
    } else if (state.score >= 15) {
      title = "ГЛАВНЫЙ ЭКСПЕРТ ПО МАНДАРИНАМ И ЖИЗНИ!";
      txt = "Ваш уровень мудрости пугает даже праздничный календарь.";
    } else if (state.score >= 11) {
      title = "ЧЕЛОВЕК-ПРАЗДНИК!";
      txt = "Мозг ещё работает, но уже с перебоями!";
    } else if (state.score >= 7) {
      title = "ЖЕРТВА ОЛИВЬЕ!";
      txt = "Вы старались, и это уже подвиг!";
    } else {
      title = "ЛЕГЕНДА КОРПОРАТИВА!";
      txt = "Вы пришли не за знаниями, а за атмосферой!";
    }

    $("rankTitle").textContent = title;
    $("rankText").textContent = txt;

    setMusic(false);
    sound("end");
    confetti();
  }

  // КОНФЕТТИ

  function confetti() {
    const colors = [
      "#ffc857",
      "#00c987",
      "#f04448",
      "#fff"
    ];

    for (let i = 0; i < 65; i++) {
      const e = document.createElement("i");

      e.className = "confetti-piece";

      e.style.left = Math.random() * 100 + "vw";
      e.style.background = colors[i % colors.length];

      e.style.animationDelay =
        Math.random() * 1.8 + "s";

      e.style.transform =
        `rotate(${Math.random() * 180}deg)`;

      document.body.appendChild(e);

      setTimeout(() => e.remove(), 4200);
    }
  }

  // СБРОС

  function reset() {
    stopTimer();
    stopMusic();

    state = {
      index: 0,
      score: 0,
      answers: Array(20).fill(null),
      duration: 20,
      remaining: 20,
      paused: false,
      started: false,
      finished: false
    };

    save();

    $("timerDuration").value = 20;

    showScreen("start");
    closeHost();

    showToast(
      "Игра сброшена. Оливье снова в безопасности."
    );
  }

  // НАЧАЛО ИГРЫ

  function begin() {
    audioInit();

    setMusic(true);
    sound("start");

    state.started = true;
    state.finished = false;
    state.paused = false;
    state.index = 0;
    state.remaining = state.duration;

    save();

    showScreen("game");

    render();
    startTimer();
    confetti();
  }

  // ПАНЕЛЬ ВЕДУЩЕГО

  function openHost() {
    $("hostPanel").classList.add("open");
    $("hostPanel").setAttribute("aria-hidden", "false");
  }

  function closeHost() {
    $("hostPanel").classList.remove("open");
    $("hostPanel").setAttribute("aria-hidden", "true");
  }

  function changeScore(d) {
    state.score = Math.max(
      0,
      Math.min(20, state.score + d)
    );

    render();

    showToast(
      d > 0
        ? "Баллы добавлены. Ведущий сегодня добрый!"
        : "Баллы сняты. Суровая новогодняя бухгалтерия."
    );
  }

  // ИНИЦИАЛИЗАЦИЯ

  function init() {
    load();

    QUESTIONS.forEach((q, i) => {
      const o = document.createElement("option");

      o.value = String(i + 1);

      o.textContent =
        `${String(i + 1).padSt
