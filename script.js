import { initializeApp }
  from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  deleteDoc
}
from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {

  apiKey: "AIzaSyA0s3cCUkrbq_21Fmqmh5_s1BxKiDYeoiI",
  authDomain: "wtems-quiz.firebaseapp.com",
  projectId: "wtems-quiz",
  messagingSenderId: "113197208349",
  appId: "1:113197208349:web:de56fa707a39940c6c07f4",
  measurementId: "G-F08CMEHKCB"

};

const app =
  initializeApp(firebaseConfig);

const db =
  getFirestore(app);

window.db = db;

let currentQuiz = null;
let currentQuestionIndex = 0;
let playerScore = 0;

window.generateQuestions = function () {

    const count =
        parseInt(
            document.getElementById(
                "questionCount"
            ).value
        );

    const container =
        document.getElementById(
            "questionContainer"
        );

    container.innerHTML = "";

    for (let i = 1; i <= count; i++) {

        container.innerHTML += `

            <div class="question-box">

                <h3>
                    Question ${i}
                </h3>

                <input
                    class="question"
                    placeholder="Question text">

                <input
                    class="answerA"
                    placeholder="Answer A">

                <input
                    class="answerB"
                    placeholder="Answer B">

                <input
                    class="answerC"
                    placeholder="Answer C">

                <input
                    class="answerD"
                    placeholder="Answer D">

                <select class="correctAnswer">

                    <option value="A">
                        A
                    </option>

                    <option value="B">
                        B
                    </option>

                    <option value="C">
                        C
                    </option>

                    <option value="D">
                        D
                    </option>

                </select>

            </div>

        `;
    }

};

function generateSessionCode() {

    const chars =
      "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    let code = "";

    for(let i = 0; i < 6; i++){

        code += chars[
          Math.floor(
            Math.random() *
            chars.length
          )
        ];

    }

    return code;

}

window.saveQuiz = async function() {

await setDoc(
  doc(db,"sessions",sessionCode),
  {

    quizName: quizName,

    active: true,

    createdAt:
      new Date().toISOString(),

    questions: questions

  }
);

  
    const quizName =
      document.getElementById(
        "quizName"
      ).value;

    const sessionCode =
      generateSessionCode();

    const questionBoxes =
      document.querySelectorAll(
        ".question-box"
      );

    let questions = [];

    questionBoxes.forEach(box => {

        questions.push({

            question:
              box.querySelector(".question").value,

            answerA:
              box.querySelector(".answerA").value,

            answerB:
              box.querySelector(".answerB").value,

            answerC:
              box.querySelector(".answerC").value,

            answerD:
              box.querySelector(".answerD").value,

            correct:
              box.querySelector(".correctAnswer").value

        });

    });

    await setDoc(
      doc(db,"sessions",sessionCode),
      {

        quizName: quizName,

        createdAt:
          new Date().toISOString(),

        questions: questions

      }
    );

    alert(
      "Quiz Saved.\n\nSession Code: "
      + sessionCode
    );

}

window.deleteQuiz =
async function(sessionCode) {

  const confirmed =
    confirm(
      `Delete quiz ${sessionCode}?`
    );

  if (!confirmed)
    return;

  await deleteDoc(
    doc(
      db,
      "sessions",
      sessionCode
    )
  );

  loadSessions();

}

window.loadSessions =
async function() {

  const sessionList =
    document.getElementById(
      "sessionList"
    );

  if (!sessionList) {
    return;
  }

  const snapshot =
    await getDocs(
      collection(
        db,
        "sessions"
      )
    );

  let html = "";

  snapshot.forEach(docSnap => {

    const session =
      docSnap.data();

    if (!session.active) {
      return;
    }

   html += `

  <div class="session-card">

    <h3>
      ${session.quizName}
    </h3>

    <p>
      Code: ${docSnap.id}
    </p>

    <button
      onclick="joinByCode('${docSnap.id}')">

      Join Quiz

    </button>

    ${
      adminMode
      ? `
        <button
          class="delete-btn"
          onclick="deleteQuiz('${docSnap.id}')">

          Delete Quiz

        </button>
      `
      : ""
    }

  </div>

`;

  });

  sessionList.innerHTML =
    html;

};

window.joinByCode =
function(sessionCode) {

  const playerName =
    document.getElementById(
      "playerName"
    ).value;

  if (!playerName) {

    alert(
      "Please enter your name."
    );

    return;

  }

  localStorage.setItem(
    "playerName",
    playerName
  );

  localStorage.setItem(
    "sessionCode",
    sessionCode
  );

  window.location =
    "session.html";

};

window.joinSession = async function() {

  const playerName =
    document.getElementById(
      "playerName"
    ).value;

  const sessionCode =
    document.getElementById(
      "sessionCode"
    ).value
      .toUpperCase();

  if (!playerName || !sessionCode) {

    alert(
      "Please enter your name and session code."
    );

    return;

  }

  const sessionRef =
    doc(
      db,
      "sessions",
      sessionCode
    );

  const sessionSnap =
    await getDoc(sessionRef);
  
  if (!sessionSnap.exists()) {

    alert(
      "Session not found."
    );

    return;

  }

  localStorage.setItem(
    "playerName",
    playerName
  );

  localStorage.setItem(
    "sessionCode",
    sessionCode
  );

  window.location =
    "session.html";

};

window.viewLeaderboard = async function() {

  const sessionCode =
    document.getElementById(
      "sessionCode"
    ).value
      .toUpperCase();

  if (!sessionCode) {

    alert(
      "Please enter a session code."
    );

    return;

  }

  const sessionRef =
    doc(
      db,
      "sessions",
      sessionCode
    );

  const sessionSnap =
    await getDoc(
      sessionRef
    );

  if (!sessionSnap.exists()) {

    alert(
      "Session not found."
    );

    return;

  }

  localStorage.setItem(
    "sessionCode",
    sessionCode
  );

  window.location =
    "leaderboard.html";

};

window.loadQuiz = async function () {

  const sessionCode =
    localStorage.getItem(
      "sessionCode"
    );

  const sessionRef =
    doc(
      db,
      "sessions",
      sessionCode
    );

  const sessionSnap =
    await getDoc(
      sessionRef
    );

  if (!sessionSnap.exists()) {

    alert(
      "Session not found."
    );

    window.location =
      "index.html";

    return;
  }

  currentQuiz =
    sessionSnap.data();

  document.getElementById(
    "quizTitle"
  ).innerText =
    currentQuiz.quizName;

  loadQuestion();

};

function loadQuestion() {

  const question =
    currentQuiz.questions[
      currentQuestionIndex
    ];

  document.getElementById(
    "questionNumber"
  ).innerText =
    `Question ${
      currentQuestionIndex + 1
    } of ${
      currentQuiz.questions.length
    }`;

  document.getElementById(
    "questionText"
  ).innerText =
    question.question;

  document.getElementById(
    "answerA"
  ).innerText =
    question.answerA;

  document.getElementById(
    "answerB"
  ).innerText =
    question.answerB;

  document.getElementById(
    "answerC"
  ).innerText =
    question.answerC;

  document.getElementById(
    "answerD"
  ).innerText =
    question.answerD;

}

window.submitAnswer = async function () {

  const selected =
    document.querySelector(
      'input[name="answer"]:checked'
    );

  if (!selected) {

    alert(
      "Please select an answer."
    );

    return;

  }

  const question =
    currentQuiz.questions[
      currentQuestionIndex
    ];

  const correct =
    selected.value ===
    question.correct;

  if (correct) {

    playerScore++;

  }

  currentQuestionIndex++;

  if (
    currentQuestionIndex >=
    currentQuiz.questions.length
  ) {

    await savePlayerScore();

    return;

  }

  document
    .querySelectorAll(
      'input[name="answer"]'
    )
    .forEach(
      radio =>
        radio.checked = false
    );

  loadQuestion();

};

async function savePlayerScore() {

  const sessionCode =
    localStorage.getItem(
      "sessionCode"
    );

  const playerName =
    localStorage.getItem(
      "playerName"
    );

  await setDoc(
    doc(
      db,
      "sessions",
      sessionCode,
      "players",
      playerName
    ),
    {
      name: playerName,
      score: playerScore,
      completed: true,
      completedAt:
        new Date().toISOString()
    }
  );

  alert(
    "Quiz Complete!\n\nScore: " +
    playerScore +
    " / " +
    currentQuiz.questions.length
  );

  localStorage.removeItem(
    "playerName"
  );

  window.location =
    "index.html";

}

window.loadLeaderboard =
async function() {

  const sessionCode =
    localStorage.getItem(
      "sessionCode"
    );

  const sessionSnap =
    await getDoc(
      doc(
        db,
        "sessions",
        sessionCode
      )
    );

  const sessionData =
    sessionSnap.data();

  document.getElementById(
    "quizTitle"
  ).innerText =
    sessionData.quizName;

  const playersSnapshot =
    await getDocs(
      collection(
        db,
        "sessions",
        sessionCode,
        "players"
      )
    );

  let players = [];

  playersSnapshot.forEach(doc => {

    players.push(
      doc.data()
    );

  });

  players.sort(
    (a,b) =>
      b.score - a.score
  );

  let html = "";

  players.forEach(
    (player,index) => {

let rowClass = "";

if(index === 0)
  rowClass = "first-place";

else if(index === 1)
  rowClass = "second-place";

else if(index === 2)
  rowClass = "third-place";

html += `

  <div class="leaderboard-row ${rowClass}">

    <span class="player-name">
      ${player.name}
    </span>

    <span class="player-score">
      ${player.score}
    </span>

  </div>

`;


    }
  );

  document.getElementById(
    "leaderboardContainer"
  ).innerHTML =
    html;

};

if (
  document.getElementById("leaderboardContainer")
) {
  loadLeaderboard();
}

if (
  document.getElementById("questionText")
) {
  loadQuiz();
}

if (
  document.getElementById(
    "sessionList"
  )
) {

  loadSessions();

}

let adminMode = false;

window.toggleAdminMode = function() {

  adminMode = !adminMode;

  loadSessions();

}

