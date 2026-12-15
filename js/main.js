// ---- Login Functionality ---- //
const loginForm = document.querySelector("#login-form");

if (loginForm) {
  const username = "N!cW0lf";
  const password = "P4$$W@r6";

  const uname = document.querySelector("#uname");
  const pwd = document.querySelector("#pwd");

  const errorModal = document.querySelector("#error-modal");
  const modalButton = document.querySelector("#modal-button");

  function validateLogin(event) {
    event.preventDefault();
    if (uname.value != username || pwd.value != password) {
      errorModal.hidden = false;
    } else {
      window.location.href = "../index.html";
    }
  }

  loginForm.addEventListener("submit", validateLogin);

  modalButton.addEventListener("click", () => {
    errorModal.hidden = true;
  });
}

// ---- Sidebar Functionality ----- //

const navSidebar = document.querySelector(".nav-sidebar");
const sidebarToggle = document.querySelector(".btn-toggle-nav");
const navLinks = document.querySelector(".nav-sidebar ul")

function toggleNav() {
  if (!navSidebar || !navLinks) return;
  const isOpen = navSidebar.classList.contains("open");
  navSidebar.classList.toggle("open");
  navSidebar.style.width = isOpen ? "50px" : "272px";
  navLinks.style.visibility = isOpen ? "hidden" : "visible";
  sidebarToggle.style.transform = isOpen ? "rotate(0deg)" : "rotate(90deg)";
}