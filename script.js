document.addEventListener('DOMContentLoaded', () => {
  // Scroll-reveal animation using IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // Download CV PDF (triggers clean print-to-PDF layout)
  const downloadPdfBtn = document.getElementById('downloadPdfBtn');
  if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Copy Email to Clipboard
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailText = document.getElementById('copyEmailText');
  if (copyEmailBtn && copyEmailText) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email');
      try {
        await navigator.clipboard.writeText(email);
        const originalText = copyEmailText.textContent;
        copyEmailText.textContent = 'Copied to clipboard!';
        setTimeout(() => {
          copyEmailText.textContent = originalText;
        }, 2000);
      } catch {
        copyEmailText.textContent = email;
      }
    });
  }
});
