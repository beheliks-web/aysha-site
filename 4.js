const GOOGLE_SCRIPT_URL = 'ضع_هنا_رابط_Google_Apps_Script_Web_App';
const STORAGE_KEY = 'msg_to_eng_seif_once_v1';

const seifInput = document.getElementById('messageToEngSeif');
const sendOnceBtn = document.getElementById('sendOnceBtn');
const seifStatus = document.getElementById('seifMsgStatus');
const previewBox = document.getElementById('seifMsgPreviewBox');
const seifPreview = document.getElementById('seifMsgPreview');
const seifTime = document.getElementById('seifMsgTime');

function lockMessageUI(text, sentAt) {
  seifInput.value = text;
  seifInput.disabled = true;
  seifInput.style.opacity = '0.7';
  seifInput.style.cursor = 'not-allowed';

  sendOnceBtn.disabled = true;
  sendOnceBtn.textContent = 'تم الإرسال والحفظ ✓';
  sendOnceBtn.style.opacity = '0.6';
  sendOnceBtn.style.cursor = 'not-allowed';

  seifPreview.textContent = text;
  seifTime.textContent = sentAt;
  previewBox.style.display = 'block';
  seifStatus.textContent = '✓ تم تثبيت الرسالة بنجاح ولا يمكن تعديلها أو إرسال رسالة أخرى.';
}

function checkIfAlreadySent() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;
  try {
    const data = JSON.parse(saved);
    if (data && data.locked && data.text) {
      lockMessageUI(data.text, data.sentAt || '');
    }
  } catch (e) {}
}

async function sendAndLockOnce() {
  const text = seifInput.value.trim();
  if (!text) {
    seifStatus.textContent = 'اكتبي الرسالة أولاً قبل الإرسال.';
    return;
  }

  const sentAt = new Date().toLocaleString('ar-EG');
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    locked: true,
    text: text,
    sentAt: sentAt
  }));
  lockMessageUI(text, sentAt);

  if (GOOGLE_SCRIPT_URL && !GOOGLE_SCRIPT_URL.includes('ضع_هنا_رابط')) {
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: 'رسالة إلى الباشمهندس سيف',
          message: text,
          sentAt: new Date().toISOString()
        })
      });
    } catch (err) {
      seifStatus.textContent = '✓ تم حفظ الرسالة وتثبيتها على الجهاز (تعذر الاتصال بالجدول حالياً).';
    }
  }
}

if (seifInput && sendOnceBtn) {
  checkIfAlreadySent();
  sendOnceBtn.addEventListener('click', sendAndLockOnce);
}