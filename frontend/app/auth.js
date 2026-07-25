const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signUp");
const baseURL = "http://localhost:5000/";

loginBtn.addEventListener("click", async () => {
  try {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      return alert("Please fill all fields.");
    }

    const userDetails = {
      email,
      password,
    };

    const response = await fetch(`${baseURL}login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userDetails),
    });
    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }
    location.href = "../pages/dashboard.html";
    console.log(data.success);
  } catch (error) {
    alert("Something went wrong. Please try again.");
    console.error(error);
  }
});

signupBtn.addEventListener("click", async () => {
  try {
    const name = docuemnt.getElementById("name");
    const email = docuemnt.getElementById("email");
    const password = docuemnt.getElementById("password");

    if (!email | !password | !name) {
      return alert("Please fill all fields.");
    }

    const userDetails = {
      fullName: name,
      email,
      password,
    };

    const response = await fetch(`${baseURL}/singUp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userDetails),
    });
    const data = await response.json();
    if (!response.ok) {
      alert(data.message);
      return;
    }
    location.href = "../pages/dashboard.html";
  } catch (error) {
    alert("Something went wrong. Please try again.");
    console.error(error);
  }
});


function()