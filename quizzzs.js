
const quizQuestions = [
    { question: "Which is the world's largest island ?", answer: "greenland" },
    { question: "What is the primitive data in java?", answer: "boolean" },
    { question: "What does HTML stand for?", answer: "hypertext markup language" },
    { question: "What does css stands for?", answer: "cascading style sheets" },
    { question: "What is 5 + 5?", answer: "10" }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        userAnswer = (userAnswer || "").toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct Answer! Good Job.");
        } else {
            alert("Wrong Answer! Correct answer: " +
                quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed!\nYour Score: " +
        score + " / " + quizQuestions.length);

    console.log("Final Score: " + score + " / " + quizQuestions.length);
}

runQuiz();
