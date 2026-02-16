const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");

// выбираем иконку копирования
const copyIconEl = document.querySelector(".fa-copy");
// выбираем алерт-контейнер
const alertContainerEl = document.querySelector(".alert__container");
btnEl.addEventListener("click", () => {
  createPassword();
});
copyIconEl.addEventListener("click", () => {
  // функция копирования пароля в буфер обмена
  copyPassword();
    //  обеспечиваем. чтобы без пароля алерт не появлялся
    if (inputEl.value) {
      //  удаляем активный класс алерту и скрываем его
      alertContainerEl.classList.remove("active");
      setTimeout(() => {
        alertContainerEl.classList.add("active");
      }, 2000);
    }
});

function createPassword() {
  const chars =
    "0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const passwordLength = 14;
  let password = "";
  for (let index = 0; index < passwordLength; index++) {
    const randomNum = Math.floor(Math.random() * chars.length);
    password += chars.substring(randomNum, randomNum + 1);
  }
  inputEl.value = password;
  // обновим контейнер оповещения
  alertContainerEl.innerText = password + " - скопировано!";
}
// функция копирования пароля
function copyPassword() {
  // выбираем элемент ввода, вызывая его метод селект
  inputEl.select();
    //  метод для мобильных устройств
  inputEl.setSelectionRange(0, 9999);
    //   копирование сгенерированного пароля в буфер обмена
    navigator.clipboard.writeText(inputEl.value);
}
