// LOGIN
function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (email && password) {
    localStorage.setItem("user", email);
    window.location.href = "dashboard.html";
  } else {
    alert("Enter details");
  }
}

// LOAD MATCHES
function loadMatches() {
  const users = [
    { name: "Ananya", budget: 8000, location: "Hyderabad" },
    { name: "Rahul", budget: 6000, location: "Chennai" }
  ];

  let container = document.getElementById("matches");

  users.forEach(u => {
    container.innerHTML += `
      <div class="card">
        <h3>${u.name}</h3>
        <p>₹${u.budget}</p>
        <p>${u.location}</p>
      </div>
    `;
  });
}