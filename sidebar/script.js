const toggleBtn = document.getElementById("sidebar-toggle");
const closeBtn = document.getElementById("close-btn");
const sidebar = document.getElementById("sidebar");

toggleBtn.addEventListener("click", function () {
    sidebar.classList.toggle("-translate-x-full");
});

closeBtn.addEventListener("click", function () {
    sidebar.classList.add("-translate-x-full");
});
