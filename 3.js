const SECRET_PASSCODE = 'انا البشمهندسه عائشه';

const secretCodeInput = document.getElementById('secretCodeInput');
const unlockBtn = document.getElementById('unlockBtn');
const lockMessage = document.getElementById('lockMessage');

function normalizeArabic(text) {
  return text
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه');
}

function checkPasswordAndOpen() {
  const entered = normalizeArabic(secretCodeInput.value);
  const expected = normalizeArabic(SECRET_PASSCODE);

  if (entered === expected) {
    sessionStorage.setItem('page4_unlocked', 'true');
    lockMessage.textContent = '✓ الكلمة السرية صحيحة! جاري فتح الصفحة الرابعة...';
    setTimeout(() => {
      window.location.href = '4.html';
    }, 600);
  } else {
    lockMessage.textContent = 'الكلمة السرية غير صحيحة، حاولي تاني.';
  }
}

if (unlockBtn && secretCodeInput) {
  unlockBtn.addEventListener('click', checkPasswordAndOpen);
  secretCodeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      checkPasswordAndOpen();
    }
  });
}