const questionsArchive = [
  {
    id: 1,
    title:
      "وقتی همه درباره یک فیلم می‌گن عالیه، تو هم بدون دیدن فکر می‌کنی خوبه. این اسمش چیه؟",
    options: ["اثر هاله‌ای", "سوگیری تأییدی", "اثر جمع (Bandwagon effect)"],
    answer: "اثر جمع (Bandwagon effect)",
  },
  {
    id: 2,
    title: "اگر فقط خبرهایی را ببینی که با نظر خودت یکی است، این چه خطایی است؟",
    options: ["خطای دسترس‌پذیری", "سوگیری تأییدی", "خطای بقا"],
    answer: "سوگیری تأییدی",
  },
  {
    id: 3,
    title:
      "وقتی یک اتفاق ترسناک را خیلی بزرگ‌تر از واقعیت تصور می‌کنی، اسمش چیست؟",
    options: ["اثر لنگر", "سوگیری در دسترس بودن (Availability)", "اثر چارچوب"],
    answer: "سوگیری در دسترس بودن (Availability)",
  },
  {
    id: 4,
    title: "کدام حیوان می‌تواند بدون سر هم تا مدتی زنده بماند؟",
    options: ["مار", "سوسک", "مرغ"],
    answer: "مرغ",
  },
  {
    id: 5,
    title: "کدام کشور بیشترین تعداد جزیره را دارد؟",
    options: ["اندونزی", "سوئد", "فیلیپین"],
    answer: "سوئد",
  },
  {
    id: 6,
    title: "چرا وقتی خمیازه می‌کشی، بقیه هم ممکنه خمیازه بکشن؟",
    options: [
      "کمبود اکسیژن مشترک",
      "اثر همدلی مغز و نورون‌های آینه‌ای",
      "عادت یادگرفته‌شده از کودکی",
    ],
    answer: "اثر همدلی مغز و نورون‌های آینه‌ای",
  },
  {
    id: 7,
    title: "کدام عضو بدن می‌تواند بدون خون‌رسانی مستقیم هم زنده بماند؟",
    options: ["قرنیه چشم", "قلب", "کبد"],
    answer: "قرنیه چشم",
  },
  {
    id: 8,
    title: "چرا صدای خودت در ضبط، متفاوت به نظر می‌رسد؟",
    options: [
      "مغز صدا را تغییر می‌دهد",
      "ارتعاش استخوانی در شنیدن طبیعی حذف می‌شود",
      "میکروفون صدا را فشرده می‌کند",
    ],
    answer: "ارتعاش استخوانی در شنیدن طبیعی حذف می‌شود",
  },
  {
    id: 9,
    title: "کدام قسمت بدن سریع‌تر از همه زخم را ترمیم می‌کند؟",
    options: ["پوست دست", "زبان", "استخوان"],
    answer: "زبان",
  },
  {
    id: 10,
    title: " چرا بعضی وقت‌ها وقتی می‌ترسی، موهایت سیخ می‌شود؟",
    options: [
      " برای تولید گرما",
      " واکنش بقای اجداد (fight or flight)",
      "افزایش اکسیژن پوست",
    ],
    answer: " واکنش بقای اجداد (fight or flight)",
  },
  {
    id: 11,
    title: "چرا وقتی می‌خندی، خندیدن سخت متوقف می‌شود؟",
    options: [
      "عضلات صورت قفل می‌شوند",
      "مغز هورمون‌های شادی را تقویت می‌کند",
      " کنترل آگاهانه مغز کاهش می‌یابد",
    ],
    answer: "مغز هورمون‌های شادی را تقویت می‌کند",
  },
  {
    id: 12,
    title: " چرا وقتی می‌چرخی و ناگهان می‌ایستی، سرگیجه می‌گیری؟",
    options: [
      "فشار خون کم می‌شود",
      " مایع گوش داخلی هنوز حرکت دارد",
      "مغز دیر واکنش می‌دهد",
    ],
    answer: " مایع گوش داخلی هنوز حرکت دارد",
  },
];

const questionTitle = document.querySelector(".question-title");
const optionsTitle = document.querySelectorAll(".option-title");
const updateQuestionNum = document.querySelector(".update-num");
const updateTotalNum = document.querySelector(".total-num");
const nextQuestionBtn = document.querySelector(".next-btn");
const inputElem = document.querySelectorAll(`input[name="answer"]`);
const resultBtn = document.querySelector(".result-btn");
const modalScreen = document.querySelector(".modal-overlay");
const modalTotalNum = document.querySelector(".total-question__num");
const answeredQuestions = document.querySelector(".answered-num");
const quizResult = document.querySelector(".quiz-result");
const modalXBtn = document.querySelector(".modal-x-btn");
const cancelBtn = document.querySelector(".cancel-btn");
const retryBtn = document.querySelector(".retry-btn");

let questionNum = 0;
let score = 0;

function loadQuestions() {
  questionTitle.innerHTML = questionsArchive[questionNum].title;

  questionsArchive[questionNum].options.forEach(function (option, i) {
    optionsTitle[i].innerHTML = option;
    inputElem[i].value = option;
  });
  updateQuestionNum.innerHTML = questionNum + 1;
  updateTotalNum.innerHTML = questionsArchive.length;
}
function checkResult() {
  const checkedInput = document.querySelector(`input[name=answer]:checked`);
  if (!checkedInput) {
    alert("لطفا گزینه ای را انتخاب کنید");
    return;
  }

  if (checkedInput.value === questionsArchive[questionNum].answer) {
    score++;
  }
}
function showNextQuestion() {
  checkResult();
  console.log(score);

  inputElem.forEach(function (input) {
    input.checked = false;
  });
  if (questionNum === questionsArchive.length - 2) {
    nextQuestionBtn.classList.add("hidden");
    resultBtn.classList.remove("hidden");
  }
  questionNum++;
  loadQuestions();
}
function showQuizResult() {
  checkResult();
  modalScreen.classList.remove("hidden");
  modalTotalNum.innerHTML = questionsArchive.length;
  answeredQuestions.innerHTML = score;
  quizResult.classList.remove("good", "ok", "bad");
  switch (true) {
    case score >= 8:
      quizResult.classList.add("good");
      quizResult.innerHTML = "خوب";
      break;

    case score < 8 && score > 4:
      quizResult.classList.add("ok");
      quizResult.innerHTML = "بد نیست";
      break;

    case score <= 4:
      quizResult.classList.add("bad");
      quizResult.innerHTML = "بد!";
      break;

    default:
      quizResult.classList.add("good");
  }
}
function closeModal() {
  modalScreen.classList.add("hidden");
}
function retryQuiz() {
  modalScreen.classList.add("hidden");
  questionNum = 0;
  score = 0;

  inputElem.forEach(function (input) {
    input.checked = false;
  });

  nextQuestionBtn.classList.remove("hidden");
  loadQuestions();
}

nextQuestionBtn.addEventListener("click", showNextQuestion);
resultBtn.addEventListener("click", showQuizResult);
modalXBtn.addEventListener("click", closeModal);
cancelBtn.addEventListener("click", closeModal);
retryBtn.addEventListener("click", retryQuiz);
