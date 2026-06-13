// script.js - AI Study Planner logic
// This script handles form validation, plan generation, and UI updates.
// All functions are written in plain JavaScript without any external libraries.

/**
 * Calculate the number of study sessions per day based on difficulty.
 * Easy   → 1 session per day
 * Medium → 2 sessions per day
 * Hard   → 3 sessions per day
 */
function sessionsPerDay(difficulty) {
  switch (difficulty) {
    case 'Easy':
      return 1;
    case 'Medium':
      return 2;
    case 'Hard':
      return 3;
    default:
      return 1;
  }
}

/**
 * Generate an array of plan entries.
 * Each entry contains a day number and a description.
 */
function generatePlan(subject, totalDays, difficulty) {
  const sessions = sessionsPerDay(difficulty);
  const plan = [];
  let day = 1;
  let remainingDays = totalDays;

  while (remainingDays > 0) {
    const topicsForDay = Math.min(sessions, remainingDays);
    const description = `${topicsForDay} جلسة${topicsForDay > 1 ? ' (جلسات)' : ''} من ${subject}`;
    plan.push({ day, description });
    day++;
    remainingDays--;
  }
  return plan;
}

/**
 * Render the generated plan as a series of cards.
 */
function renderPlan(plan) {
  const outputSection = document.getElementById('planOutput');
  outputSection.innerHTML = '';

  plan.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';

    const title = document.createElement('div');
    title.className = 'card-title';
    title.textContent = `اليوم ${item.day}`;

    const content = document.createElement('div');
    content.className = 'card-content';
    content.textContent = item.description;

    card.appendChild(title);
    card.appendChild(content);
    outputSection.appendChild(card);
  });
}

/**
 * Show an error message below the form.
 */
function showError(message) {
  const errorEl = document.getElementById('errorMsg');
  errorEl.textContent = message;
}

/**
 * Clear any previous error message.
 */
function clearError() {
  const errorEl = document.getElementById('errorMsg');
  errorEl.textContent = '';
}

/**
 * Form submit handler – validates inputs, generates plan, and renders it.
 */
function onFormSubmit(event) {
  event.preventDefault();
  clearError();

  const subject = document.getElementById('subject').value.trim();
  const daysInput = document.getElementById('days').value;
  const difficulty = document.getElementById('difficulty').value;

  // Validation
  if (!subject) {
    showError('⚠️ يرجى إدخال اسم المادة.');
    return;
  }
  const days = Number(daysInput);
  if (!days || days < 1) {
    showError('⚠️ عدد أيام الدراسة يجب أن يكون عدداً صحيحاً أكبر من الصفر.');
    return;
  }

  const plan = generatePlan(subject, days, difficulty);
  renderPlan(plan);
}

/**
 * Form reset handler – clears output and errors.
 */
function onFormReset() {
  document.getElementById('planOutput').innerHTML = '';
  clearError();
}

// Attach event listeners after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('planForm');
  form.addEventListener('submit', onFormSubmit);
  form.addEventListener('reset', onFormReset);
});
