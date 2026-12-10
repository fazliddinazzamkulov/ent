/*
  ҰБТ сынақ: баптаулар
  ---------------------
  1) https://console.firebase.google.com сайтында жоба ашыңыз.
  2) Authentication → Sign-in method: Google және Email/Password қосыңыз.
     Authentication → Settings → Authorized domains: fazliddinazzamkulov.github.io қосыңыз.
  3) Firestore Database ашыңыз, Rules бөліміне firestore.rules файлын көшіріп, Publish басыңыз.
  4) Project settings → Your apps → Web app (</>) ашып, firebaseConfig мәндерін төменге қойыңыз.

  firebase бос болса, сайт бұрынғыдай аккаунтсыз жұмыс істейді.
*/
window.ENT_CONFIG = {
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: ''
  },

  // Бас әкімшінің поштасы. Бұл пошта firestore.rules файлында да тұр.
  adminEmails: ['ak.fazliddin@gmail.com'],

  // Тарифтер (теңге)
  prices: { single: 500, monthly: 11900, monthlyTests: 30 },

  // Төлем үшін WhatsApp нөмірі (+ белгісіз)
  payPhone: '77759018100'
};
