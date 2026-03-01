// Local storage anahtarı
const STORAGE_KEY = 'feedback-form-state';

// Form elemanlarını seç
const form = document.querySelector('.feedback-form');

// Sayfa yüklendiğinde storage'dan veri yükle
const loadFormData = () => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      form.elements.email.value = parsedData.email || '';
      form.elements.message.value = parsedData.message || '';
    }
  } catch (error) {
    console.error('Error loading form data:', error);
  }
};

// Form verilerini storage'a kaydet
const saveFormData = () => {
  const formData = {
    email: form.elements.email.value.trim(),
    message: form.elements.message.value.trim(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
};

// Input olayını dinle (delegasyon ile)
form.addEventListener('input', saveFormData);

// Form submit olayını dinle
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  // Her iki alanın da dolu olduğunu kontrol et
  if (!email || !message) {
    alert('Lütfen tüm alanları doldurun!');
    return;
  }

  // Konsola yazdır
  console.log({
    email: email,
    message: message,
  });

  // Storage'ı ve formu temizle
  localStorage.removeItem(STORAGE_KEY);
  form.reset();
});

// Sayfa yüklendiğinde veriyi yükle
loadFormData();