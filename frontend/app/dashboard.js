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
    const uId = localStorage.getItem("userID");

    const todoObj = {
      title,
      desc,
      priority,
      dueDate: date,
      uId: uId,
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
    document
      .querySelectorAll(".todo-element")
      .forEach((input) => (input.value = ""));
  } catch (error) {
    alert(error);
    return;
  }
};

  const getTodo = (async () => {
    try {
      const uId = localStorage.getItem("userID");
      console.log(uId);
      const getTodo = await fetch(`${baseURL}todo/${uId}`);
      const data = await getTodo.json();
      console.log(data);

      // console.log(data.data[0])
      const allTodos = data.data;
      const todoCard = document.getElementsByClassName('todo-card')
      for (var i = 0; i < allTodos.length; i++) {
        const card = `
        <div class="todo-content">
                  <h3>${allTodos[i].title}</h3>
                  <p>>${allTodos[i].desc}</p>

                  <div class="meta">
                      <span class="priority high">${allTodos[i].priority}></span>
                      <span>${allTodos[i].dueDate}></span>
                  </div>
              </div>

              <div class="actions">
                  <button class="edit">Edit</button>
                  <button class="delete">Delete</button>
              </div>`;
              todoCard.innerHTML += card
      }
    } catch (error) {
      alert(error);
      return;
    }
  })();
