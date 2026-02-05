const chapters = document.querySelectorAll('.chapter');

function revealChapters() {
  const triggerBottom = window.innerHeight * 0.8;

  chapters.forEach(ch => {
    const top = ch.getBoundingClientRect().top;
    if(top < triggerBottom) {
      ch.classList.add('show');
    } else {
      ch.classList.remove('show');
    }
  });
}

window.addEventListener('scroll', revealChapters);
window.addEventListener('load', revealChapters);
