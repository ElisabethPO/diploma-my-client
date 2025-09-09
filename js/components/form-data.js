// document.getElementById('productForm').addEventListener('submit', async function (e) {
//   e.preventDefault(); // Останавливает отправку формы по умолчанию

//   const formData = new FormData();

//   // Добавление данных формы в FormData
//   formData.append('picture', document.getElementById('fileInput').files[0]); // Картинка
//   formData.append('name', document.getElementById('productName').value); // Имя товара
//   formData.append('price', document.getElementById('productPrice').value); // Цена товара

//   // Отправка данных на сервер
//   try {
//     const response = await fetch('http://localhost:5000/api/products/many', {
//       method: 'POST',
//       body: formData,
//     });

//     const data = await response.json();
//     console.log(data); // Ответ от сервера
//   } catch (error) {
//     console.error('Ошибка при загрузке данных:', error);
//   }
// });
