const quizData = [
    {
        question: "1. Which of the following best describes the core concept of hoisting in JavaScript?",
        options: [
            "a) The process of moving all var declarations to the global scope.",
            "b) JavaScript moving all variable and function declarations to the top of their current scope during compilation.",
            "c) A technique to prioritize loading of JavaScript files in a web page.",
            "d) The ability to call a function only after its full definition appears in the code."
        ],
        correct: 1, // Index of the correct option (0-indexed: a=0, b=1, c=2, d=3)
    },
    {
        question: "2. You have a div element with the ID myContainer containing multiple child button elements. To efficiently handle clicks on any of these buttons without adding a listener to each one, which technique would you use?",
        options: [
            "a) Use setTimeout for each button to delay the click handling.",
            "b) Attach individual click event listeners to every button element.",
            "c) Use event delegation by attaching a single click event listener to myContainer and checking the event.target.",
            "d) Place all button click logic inside a setInterval function."
        ],
        correct: 2,
    },
    {
        question: "3. What will be the output of the following JavaScript code? function outer() { let count = 0; return function inner() { count++; return count; }; } const myCounter = outer(); console.log(myCounter()); console.log(myCounter());",
        options: [
            "a) 1, 1",
            "b) 0, 1",
            "c) 1, 2",
            "d) ReferenceError"
        ],
        correct: 2,
    },
    {
        question: "4. Which of the following statements about const in JavaScript is TRUE?",
        options: [
            "a) const variables can be re-assigned multiple times within their block scope.",
            "b) const declares variables that are function-scoped.",
            "c) const variables must be initialized at the time of declaration.",
            "d) const allows redeclaration within the same scope."
        ],
        correct: 2,
    },
    {
        question: "5. You need to fetch data from an API and then process it only after the data has successfully arrived. Which ES6+ feature is specifically designed to make this asynchronous workflow more readable and maintainable compared to nested callbacks?",
        options: [
            "a) setInterval",
            "b) setTimeout",
            "c) async/await",
            "d) localStorage"
        ],
        correct: 2,
    }
];

// -----------------------------------------------------------
// 1. DOM Element Selections
// -----------------------------------------------------------
// Select the main quiz container where results will be displayed
const quizContainer = document.getElementById('quiz');

// Select the question heading
const questionElm = document.getElementById("question");

// Select all radio input elements by their class
const answerInputs = document.querySelectorAll(".answer");

// Select the label elements for each option by their unique IDs
const option_a_label = document.getElementById("option_a");
const option_b_label = document.getElementById("option_b");
const option_c_label = document.getElementById("option_c");
const option_d_label = document.getElementById("option_d");

// Store all option label elements in an array for easy iteration
const optionLabels = [option_a_label, option_b_label, option_c_label, option_d_label];

// Select the submit button
const submitBtn = document.getElementById("submit");


// -----------------------------------------------------------
// 2. Quiz State Variables
// -----------------------------------------------------------
let currentQuizIndex = 0; // Tracks which question is currently displayed
let score = 0; // Tracks the user's score


// -----------------------------------------------------------
// 3. Functions for Quiz Logic
// -----------------------------------------------------------

/**
 * Loads the current quiz question and its options into the HTML.
 */
const loadQuiz = () => {
    // Ensure no answer is checked before loading a new question
    deselectAnswers();

    // Get the data for the current question
    const currentQuizData = quizData[currentQuizIndex];

    // Update the question text
    questionElm.innerText = currentQuizData.question;

    // Update the text for each option label
    currentQuizData.options.forEach((optionText, index) => {
        // Use the optionLabels array to target the correct label element
        if (optionLabels[index]) { // Defensive check: ensure the label element exists
            optionLabels[index].innerText = optionText;
        }
    });
};

/**
 * Deselects all radio buttons for the current question.
 */
const deselectAnswers = () => {
    answerInputs.forEach(input => {
        input.checked = false; // Uncheck the radio button
    });
};

/**
 * Gets the index of the currently selected radio button.
 * @returns {number | undefined} The 0-indexed position of the checked answer, or undefined if none selected.
 */
const getSelectedAnswerIndex = () => {
    let selectedAnswerIndex = undefined;
    answerInputs.forEach((input, index) => {
        if (input.checked) {
            selectedAnswerIndex = index;
        }
    });
    return selectedAnswerIndex;
};


// -----------------------------------------------------------
// 4. Event Listeners
// -----------------------------------------------------------

// Attach a click event listener to the submit button
submitBtn.addEventListener('click', () => {
    const selectedOptionIndex = getSelectedAnswerIndex(); // Get the user's selected answer

    // Check if an answer was actually selected
    if (selectedOptionIndex !== undefined) {
        // Check if the selected answer is correct
        if (selectedOptionIndex === quizData[currentQuizIndex].correct) {
            score++; // Increment score if correct
        }

        currentQuizIndex++; // Move to the next question

        // Check if there are more questions or if the quiz has ended
        if (currentQuizIndex < quizData.length) {
            loadQuiz(); // Load the next question
        } else {
            // Quiz ended: Display final results
            quizContainer.innerHTML = `
                <div class="result">
                    <h2>You completed the quiz!</h2>
                    <p>Your score: ${score} out of ${quizData.length} Correct Answers.</p>
                    <button class="reload-button" onclick="location.reload()">Play Again Quiz</button>
                </div>
            `;
            // Optional: You might want to hide the submit button or other quiz elements here
            // submitBtn.style.display = 'none';
        }
    } else {
        // Alert if no answer is selected
        alert("Please select an answer before submitting!");
    }
});


// -----------------------------------------------------------
// 5. Initializations
// -----------------------------------------------------------

// Load the first quiz question when the script runs
loadQuiz();