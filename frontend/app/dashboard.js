const baseURL = "http://localhost:5000/";

const authCheck = (async () => {
  const userId = localStorage.getItem("userID");
  const dashboardHeading = document.getElementById("dashboardHeading");
  //   console.log(userId)
  if (!userId) {
    return window.location.replace("./login.html");
  }
  const getCurentUser = await fetch(`${baseURL}single-user/${userId}`).then(
    (res) => res.json(),
  );
  console.log(getCurentUser);
  if (!getCurentUser.success) {
    localStorage.removeItem("userID");
    window.location.replace("./login.html");
    return;
  }
  localStorage.setItem("userInfo", JSON.stringify(getCurentUser.data));
  dashboardHeading.innerHTML = getCurentUser.data.fullName;
})();

const logoutHandler = () => {
  localStorage.clear();
  window.location.replace("./login.html");
};

const createTodo = async () => {
  try {
    const title = document.getElementById("title").value;
    const desc = document.getElementById("desc").value;
    const priority = document.getElementById("priority").value;
    const date = document.getElementById("date").value;

    const todoObj = {
      title,
      desc,
      priority,
      dueDate: date,
    };
    const res = await fetch(`${baseURL}todo`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todoObj),
    }).then((res) => res.json());
    if (!res.success) {
      return alert(res.message);
    }
    alert(res.message);
  } catch (error) {
    alert(error);
    return;
  }
};
