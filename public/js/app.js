const form = document.getElementById("userForm");

const userList = document.getElementById("userList");


// GET USERS
async function getUsers() {

  try {

    const response = await axios.get("/users");

    const users = response.data;

    userList.innerHTML = "";

    users.forEach((user) => {

      const li = document.createElement("li");

      li.innerHTML = `
        ${user.name} - ${user.email} - ${user.phone}

        <button onclick="deleteUser(${user.id})">
          Delete
        </button>
      `;

      userList.appendChild(li);

    });

  } catch (error) {

    console.log(error);

  }

}


// CREATE USER
form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const formData = new FormData(form);

  const userData = {

    name: formData.get("name"),

    email: formData.get("email"),

    phone: formData.get("phone")

  };

  try {

    await axios.post("/users", userData);

    form.reset();

    getUsers();

  } catch (error) {

    console.log(error);

  }

});


// DELETE USER
async function deleteUser(id) {

  try {

    await axios.delete(`/users/${id}`);

    getUsers();

  } catch (error) {

    console.log(error);

  }

}


getUsers();