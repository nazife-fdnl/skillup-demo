function navigate(screen) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  document.getElementById('screen-' + screen).classList.add('active');
  const navEl = document.getElementById('nav-' + screen);
  if (navEl) navEl.classList.add('active');
}

function showQuiz() {
  document.getElementById('quiz-box').style.display = 'block';
}

function selectOption(el, isCorrect) {
  const options = el.parentElement.querySelectorAll('.quiz-option');
  options.forEach(o => o.style.pointerEvents = 'none');
  el.classList.add(isCorrect ? 'correct' : 'wrong');
  if (!isCorrect) {
    options.forEach(o => {
      if (o !== el) o.classList.add('correct');
    });
  }
}
