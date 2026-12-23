
"use strict";

// ========================================
// БИБЛИОТЕЧНЫЙ БЕСПРЕДЕЛ — 2027
// ========================================

// 20 ВОПРОСОВ

const questions = [
  {
    title: "Библиотечная психология",
    question: "Что делает библиотекарь, когда читатель говорит: «Я только посмотреть»?",
    answers: [
      "А. Улыбается и верит.",
      "Б. Готовит читательский билет.",
      "В. Мысленно прощается с тишиной.",
      "Г. Уже знает, что тот уйдёт с пятью книгами."
    ],
    correctAnswer: 3,
    comment: "Опытный библиотекарь видит будущий абонемент даже в глазах случайного прохожего!"
  },
  {
    title: "Книжные должники",
    question: "Читатель обещал вернуть книгу ещё в прошлом году. Где она сейчас?",
    answers: [
      "А. На прикроватной тумбочке.",
      "Б. В отпуске вместе с читателем.",
      "В. Передана по наследству.",
      "Г. Уже стала семейной реликвией."
    ],
    correctAnswer: 3,
    comment: "Поздравляем! Вы обнаружили бессрочный читательский абонемент. Книга уже привыкла к новой семье."
  },
  {
    title: "Рабочий день библиотекаря",
    question: "Что библиотекарь считает настоящим чудом?",
    answers: [
      "А. Отчёт заполнился самостоятельно.",
      "Б. Компьютер не завис.",
      "В. Все книги вернули вовремя.",
      "Г. Всё перечисленное одновременно."
    ],
    correctAnswer: 3,
    comment: "Такое бывает раз в сто лет. Обычно в сказках. И то не во всех!"
  },
  {
    title: "Литературный корпоратив",
    question: "Кто из литературных героев лучше всех справился бы с библиотечным отчётом?",
    answers: [
      "А. Шерлок Холмс — всё расследует.",
      "Б. Буратино — найдёт золотой ключик.",
      "В. Золушка — успеет до полуночи.",
      "Г. Никто. Даже волшебная палочка бессильна."
    ],
    correctAnswer: 3,
    comment: "Отчёт — это не сказка. Тут даже волшебники просят продлить срок сдачи!"
  },
  {
    title: "Директорский контроль",
    question: "Что происходит, когда директор заходит в библиотеку и говорит: «Я просто посмотреть»?",
    answers: [
      "А. Все начинают работать ещё активнее.",
      "Б. Компьютеры внезапно перестают зависать.",
      "В. Даже книги становятся ровнее на полках.",
      "Г. Все варианты правильные."
    ],
    correctAnswer: 3,
    comment: "У руководства есть особая суперсила: появляться именно тогда, когда кто-то собирался выпить чай!"
  },
  {
    title: "Новогоднее чудо",
    question: "Что произойдёт, если оставить библиотеку без присмотра в новогоднюю ночь?",
    answers: [
      "А. Книги начнут читать друг друга.",
      "Б. Пушкин потребует авторские отчисления.",
      "В. Дед Мороз возьмёт абонемент.",
      "Г. Все варианты правильные."
    ],
    correctAnswer: 3,
    comment: "А наутро в электронном каталоге появится новая запись: «Дед Мороз. Читатель со стажем»."
  },
  {
    title: "Библиотечный фонд",
    question: "Как понять, что книга давно не пользовалась спросом?",
    answers: [
      "А. На ней вырос небольшой слой пыли.",
      "Б. Она познакомилась со всеми соседями на полке.",
      "В. Она уже забыла, что такое читатель.",
      "Г. Все варианты правильные."
    ],
    correctAnswer: 3,
    comment: "Главное — не обижать книгу. Вдруг завтра её возьмёт самый требовательный читатель!"
  },
  {
    title: "Современные технологии",
    question: "Что делает библиотекарь, когда электронный каталог завис?",
    answers: [
      "А. Перезагружает компьютер.",
      "Б. Зовёт самого продвинутого коллегу.",
      "В. Разговаривает с техникой ласковым голосом.",
      "Г. Обещает компьютеру больше никогда не ругать."
    ],
    correctAnswer: 2,
    comment: "Библиотекарь — это специалист, который умеет находить общий язык даже с зависшей техникой!"
  },
  {
    title: "Читательская загадка",
    question: "Какой вопрос библиотекарь слышит чаще всего?",
    answers: [
      "А. Где у вас туалет?",
      "Б. А что-нибудь интересненькое есть?",
      "В. А можно без регистрации?",
      "Г. А вы не знаете, где я оставил очки?"
    ],
    correctAnswer: 1,
    comment: "На вопрос «что-нибудь интересненькое» библиотекарь способен предложить полбиблиотеки. Но читатель всё равно выберет то, что уже читал!"
  },
  {
    title: "Библиотечные мероприятия",
    question: "Что самое сложное в организации культурного мероприятия?",
    answers: [
      "А. Найти свободный зал.",
      "Б. Собрать участников.",
      "В. Уложиться в сценарий.",
      "Г. Сделать так, чтобы никто не спросил: «А когда уже чай?»"
    ],
    correctAnswer: 3,
    comment: "Чай — это не просто напиток. Это главный спонсор культурной деятельности!"
  },
  {
    title: "Новый год в библиотеке",
    question: "Какой подарок библиотекарь считает самым ценным?",
    answers: [
      "А. Новый компьютер.",
      "Б. Премию.",
      "В. Большой отпуск.",
      "Г. Чтобы все книги вернули, отчёты приняли и никто не звонил по работе."
    ],
    correctAnswer: 3,
    comment: "Вот это настоящий праздничный набор! Заверните, пожалуйста, два!"
  },
  {
    title: "Литературные герои",
    question: "Кого библиотекарь первым отправит искать пропавшую книгу?",
    answers: [
      "А. Шерлока Холмса.",
      "Б. Колобка — он везде побывал.",
      "В. Кота в сапогах.",
      "Г. Всех сразу. Дело серьёзное!"
    ],
    correctAnswer: 0,
    comment: "Шерлок уже изучает формуляр. Подозреваемый — читатель, который сказал: «Я ничего не брал»."
  },
  {
    title: "Отчётная эпопея",
    question: "Сколько отчётов нужно библиотекарю, чтобы почувствовать приближение Нового года?",
    answers: [
      "А. Один.",
      "Б. Пять.",
      "В. Десять.",
      "Г. Столько, что Дед Мороз попросит уволить его из отчётного отдела."
    ],
    correctAnswer: 3,
    comment: "Санта приносит подарки, библиотекарь приносит таблицы. У каждого своя магия!"
  },
  {
    title: "Книжный фонд",
    question: "Что сказала бы библиотечная книга, если бы умела разговаривать?",
    answers: [
      "А. Возьмите меня почитать!",
      "Б. Не ставьте меня вверх ногами!",
      "В. Не загибайте мне страницы!",
      "Г. Да заберите меня уже кто-нибудь!"
    ],
    correctAnswer: 3,
    comment: "Книги тоже хотят внимания. Особенно те, которые уже третий год стоят на выставке!"
  },
  {
    title: "Библиотечный характер",
    question: "Что делает библиотекарь, когда слышит: «У нас тут маленькое мероприятие, всего на пять минут»?",
    answers: [
      "А. Спокойно соглашается.",
      "Б. Начинает искать микрофон.",
      "В. Готовит сценарий на три часа.",
      "Г. Мысленно открывает трудовой кодекс."
    ],
    correctAnswer: 2,
    comment: "Пять минут в библиотеке — это начало большого культурного проекта с отчётом, фотографиями и благодарностями!"
  },
  {
    title: "Корпоративная магия",
    question: "Кто первым выходит танцевать на библиотечном корпоративе?",
    answers: [
      "А. Самый скромный сотрудник.",
      "Б. Тот, кто обещал весь вечер сидеть.",
      "В. Человек, который ещё пять минут назад искал пульт.",
      "Г. Все перечисленные."
    ],
    correctAnswer: 3,
    comment: "В библиотеке царит тишина. На корпоративе — исторический пересмотр этого правила!"
  },
  {
    title: "Электронная библиотека",
    question: "Чем электронная книга отличается от бумажной?",
    answers: [
      "А. Её нельзя забыть на кухне.",
      "Б. Она не занимает места на полке.",
      "В. Она может зависнуть в самый интересный момент.",
      "Г. Всё перечисленное."
    ],
    correctAnswer: 3,
    comment: "Но есть и хорошая новость: электронная книга не требует протирать с неё пыль!"
  },
  {
    title: "Директор и Новый год",
    question: "Какое новогоднее желание загадает коллектив библиотеке?",
    answers: [
      "А. Больше читателей.",
      "Б. Современное оборудование.",
      "В. Побольше финансирования.",
      "Г. Всё перечисленное, и чтобы это уже было утверждено!"
    ],
    correctAnswer: 3,
    comment: "Коллектив мечтает масштабно. А директор уже мысленно составляет план реализации!"
  },
  {
    title: "Библиотечное пророчество",
    question: "Что обязательно случится в новом году?",
    answers: [
      "А. Появятся новые читатели.",
      "Б. Будут новые мероприятия.",
      "В. Снова понадобится срочный отчёт.",
      "Г. Всё перечисленное!"
    ],
    correctAnswer: 3,
    comment: "Предсказание проверено библиотечным каталогом. Совпадение — 100%!"
  },
  {
    title: "Главный вопрос года",
    question: "Что самое главное для библиотечного коллектива в новом году?",
    answers: [
      "А. Чтобы читатели любили книги.",
      "Б. Чтобы коллеги поддерживали друг друга.",
      "В. Чтобы было здоровье, счастье и благополучие.",
      "Г. Всё перечисленное, и чтобы книги возвращали вовремя!"
    ],
    correctAnswer: 3,
    comment: "Вот это правильный ответ! Пусть библиотека будет полна читателей, идей, улыбок и добрых событий. Пусть каждый день приносит радость, а работа остаётся любимым делом!"
  }
];

// ========================================
// СОСТОЯНИЕ ИГРЫ
// ========================================

let currentQuestion = 0;
let score = 0;
let answered = false;

const $ = id => document.getElementById(id);

// ========================================
// ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ
// ========================================

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  $(id).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// ========================================
// ЗАПУСК
// ========================================

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;

  showScreen("quizScreen");
  renderQuestion();
}

// ========================================
// ОТОБРАЖЕНИЕ ВОПРОСА
// ========================================

function renderQuestion() {
  const q = questions[currentQuestion];

  answered = false;

  $("questionNumber").textContent =
    `ВОПРОС №${currentQuestion + 1}`;

  $("questionCategory").textContent = q.title;
  $("questionText").textContent = q.question;

  $("questionCounter").textContent =
    `ВОПРОС ${currentQuestion + 1} ИЗ ${questions.length}`;

  $("scoreCounter").textContent =
    `⭐ ${score} правильных`;

  $("progressBar").style.width =
    `${currentQuestion / questions.length * 100}%`;

  $("feedback").classList.add("hidden");
  $("nextButton").classList.add("hidden");

  $("nextButton").textContent =
    currentQuestion === questions.length - 1
      ? "ПОДВЕСТИ ИТОГИ 🎉"
      : "СЛЕДУЮЩИЙ ВОПРОС →";

  const container = $("answersContainer");
  container.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "answer-button";
    button.textContent = answer;

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    container.appendChild(button);
  });
}

// ========================================
// ВЫБОР ОТВЕТА
// ========================================

function selectAnswer(index) {
  if (answered) return;

  answered = true;

  const q = questions[currentQuestion];

  const buttons =
    document.querySelectorAll(".answer-button");

  const correct = index === q.correctAnswer;

  if (correct) {
    score++;
  }

  buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === q.correctAnswer) {
      button.classList.add("correct");
    } else if (i === index) {
      button.classList.add("wrong");
    }
  });

  $("scoreCounter").textContent =
    `⭐ ${score} правильных`;

  $("progressBar").style.width =
    `${(currentQuestion + 1) / questions.length * 100}%`;

  showFeedback(correct, q.comment);
}

// ========================================
// ПОКАЗ КОММЕНТАРИЯ
// ========================================

function showFeedback(correct, comment) {
  $("feedbackTitle").textContent = correct
    ? "🎉 ВЕРНО! БИБЛИОТЕЧНЫЙ ГЕНИЙ!"
    : "😂 НЕВЕРНО! КНИГИ ВАС ПРОСТЯТ!";

  $("feedbackComment").textContent =
    `«${comment}»`;

  $("feedback").classList.remove("hidden");
  $("nextButton").classList.remove("hidden");
}

// ========================================
// СЛЕДУЮЩИЙ ВОПРОС
// ========================================

function nextQuestion() {
  if (!answered) return;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showFinalScreen();
  }
}

// ========================================
// ФИНАЛЬНЫЕ РЕЗУЛЬТАТЫ
// ========================================

function showFinalScreen() {
  $("finalScore").textContent = score;

  $("finalPercent").textContent =
    `${Math.round(score / questions.length * 100)}%`;

  let message;

  if (score >= 18) {
    message =
      "🏆 ХРАНИТЕЛЬ БИБЛИОТЕЧНОЙ МУДРОСТИ! Вы знаете о книгах всё. Даже то, чего не знают сами авторы!";
  } else if (score >= 14) {
    message =
      "🥂 БИБЛИОТЕЧНЫЙ ПРОФЕССИОНАЛ! Вас не испугают ни читатели, ни отчёты, ни внезапная инвентаризация!";
  } else if (score >= 10) {
    message =
      "📚 МАСТЕР КНИЖНЫХ ПОЛОК! Вы уверенно ориентируетесь в библиотеке, но иногда заглядываете не в тот раздел!";
  } else if (score >= 6) {
    message =
      "🍊 КНИЖНЫЙ РОМАНТИК! Вы любите книги, но отчёты пока любят вас не очень!";
  } else {
    message =
      "🎅 ПОЧЁТНЫЙ ЧИТАТЕЛЬ! Не переживайте, главное — вовремя вернуть книгу и не забыть, где оставили читательский билет!";
  }

  $("resultMessage").textContent = message;

  $("progressBar").style.width = "100%";

  showScreen("finalScreen");

  createConfetti();
}

// ========================================
// КОНФЕТТИ
// ========================================

function createConfetti() {
  const symbols = [
    "🎉", "📚", "✨", "🎄", "🎁", "❄️", "⭐", "🥂"
  ];

  for (let i = 0; i < 65; i++) {
    const el = document.createElement("span");

    el.className = "confetti";

    el.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    el.style.left = `${Math.random() * 100}%`;
    el.style.animationDelay = `${Math.random() * 2}s`;
    el.style.fontSize = `${14 + Math.random() * 20}px`;

    document.body.appendChild(el);

    el.addEventListener("animationend", () => {
      el.remove();
    });
  }
}

// ========================================
// ПОВТОРНАЯ ИГРА
// ========================================

function restartQuiz() {
  document.querySelectorAll(".confetti").forEach(el => {
    el.remove();
  });

  startQuiz();
}

// ========================================
// ПОДЕЛИТЬСЯ РЕЗУЛЬТАТОМ
// ========================================

async function shareResult() {
  const message =
    `Я прошёл викторину «БИБЛИОТЕЧНЫЙ БЕСПРЕДЕЛ — 2027» и набрал ${score} из 20! 📚🎄 А ты справишься?`;

  const data = {
    title: "БИБЛИОТЕЧНЫЙ БЕСПРЕДЕЛ — 2027",
    text: message,
    url: window.location.href
  };

  try {
    if (navigator.share &&
        (!navigator.canShare || navigator.canShare(data))) {
      await navigator.share(data);
      return;
    }

    const text = `${message}\n${window.location.href}`;

    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);

      $("shareButton").textContent =
        "✅ РЕЗУЛЬТАТ СКОПИРОВАН!";

      return;
    }

    const area = document.createElement("textarea");

    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";

    document.body.appendChild(area);
    area.select();

    const success = document.execCommand("copy");

    area.remove();

    $("shareButton").textContent = success
      ? "✅ РЕЗУЛЬТАТ СКОПИРОВАН!"
      : "Скопируйте текст вручную.";

  } catch (error) {
    if (error.name === "AbortError") return;

    $("shareButton").textContent =
      "Не удалось поделиться. Попробуйте ещё раз.";
  }
}

// ========================================
// СНЕГОПАД
// ========================================

function createSnow() {
  const container = $("snow");

  const reducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) return;

  const count = window.innerWidth < 600 ? 20 : 40;

  for (let i = 0; i < count; i++) {
    const snow = document.createElement("span");

    snow.className = "snowflake";
    snow.textContent = "❄";

    snow.style.left = `${Math.random() * 100}%`;
    snow.style.fontSize = `${8 + Math.random() * 14}px`;
    snow.style.animationDuration = `${7 + Math.random() * 10}s`;
    snow.style.animationDelay = `${Math.random() * 10}s`;

    container.appendChild(snow);
  }
}

// ========================================
// ПОДКЛЮЧЕНИЕ КНОПОК
// ========================================

$("startButton").addEventListener("click", startQuiz);

$("nextButton").addEventListener("click", nextQuestion);

$("restartButton").addEventListener("click", restartQuiz);

$("shareButton").addEventListener("click", shareResult);

// ========================================
// ЗАПУСК ПРИЛОЖЕНИЯ
// ========================================

createSnow();
