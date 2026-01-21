const inputColorRef = document.querySelectorAll("input");
// console.log(inputColorRef);

inputColorRef.forEach((item) => {
  // console.log(item.checked, item.value);
  
  if (item.checked) {
    document.body.style.backgroundColor = item.value;
  }

  item.addEventListener("change", (event) => {
    const color = event.currentTarget.value;
    document.body.style.backgroundColor = color;
  });
});







const inputRef = document.querySelector("#name-input");
const outputRef = document.querySelector("#name-output");

inputRef.addEventListener("input", (event)=>{
    const value = event.currentTarget.value;
    console.log(value);
    outputRef.textContent = value;
    if(value.length === 0 ){цвіфццвіфц
        outputRef.textContent = "Незнайомецьв"
    }


})



const inputReffe = document.querySelector('#validation-input');

inputReffe.addEventListener('blur', () => {
  const requiredLength = Number(inputReffe.dataset.length);
  const inputLength = inputReffe.value.length;

  if (inputLength === requiredLength) {
    inputReffe.classList.add('valid');
    inputReffe.classList.remove('invalid');
  } else {
    inputReffe.classList.add('invalid');
    inputReffe.classList.remove('valid');
  }
});






const fontSizeControl = document.querySelector('#font-size-control');
const textSpan = document.querySelector('#text');

// Додаємо слухача події 'input', яка спрацьовує щоразу при зміні положення повзунка
fontSizeControl.addEventListener('input', (event) => {
  // Отримуємо поточне значення повзунка
  const currentSize = event.currentTarget.value;
  
  // Оновлюємо інлайн-стиль font-size елемента span
  // Обов'язково додаємо одиниці виміру 'px'
  textSpan.style.fontSize = `${currentSize}px`;
});