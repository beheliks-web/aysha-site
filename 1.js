const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicToggleBtn');

if (bgMusic && musicBtn) {
  const savedTime = sessionStorage.getItem('bg_music_time');
  const shouldPlay = sessionStorage.getItem('bg_music_playing') === 'true';

  if (savedTime) {
    bgMusic.currentTime = parseFloat(savedTime) || 0;
  }

  function updateBtnText() {
    musicBtn.textContent = bgMusic.paused ? 'تشغيل الموسيقى' : 'إيقاف الموسيقى';
  }

  if (shouldPlay) {
    bgMusic.play().then(updateBtnText).catch(() => updateBtnText());
  } else {
    updateBtnText();
  }

  musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play().then(() => {
        sessionStorage.setItem('bg_music_playing', 'true');
        updateBtnText();
      }).catch(() => {});
    } else {
      bgMusic.pause();
      sessionStorage.setItem('bg_music_playing', 'false');
      updateBtnText();
    }
  });

  window.addEventListener('beforeunload', () => {
    sessionStorage.setItem('bg_music_time', String(bgMusic.currentTime));
  });
}