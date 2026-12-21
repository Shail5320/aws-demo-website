// This file runs in your browser. It does not call an AWS service or a real ML model.
const navButtons = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view-panel');
const breadcrumb = document.getElementById('breadcrumb-current');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function showView(viewName) {
  views.forEach((view) => view.classList.toggle('active', view.id === `view-${viewName}`));
  navButtons.forEach((button) => button.classList.toggle('active', button.dataset.view === viewName));
  const activeButton = document.querySelector(`.nav-item[data-view="${viewName}"]`);
  breadcrumb.textContent = activeButton ? activeButton.textContent.trim().replace(/\s+\d+$/, '') : 'Overview';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navButtons.forEach((button) => {
  button.addEventListener('click', () => showView(button.dataset.view));
});
document.querySelectorAll('[data-go]').forEach((button) => {
  button.addEventListener('click', () => showView(button.dataset.go));
});

// The "deploy" and "register" actions are deliberately simulated for learning.
['deploy-button', 'deploy-button-secondary'].forEach((id) => {
  document.getElementById(id)?.addEventListener('click', () => {
    showToast('Demo only: no model was deployed and no AWS resources were created.');
  });
});
document.getElementById('register-button')?.addEventListener('click', () => {
  showToast('Demo only: model registration is not connected to a registry.');
});
document.getElementById('experiment-button')?.addEventListener('click', () => {
  showToast('Demo only: no training experiment was started.');
});
document.querySelector('.notice-close')?.addEventListener('click', () => {
  document.querySelector('.notice-banner').style.display = 'none';
});

// A tiny keyword-based classifier. This is NOT machine learning.
const positiveWords = ['love', 'great', 'good', 'fast', 'excellent', 'happy', 'amazing', 'beautiful', 'helpful', 'easy', 'wonderful'];
const negativeWords = ['hate', 'bad', 'slow', 'terrible', 'awful', 'sad', 'broken', 'poor', 'bug', 'annoying', 'worst'];

document.getElementById('predict-button').addEventListener('click', () => {
  const text = document.getElementById('sample-input').value.trim().toLowerCase();
  const result = document.getElementById('prediction-result');
  if (!text) {
    result.innerHTML = '<span class="result-negative">!</span><span><strong>Please enter some text</strong><small>The demo needs a sentence to analyse.</small></span><span class="result-placeholder">—</span>';
    return;
  }
  const words = text.match(/[a-z]+/g) || [];
  const positive = words.filter((word) => positiveWords.includes(word)).length;
  const negative = words.filter((word) => negativeWords.includes(word)).length;
  let label = 'NEUTRAL';
  let confidence = 0.61;
  let resultClass = '';
  if (positive > negative) {
    label = 'POSITIVE';
    confidence = Math.min(0.98, 0.72 + positive * 0.06);
    resultClass = 'result-positive';
  } else if (negative > positive) {
    label = 'NEGATIVE';
    confidence = Math.min(0.98, 0.72 + negative * 0.06);
    resultClass = 'result-negative';
  }
  result.innerHTML = `<span class="${resultClass || 'result-idle'}">◉</span><span><strong>${label} sentiment</strong><small>Keyword demo · not a trained model</small></span><span class="result-placeholder">${Math.round(confidence * 100)}%</span>`;
});
