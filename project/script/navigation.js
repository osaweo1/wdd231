const navMenu=document.querySelector(".nav-menu")
const open=document.querySelector(".openMenu")
const close=document.querySelector(".closeMenu")



open.addEventListener("click", () => {
    navMenu.classList.add("active");
    document.body.classList.add("menu-open");
});

close.addEventListener("click", () => {
    navMenu.classList.remove("active");
    document.body.classList.remove("menu-open");
});