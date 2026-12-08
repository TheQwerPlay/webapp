const tg = window.Telegram.WebApp;
tg.expand();

const books = [
    {id: 1, title: "Война и мир", author: "Толстой Л. Н.", year: 1869, genre: "Роман"},
    {id: 2, title: "Преступление и наказание", author: "Достоевский Ф. М.", year: 1866, genre: "Роман"},
    {id: 3, title: "Мастер и Маргарита", author: "Булгаков М. А.", year: 1967, genre: "Роман"},
    {id: 4, title: "Евгений Онегин", author: "Пушкин А. С.", year: 1833, genre: "Поэзия"},
    {id: 5, title: "Отцы и дети", author: "Тургенев И. С.", year: 1862, genre: "Роман"}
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
