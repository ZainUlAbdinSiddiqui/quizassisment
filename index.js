const jsQuiz = [
  {
    question: "1. What is the capital city of Pakistan?",
    options: [
      "(A) Karachi",
      "(B) Lahore",
      "(C) Islamabad",
    ],
    correctAnswer: "Islamabad",
  },
  {
    question: "2.Which is the largest ocean in the world?",
    options: [
      "(A) Pacific Ocean",
      "(B) Indian Ocean",
      "(C) Atlantic Ocean",
    ],
    correctAnswer: " Pacific Ocean",
  },
  {
    question: "3. How many parts (Juz) are there in the Holy Quran?",
    options: [
      "(A) 20",
      "(B) 25",
      "(C) 30",
    ],
    correctAnswer: "30",
  },
  {
    question: "4.What was the title of Hazrat Abu Bakr (RA)?",
    options: [
      "(A) Al-Farooq",
      "(B) As-Siddiq",
      "(C) Al-Amin",
    ],
    correctAnswer: "As-Siddiq",
  },
  {
    question: "5. Which is the longest Surah in the Holy Quran?",
    options: [
      "(A) Surah Yaseen",
      "(B) Surah An-Nisa",
      "(C) Surah Al-Baqarah",
    ],
    correctAnswer: "Surah Al-Baqarah",
  },
  {
    question: "6. How many daily prayers are obligatory (Fard) in Islam?",
    options: [
      "(A) 3",
      "(B) 5",
      "(C) 4",
    ],
    correctAnswer: "5",
  },
  {
    question: "7. In which city was Prophet Muhammad (ﷺ) born?",
    options: [
      "(A) Madinah",
      "(B) Makkah",
      "(C) Ta’if",
    ],
    correctAnswer: "Makkah",
  },
  {
    question: "8. What is the first pillar of Islam?",
    options: [
      "(A) Salah (Prayer)",
      "(B) Shahadah (Faith)",
      "(C) Zakat (Charity)",
    ],
    correctAnswer:
      " Shahadah (Faith)",
  },
  {
    question: "9.How many Rak‘ahs are obligatory (Fard) in Jumu‘ah prayer?",
    options: [
      "(A) 2",
      "(B) 6",
      "(C) 4",
    ],
    correctAnswer: "(A) 2",
  },
  {
    question: "10 . Which is the first month of the Islamic calendar?",
    options: [
      "(A) Ramadan",
      "(B) Muharram",
      "(D) Sha’ban",
    ],
    correctAnswer: "Muharram",
  },
];
let numberQuestion = 0;
let Run = 0;
nextQuestion();

function nextQuestion() {
  if (numberQuestion < jsQuiz.length) {
    let questionElement = document.getElementById("quisten");
    let optionElement = document.getElementById("Option");

    questionElement.innerHTML = jsQuiz[numberQuestion].question;
    optionElement.innerHTML = "";

    for (let i = 0; i < jsQuiz[numberQuestion].options.length; i++) {
      optionElement.innerHTML += `<li class="list" onclick="chakAnswer(event)"> ${jsQuiz[numberQuestion].options[i]}</li>`;
    }
  } else {
    alert("Your Score = " + Run);
  }
}

function chakAnswer(event) {
  let list = document.getElementsByClassName("list");
  event.target.style.backgroundColor = "rgb(19, 245, 19)";
  for (let i = 0; i < list.length; i++) {
    if (event.target !== list[i]) {
      list[i].style.backgroundColor = "white";
    }
  }
  if (event.target.innerText === jsQuiz[numberQuestion].correctAnswer) {
    Run += 10;
    console.log("Correct! Score:", Run);
  } else {
    console.log("Wrong!");
  }
  numberQuestion++;
}
