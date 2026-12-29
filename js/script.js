const gallery = document.querySelector("#gallery");
const filters = document.querySelectorAll(".filters button");
const editor = document.querySelector("#editor");
const form = document.querySelector("#projectForm");
const error = document.querySelector("#error");
const statusText = document.querySelector("#status");
const details = document.querySelector("#details");
const theme = document.querySelector("#theme");
const filter = document.querySelector("#filter");
const confirmBox = document.querySelector("#confirm");
const submit = form.querySelector("button");

theme.addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark");
    theme.textContent = dark ? "☀" : "☾";
    theme.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
});

// Таблица хранит список практик, а галерея показывает выбранные проекты.
filter.addEventListener("change", () => {
    document.querySelectorAll("tbody tr").forEach(row => {
        row.hidden = filter.value !== "Все" && row.cells[2].textContent !== filter.value;
    });
});

function showCategory(button) {
    filters.forEach(item => {
        item.classList.toggle("active", item === button);
        item.setAttribute("aria-pressed", item === button);
    });
    let count = 0;
    for (const card of gallery.children) {
        card.hidden = button.textContent !== "Все" && card.dataset.category !== button.textContent;
        if (!card.hidden) count++;
    }
    document.querySelector("#empty").hidden = count > 0;
}

filters.forEach(button => {
    button.addEventListener("click", () => {
        statusText.textContent = "";
        showCategory(button);
    });
});

function connectCard(card) {
    const title = card.querySelector("h3").textContent;
    card.querySelector(".remove").addEventListener("click", () => {
        card.remove();
        statusText.textContent = "Удалена работа «" + title + "».";
        showCategory(document.querySelector(".filters .active"));
    });
    card.querySelector(".cover").addEventListener("click", () => {
        const image = card.querySelector("img");
        const large = document.querySelector("#large");
        large.src = image.src;
        large.alt = image.alt;
        document.querySelector("#detailTitle").textContent = title;
        document.querySelector("#text").textContent = card.querySelector("p").textContent;
        details.showModal();
    });
}

document.querySelectorAll(".project").forEach(connectCard);
document.querySelector("#open").addEventListener("click", () => editor.showModal());
document.querySelectorAll(".close").forEach(button => {
    button.addEventListener("click", () => button.closest("dialog").close());
});

form.addEventListener("input", () => {
    submit.disabled = !confirmBox.checked;
    error.textContent = "";
});

form.addEventListener("submit", event => {
    event.preventDefault();
    const title = document.querySelector("#title").value.trim();
    const email = document.querySelector("#email");
    const year = document.querySelector("#year");
    const category = document.querySelector("#category").value;
    const description = document.querySelector("#description").value.trim();
    const kind = form.querySelector("input[name=kind]:checked").value;

    if (!title || !description || !confirmBox.checked) {
        error.textContent = "Укажите название, описание и подтвердите авторство.";
        return;
    }
    if (!email.checkValidity() || !/^\S+@[^@\s]+\.[^@\s.]+$/.test(email.value)) {
        error.textContent = "Проверьте адрес электронной почты.";
        email.focus();
        return;
    }
    if (!year.checkValidity()) {
        error.textContent = "Год должен быть целым числом от 2020 до 2026.";
        year.focus();
        return;
    }

    const card = document.createElement("article");
    card.classList.add("project");
    card.dataset.category = category;
    const cover = document.createElement("button");
    cover.classList.add("cover");
    cover.setAttribute("aria-label", "Открыть проект «" + title + "»");
    const image = document.createElement("img");
    image.src = document.querySelector(".machine").src;
    image.alt = "Иллюстрация компьютера для проекта «" + title + "»";
    image.loading = "lazy";
    cover.append(image);

    const info = document.createElement("div");
    info.classList.add("info");
    const label = document.createElement("span");
    label.textContent = category + " · " + kind + " · " + year.value;
    const heading = document.createElement("h3");
    heading.textContent = title;
    const text = document.createElement("p");
    text.textContent = description;
    const removeBtn = document.createElement("button");
    removeBtn.classList.add("remove");
    removeBtn.textContent = "Удалить";

    info.append(label, heading, text, removeBtn);
    card.append(cover, info);
    gallery.prepend(card);
    connectCard(card);
    showCategory(filters[0]);
    statusText.textContent = "Добавлена работа «" + title + "».";
    form.reset();
    submit.disabled = true;
    editor.close();
});
