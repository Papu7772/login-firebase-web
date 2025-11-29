// Tu configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDA-VlhDcb3pfQ1c8bRma0UJixUIN42sq4",
  authDomain: "login-web-8345c.firebaseapp.com",
  projectId: "login-web-8345c",
  storageBucket: "login-web-8345c.firebasestorage.app",
  messagingSenderId: "894704688540",
  appId: "1:894704688540:web:707cc3af11644ed9813c59"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Manejo del formulario de login
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      window.location.href = "home.html"; 
    })
    .catch(err => {
      document.getElementById("mensaje").innerText = "Error: " + err.message;
    });
});

