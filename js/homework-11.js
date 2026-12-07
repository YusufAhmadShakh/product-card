import { Modal } from './Modal.js'
import { Form } from './Form.js'
 export const footerForm = new Form("subscribe-form");


footerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const emailInput = document.getElementById("email-input");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!emailInput.checkValidity() || !emailPattern.test(emailInput.value)) {
    alert("Введите корректный email");
    return;
  }

  console.log({ email: emailInput.value });
  footerForm.reset();
});


let user = null;

export const openBtn = document.getElementById("open-register"); //Обр. к кн. "Регистрация"

export const registerModal = new Modal("register-modal"); //подвешена к openBtn через стрел.ф-цию, запускает конструктор модал.окна

const registerForm = new Form("register-form") //обр. к тегу формы

openBtn.addEventListener("click", () => registerModal.open()); //цепляем к-ту openBtn к другой к-те через слуш-ль событий


registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = registerForm.getValues(); // вместо FormData и Object.fromEntries

  if (!registerForm.isValid()) {
    alert("Регистрация отклонена, введите корректные данные");
    return;
  }

  if (data.password !== data.passwordRepeat) {
    alert("Регистрация отклонена, пароли не совпадают");
    return;
  }

  delete data.passwordRepeat;

  user = {
    ...data, 
    createdOn: new Date()
  };
  console.log(user);

  registerForm.reset();
  registerModal.close();
});
