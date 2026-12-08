const tg = window.Telegram.WebApp;
tg.expand();

// Статические данные (в реальном проекте — запрос к API бэкенда)
const books = [
  {id:1, title:"Война и мир", author:"Толстой Л.", year:1869, genre:"Роман"},
  {id:2, title:"Преступление и наказание", author:"Достоевский Ф.", year:1866, genre:"Роман"},
  {id:3, title:"Мастер и Маргарита", author:"Булгаков М.", year:1967, genre:"Роман"}
];

const container = document.getElementById("books");
books.forEach(b => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="title">${b.title}</div>
    <div class="meta">${b.author}, ${b.year} — ${b.genre}</div>
  `;
  card.onclick = () => tg.sendData(String(b.id));
  container.appendChild(card);
});