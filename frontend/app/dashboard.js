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
    if (!title || !desc || !priority || !date) {
      alert("fill all filed");
      return;
    }
    const res = await fetch(`${baseURL}todo`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todoObj),
    }).then((res) => res.json());
    if (!res.success) {
      return alert(res.message);
    }
    alert(res.message);
    getTodo();
    document
      .querySelectorAll(".todo-element")
      .forEach((input) => (input.value = ""));
  } catch (error) {
    alert(error);
    return;
  }
};

const getTodo = async () => {
  try {
    const uId = localStorage.getItem("userID");
    console.log(uId);
    const todoResponce = await fetch(`${baseURL}todo/${uId}`);
    const data = await todoResponce.json();
    console.log(data);

    // console.log(data.data[0])
    const response = data.data;
    const parentCard = document.querySelector(".parentCard");
    parentCard.innerHTML = "";
    for (var i = 0; i < response.length; i++) {
      const card = `
        <div class="todo-card">
        <div class="todo-content">
                  <h3>${response[i].title}</h3>
                  <p>${response[i].desc}</p>

                  <div class="meta">
                      <span class="priority high">${response[i].priority}</span>
                      <span>${response[i].dueDate}</span>
                  </div>
              </div>

              <div class="actions">
              <button class="edit" onclick="openModal(
    '${response[i]._id}',
    '${response[i].title}',
    '${response[i].desc}',
    '${response[i].priority}',
    '${response[i].dueDate}'
)">
    Edit
</button>
                  <button class="delete" onclick="deleteTodo('${response[i]._id}')">Delete</button>
              </div>
              </div>`;
      parentCard.innerHTML += card;
    }
  } catch (error) {
    alert(error);
    return;
  }
};
getTodo();

const deleteTodo = async (noteId) => {
  try {
    const response = await fetch(`${baseURL}todo/${noteId}`, {
      method: "DELETE",
    });

    const data = await response.json();

    if (!data.success) {
      return alert(data.message);
    }

    alert(data.message);

    getTodo();
  } catch (error) {
    console.error(error);
  }
};
let curentTodoId = "";
function openModal(_id, title, desc, priority, date) {
  editModal.classList.add("active");
  curentTodoId = _id;
  console.log(_id);
  document.getElementById("editTitle").value = title;
  document.getElementById("editDesc").value = desc;
  document.getElementById("editPriority").value = priority;
  document.getElementById("editDate").value = date;
}

const updateTodo = async () => {
  try {
    const updatedData = {
      title: document.getElementById("editTitle").value,
      desc: document.getElementById("editDesc").value,
      priority: document.getElementById("editPriority").value,
      dueDate: document.getElementById("editDate").value,
    };
    console.log(curentTodoId);
    console.log(updatedData);
    const res = await fetch(`${baseURL}todo/${curentTodoId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });
    const data = await res.json();
    if (!data.success) {
      alert(data.message);
      return;
    }
    alert(data.message);
    closeModal();
    getTodo();
  } catch (error) {
    console.log(error || "something went wrong")
  }
};

function closeModal() {
  editModal.classList.remove("active");
}
