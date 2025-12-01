const form = document.getElementById("user-regisrtation-form");

const personalId = document.getElementById("personal-id");
const email = document.getElementById("useremail");
const password = document.getElementById("userpassword");

const personalMsg = personalId.nextElementSibling;
const emailMsg = email.nextElementSibling;
const passwordMsg = password.nextElementSibling;

function setValid(input, msgElement, message = "") {
  input.classList.add("valid");
  input.classList.remove("invalid");
  msgElement.textContent = message;
  msgElement.classList.remove("error");
  msgElement.classList.add("success");
}

function setInvalid(input, msgElement, message) {
  input.classList.add("invalid");
  input.classList.remove("valid");
  msgElement.textContent = message;
  msgElement.classList.remove("success");
  msgElement.classList.add("error");
}

personalId.addEventListener("input", () => {
  if (personalId.value.trim() === "") {
    setInvalid(personalId, personalMsg, "სავალდებულოა პირადი ნომრის შეყვანა");
  } else if (!/^\d+$/.test(personalId.value)) {
    setInvalid(personalId, personalMsg, "მხოლოდ რიცხვები შეიძლება");
  } else if (personalId.value.length !== 11) {
    setInvalid(personalId, personalMsg, "უნდა იყოს ზუსტად 11 სიმბოლო");
  } else {
    setValid(personalId, personalMsg, "");
  }
});

email.addEventListener("input", () => {
  const onlyLatin = /^[a-zA-Z0-9._-]+$/; // ლათინური + ნებადართული სიმბოლოები
  const endsWithGmail = email.value.endsWith("@gmail.com");

  if (email.value.trim() === "") {
    setInvalid(email, emailMsg, "სავალდებულოა იმეილის შეყვანა");
    return;
  }

  const userPart = email.value.split("@")[0];

  if (!onlyLatin.test(userPart)) {
    setInvalid(email, emailMsg, "გამოიყენეთ მხოლოდ ლათინური ასოები (a–z, A–Z)");
    return;
  }

  if (!endsWithGmail) {
    setInvalid(email, emailMsg, "იმეილი უნდა მთავრდებოდეს @gmail.com-ით");
    return;
  }

  setValid(email, emailMsg, "");
});

password.addEventListener("input", () => {
  if (password.value.trim() === "") {
    setInvalid(password, passwordMsg, "პაროლი აუცილებელია");
  } else if (password.value.length < 8) {
    setInvalid(password, passwordMsg, "პაროლი უნდა იყოს მინიმუმ 8 სიმბოლო");
  } else {
    setValid(password, passwordMsg);
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const allValid =
    personalId.classList.contains("valid") &&
    email.classList.contains("valid") &&
    password.classList.contains("valid");

  if (allValid) {
    document.getElementById("dialog-popup").showModal();
  }
});

document.getElementById("close-dialog-btn").addEventListener("click", () => {
  document.getElementById("dialog-popup").close();
});
