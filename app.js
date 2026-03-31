const topics = [
  {
    id: "multiplication",
    title: "Multiplication",
    description: "Practice quick multiplication facts with whole numbers.",
    tip: "Break hard facts apart. For 7 x 8, think 7 x 4 and double it.",
    generateQuestion() {
      const left = randomInt(2, 12);
      const right = randomInt(2, 12);
      return {
        prompt: `${left} x ${right}`,
        hint: "Enter a whole number.",
        answer: String(left * right),
        explanation: `${left} x ${right} = ${left * right}.`,
      };
    },
  },
  {
    id: "decimals",
    title: "Decimals",
    description: "Add and subtract simple decimals used in daily life.",
    tip: "Line up place values carefully so tenths stay under tenths and hundredths stay under hundredths.",
    generateQuestion() {
      if (Math.random() < 0.5) {
        const left = (randomInt(12, 95) / 10).toFixed(1);
        const right = (randomInt(11, 89) / 10).toFixed(1);
        const answer = (Number(left) + Number(right)).toFixed(1);
        return {
          prompt: `${left} + ${right}`,
          hint: "Write your answer with one decimal place.",
          answer,
          explanation: `${left} + ${right} = ${answer}.`,
        };
      }

      const leftValue = randomInt(25, 95) / 10;
      const rightValue = randomInt(11, Math.floor(leftValue * 10) - 1) / 10;
      const left = leftValue.toFixed(1);
      const right = rightValue.toFixed(1);
      const answer = (leftValue - rightValue).toFixed(1);
      return {
        prompt: `${left} - ${right}`,
        hint: "Write your answer with one decimal place.",
        answer,
        explanation: `${left} - ${right} = ${answer}.`,
      };
    },
  },
  {
    id: "reduce-fractions",
    title: "Reduce Fractions",
    description: "Reduce simple fractions and practice equivalent values.",
    tip: "Look for common factors in the top and bottom, then divide both by the same number.",
    generateQuestion() {
      let baseNumerator = randomInt(1, 8);
      let baseDenominator = randomInt(baseNumerator + 1, 10);

      while (greatestCommonDivisor(baseNumerator, baseDenominator) !== 1) {
        baseNumerator = randomInt(1, 8);
        baseDenominator = randomInt(baseNumerator + 1, 10);
      }

      const multiplier = randomInt(2, 4);
      const numerator = baseNumerator * multiplier;
      const denominator = baseDenominator * multiplier;
      return {
        prompt: `Simplify ${numerator}/${denominator}`,
        hint: "Type your answer like 3/4.",
        answer: `${baseNumerator}/${baseDenominator}`,
        explanation: `${numerator}/${denominator} simplifies to ${baseNumerator}/${baseDenominator}.`,
      };
    },
  },
  {
    id: "add-fractions",
    title: "Add Fractions",
    description: "Add simple fractions and simplify the final answer.",
    tip: "Find a common denominator, add the numerators, then reduce the result fully.",
    generateQuestion() {
      const left = buildFractionOperands();
      const right = buildFractionOperands();
      const numerator = left.numerator * right.denominator + right.numerator * left.denominator;
      const denominator = left.denominator * right.denominator;
      const simplified = simplifyFraction(numerator, denominator);
      return {
        prompt: `${left.numerator}/${left.denominator} + ${right.numerator}/${right.denominator}`,
        hint: "Type your answer like 5/6.",
        answer: formatFraction(simplified),
        explanation: `${left.numerator}/${left.denominator} + ${right.numerator}/${right.denominator} = ${formatFraction(simplified)}.`,
      };
    },
  },
  {
    id: "subtract-fractions",
    title: "Subtract Fractions",
    description: "Subtract simple fractions and simplify the final answer.",
    tip: "Use a common denominator, subtract the numerators, then reduce the answer.",
    generateQuestion() {
      let left = buildFractionOperands();
      let right = buildFractionOperands();
      let leftValue = left.numerator / left.denominator;
      let rightValue = right.numerator / right.denominator;

      while (leftValue <= rightValue) {
        left = buildFractionOperands();
        right = buildFractionOperands();
        leftValue = left.numerator / left.denominator;
        rightValue = right.numerator / right.denominator;
      }

      const numerator = left.numerator * right.denominator - right.numerator * left.denominator;
      const denominator = left.denominator * right.denominator;
      const simplified = simplifyFraction(numerator, denominator);
      return {
        prompt: `${left.numerator}/${left.denominator} - ${right.numerator}/${right.denominator}`,
        hint: "Type your answer like 1/4.",
        answer: formatFraction(simplified),
        explanation: `${left.numerator}/${left.denominator} - ${right.numerator}/${right.denominator} = ${formatFraction(simplified)}.`,
      };
    },
  },
];

const state = {
  activeTopicId: topics[0].id,
  correct: 0,
  streak: 0,
  question: null,
};

const topicList = document.getElementById("topic-list");
const topicTip = document.getElementById("topic-tip");
const currentTopic = document.getElementById("current-topic");
const correctCount = document.getElementById("correct-count");
const streakCount = document.getElementById("streak-count");
const questionText = document.getElementById("question-text");
const questionHint = document.getElementById("question-hint");
const feedback = document.getElementById("feedback");
const answerForm = document.getElementById("answer-form");
const answerInput = document.getElementById("answer-input");
const skipButton = document.getElementById("skip-button");

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function greatestCommonDivisor(a, b) {
  let left = Math.abs(a);
  let right = Math.abs(b);

  while (right !== 0) {
    const remainder = left % right;
    left = right;
    right = remainder;
  }

  return left;
}

function simplifyFraction(numerator, denominator) {
  const divisor = greatestCommonDivisor(numerator, denominator);
  return {
    numerator: numerator / divisor,
    denominator: denominator / divisor,
  };
}

function formatFraction(fraction) {
  return `${fraction.numerator}/${fraction.denominator}`;
}

function buildFractionOperands() {
  let numerator = randomInt(1, 8);
  let denominator = randomInt(numerator + 1, 10);

  while (greatestCommonDivisor(numerator, denominator) !== 1) {
    numerator = randomInt(1, 8);
    denominator = randomInt(numerator + 1, 10);
  }

  return { numerator, denominator };
}

function getActiveTopic() {
  return topics.find((topic) => topic.id === state.activeTopicId);
}

function renderTopics() {
  topicList.innerHTML = "";

  for (const topic of topics) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `topic-button${topic.id === state.activeTopicId ? " active" : ""}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", topic.id === state.activeTopicId ? "true" : "false");
    button.innerHTML = `
      <span class="topic-title">${topic.title}</span>
      <span class="topic-description">${topic.description}</span>
    `;
    button.addEventListener("click", () => {
      state.activeTopicId = topic.id;
      state.streak = 0;
      updateStats();
      setFeedback("");
      renderTopics();
      nextQuestion();
    });
    topicList.appendChild(button);
  }
}

function updateStats() {
  const topic = getActiveTopic();
  currentTopic.textContent = topic.title;
  correctCount.textContent = String(state.correct);
  streakCount.textContent = String(state.streak);
  topicTip.textContent = topic.tip;
}

function setFeedback(message, type = "") {
  feedback.textContent = message;
  feedback.className = "feedback";
  if (type) {
    feedback.classList.add(type);
  }
}

function normalizeAnswer(value) {
  return value.trim().replace(/\s+/g, "").toLowerCase();
}

function parseFraction(value) {
  const match = normalizeAnswer(value).match(/^(-?\d+)\/(-?\d+)$/);
  if (!match) {
    return null;
  }

  const numerator = Number(match[1]);
  const denominator = Number(match[2]);

  if (denominator === 0) {
    return null;
  }

  return { numerator, denominator };
}

function isEquivalentFraction(left, right) {
  return left.numerator * right.denominator === right.numerator * left.denominator;
}

function isFullyReducedFraction(fraction) {
  return greatestCommonDivisor(fraction.numerator, fraction.denominator) === 1;
}

function nextQuestion() {
  const topic = getActiveTopic();
  state.question = topic.generateQuestion();
  questionText.textContent = state.question.prompt;
  questionHint.textContent = state.question.hint;
  answerInput.value = "";
  answerInput.focus();
}

function checkAnswer(event) {
  event.preventDefault();
  const userAnswer = normalizeAnswer(answerInput.value);

  if (!userAnswer) {
    setFeedback("Enter an answer before checking it.", "error");
    return;
  }

  const expected = normalizeAnswer(state.question.answer);
  const userFraction = parseFraction(userAnswer);
  const expectedFraction = parseFraction(expected);

  if (userAnswer === expected) {
    state.correct += 1;
    state.streak += 1;
    updateStats();
    setFeedback(`Correct. ${state.question.explanation}`, "success");
    nextQuestion();
    return;
  }

  if (
    (
      state.activeTopicId === "reduce-fractions" ||
      state.activeTopicId === "add-fractions" ||
      state.activeTopicId === "subtract-fractions"
    ) &&
    userFraction &&
    expectedFraction &&
    isEquivalentFraction(userFraction, expectedFraction) &&
    !isFullyReducedFraction(userFraction)
  ) {
    state.streak = 0;
    updateStats();
    setFeedback(
      `Almost there. ${userAnswer} is equivalent, but reduce it further to ${state.question.answer}.`,
      "error"
    );
    return;
  }

  state.streak = 0;
  updateStats();
  setFeedback(`Not quite. ${state.question.explanation}`, "error");
}

answerForm.addEventListener("submit", checkAnswer);
skipButton.addEventListener("click", () => {
  setFeedback("Skipped. Here is a new question.");
  nextQuestion();
});

renderTopics();
updateStats();
nextQuestion();
