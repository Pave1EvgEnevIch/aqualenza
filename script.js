const faq = document.querySelectorAll(".faq-card");
const faqbtn = document.querySelectorAll(".btn-faq");

faqbtn.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    faq[index].classList.toggle("active");
  });
});

const form = document.querySelector(".inputcontact-con");
const inputphone = document.querySelector('[name="phone"]');
const errorphone = document.querySelector(".error-phone");
const errorname = document.querySelector(".error-name");
const inputname = document.querySelector('[name="username"]');
const formp = document.querySelector(".form-success");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorname.textContent = "";
  errorphone.textContent = "";
  formp.textContent = "";
  if (inputname.value.trim().length < 2) {
    errorname.textContent = "Введите минимум 2 символа";
    return;
  }
  if (inputphone.value.replace(/\D/g, "").length !== 11) {
    errorphone.textContent = "Номер должен содержать 11 цифр";
    return;
  }

  formp.textContent =
    "Форма заполнена корректно. Это демонстрационная версия сайта";
  form.reset();
});
const burger = document.querySelector(".burger")
const navlink = document.querySelector(".link-container")
burger.addEventListener("click", ()=> {
  burger.classList.toggle("active")
  navlink.classList.toggle("active")
})
const linkh =document.querySelectorAll(".link-header")
linkh.forEach((alink) =>{
alink.addEventListener("click", ()=>
{
  navlink.classList.remove("active")
   burger.classList.remove("active")
})
}
)