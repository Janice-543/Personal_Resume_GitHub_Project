const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 尚未放入實際成果檔案時，避免點擊預留連結後出現找不到檔案的頁面。
document.querySelectorAll(".file-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    const path = link.getAttribute("href");
    fetch(path, { method: "HEAD" }).then((response) => {
      if (!response.ok) {
        event.preventDefault();
        alert("這是成果資料的預留連結。請先將自己的檔案放入 assets/projects，並確認檔名與連結一致。");
      }
    }).catch(() => {
      event.preventDefault();
      alert("這是成果資料的預留連結。請先將自己的檔案放入 assets/projects，並確認檔名與連結一致。");
    });
  });
});
