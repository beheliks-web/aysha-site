const quotes = [
  '"الطموح الكبير بيحتاج نفس طويل وثقة في كل خطوة"',
  '"كل مجهود بتعمليه النهارده بيسندك في خطوتك الجاية"',
  '"العقل الواعي والقلب القوي بيقدروا يواجهوا التحديات بهدوء"',
  '"الخطوات الصغيرة والهادية بتفرق كتير مع الوقت"',
  '"الاجتهاد المستمر بيقربك من أهدافك حتى لو الطريق محتاج وقت"'
];

const quoteEl = document.getElementById('rotatingQuote');
const nextQuoteBtn = document.getElementById('nextQuoteBtn');
let quoteIndex = 0;

if (quoteEl && nextQuoteBtn) {
  nextQuoteBtn.addEventListener('click', () => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    quoteEl.textContent = quotes[quoteIndex];
  });
}