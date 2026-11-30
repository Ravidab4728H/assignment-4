const quizQuestions = [
    { question: "What is the capital of India?", answer: "Delhi" },
    { question: "How many days are in a week?", answer: "7" },
    { question: "Which planet is known as the Red Planet?", answer: "Mars" },
    { question: "What is 5 + 5?", answer: "10" },
    { question: "Which language is used to style web pages?", answer: "CSS" }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer === null) {
            userAnswer = "";
        }

        userAnswer = userAnswer.toLowerCase().trim();

        let correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

        if (userAnswer === correctAnswer) {
            score++;
            alert("Correct Answer!");
        } else {
            alert("Wrong Answer! Correct answer is: " 
                  + quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed! Your Score: " 
          + score + "/" + quizQuestions.length);
}

runQuiz();

