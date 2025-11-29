function verifyAuth() {
  const isLogged = localStorage.getItem("login");

  if (isLogged !== "true") {
      // Si no ha iniciado sesión, lo devuelve al login
      window.location = "index.html";
  }
}

function logout() {
  localStorage.removeItem("login");
  window.location = "index.html";
}
