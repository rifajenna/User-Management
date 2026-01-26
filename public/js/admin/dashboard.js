document.querySelectorAll(".block").forEach((btn) => {
  btn.addEventListener("click", async (e) => {
    const userList = e.target.closest(".userList");
    const id = userList.dataset.id;
    const action = userList.dataset.action.trim();
    openModal(action, id);
  });
});

document.querySelectorAll(".delete").forEach((btn) => {
  btn.addEventListener("click", async (e) => {
    const userList = e.target.closest(".userList");
    const id = userList.dataset.id;
    openModal("remove", id);
  });
});

const modal = document.getElementById("confirmModal");
const title = document.getElementById("modalTitle");
const message = document.getElementById("modalMessage");
const confirmBtn = document.getElementById("confirmBtn");

let selectedUserId = null;
let selectedAction = null;

function openModal(action, userId) {
  selectedUserId = userId;
  selectedAction = action;

  modal.style.display = "flex";

  if (action === "block") {
    title.innerText = "Block User";
    message.innerText = "Are you sure you want to block this user?";
    confirmBtn.style.background = "#8f0f0f";
  }

  if (action === "unblock") {
    title.innerText = "Unblock User";
    message.innerText = "Do you want to unblock this user?";
    confirmBtn.style.background = "#27ae60";
  }

  if (action === "remove") {
    title.innerText = "Remove User";
    message.innerText =
      "This action is permanent. Do you really want to remove this user?";
    confirmBtn.style.background = "#000000";
  }

  confirmBtn.onclick = confirmAction;
}

function closeModal() {
  modal.style.display = "none";
}

async function confirmAction() {

  try {
    const res = await axios.patch(
      `/admin/user/${selectedAction}/${selectedUserId}`,
    );
    if (res.data.success) {
      closeModal();
      window.location.reload();
    }
  } catch (err) {
    console.error(err);
  }
}

// Close modal when clicking outside
window.onclick = function (e) {
  if (e.target === modal) {
    closeModal();
  }
};
