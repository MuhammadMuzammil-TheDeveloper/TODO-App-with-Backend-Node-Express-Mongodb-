const authCheck = (() => {
  const userId = localStorage.getItem('userID')
  if(userId){
    return window.location.replace("../pages/dashboard.html")
  }
})()

// console.log(window.location.href);
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signUp");
console.log(signupBtn)
console.log(loginBtn)
const baseURL = "http://localhost:5000/";


if(loginBtn){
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
    localStorage.setItem("userID", data.userDetails._id)
    console.log(data.userDetails._id);
    console.log(data.userDetails);
  } catch (error) {
    alert("Something went wrong. Please try again.");
    console.error(error);
  }
});
}

if(signupBtn){
  signupBtn.addEventListener("click", async () => {
     try {
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();
  
      if (!name || !email || !password) {
        return alert("Please fill all fields.");
      }
  
      const userDetails = {
        fullName: name,
        email,
        password,
      };
  
      const response = await fetch(`${baseURL}singUp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userDetails),
      });
      const data = await response.json();
      if (!response.ok) {
        alert(data.message);
        return;
      }
      location.href = "../pages/login.html";
    } catch (error) {
      alert("Something went wrong. Please try again.");
      console.error(error);
    }
  });
}







