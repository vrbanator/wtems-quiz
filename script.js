import { initializeApp }
  from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";

import {
  getFirestore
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
