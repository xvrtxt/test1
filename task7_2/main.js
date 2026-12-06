const themeBtn = document.getElementById("themeBtn");
const mainContent = document.getElementById("mainContent");

let isDark = false;

themeBtn.addEventListener("click", () => {
    if (isDark === false) {
        mainContent.style.backgroundColor = "black";
        mainContent.style.color = "white";

        themeBtn.textContent = "Светлая тема";

        isDark = true;
    } else {
        mainContent.style.backgroundColor = "white";
        mainContent.style.color = "black";

        themeBtn.textContent = "Темная тема";

        isDark = false;
    }
});