const menus = [
    {
        id: 1,
        name: "Ayam Geprek Sambal Ijo",
        category: "Makanan",
        description: "Ayam crispy dengan sambal ijo yang pedas dan nikmat.",
        price: 15000,
        image: "asset/ijo.jpeg",
        badge: "BEST SELLER"
    },
    {
        id: 2,
        name: "Ayam Geprek Sambal Matah",
        category: "Makanan",
        description: "Ayam crispy dengan sambal matah yang segar dan menggugah selera.",
        price: 15000,
        image: "asset/matah.jpeg",
        badge: "POPULAR"
    },
    {
        id: 3,
        name: "Ayam Geprek Ori",
        category: "Makanan",
        description: "Ayam crispy dengan cita rasa original tanpa sambal.",
        price: 13000,
        image: "asset/ori.jpeg",
        badge: ""
    },
    {
        id: 4,
        name: "Es Teh Manis",
        category: "Minuman",
        description: "Es teh segar dengan rasa manis dari gula asli.",
        price: 3000,
        image: "asset/es-teh.jpeg",
        badge: ""
    },
    {
        id: 5,
        name: "Es Jeruk",
        category: "Minuman",
        description: "Es jeruk segar yang dibuat menggunakan jeruk asli.",
        price: 5000,
        image: "asset/esjeruk.jpeg",
        badge: "FAVORITE"
    }
];

const menuList = document.getElementById("menuList");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");
const menuCount = document.getElementById("menuCount");
const emptyState = document.getElementById("emptyState");
const resetFilter = document.getElementById("resetFilter");

let selectedCategory = "Semua";
let searchKeyword = "";

function formatRupiah(price) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(price);
}

function displayMenus(menuData) {
    if (!menuList) return;

    menuList.innerHTML = "";

    if (menuCount) {
        menuCount.textContent = `${menuData.length} menu`;
    }

    if (emptyState) {
        emptyState.hidden = menuData.length !== 0;
    }

    menuData.forEach(function (menu) {
        const card = document.createElement("article");
        card.className = "menu-card";

        const imageWrapper = document.createElement("div");
        imageWrapper.className = "menu-image";

        const image = document.createElement("img");
        image.src = menu.image;
        image.alt = menu.name;
        image.loading = "lazy";

        image.onerror = function () {
            this.onerror = null;
            this.src = "https://placehold.co/600x400?text=Foto+Menu";
        };

        imageWrapper.appendChild(image);

        if (menu.badge) {
            const badge = document.createElement("span");
            badge.className = "menu-badge";
            badge.textContent = menu.badge;

            imageWrapper.appendChild(badge);
        }

        const info = document.createElement("div");
        info.className = "menu-info";

        const category = document.createElement("span");
        category.className = "menu-category";
        category.textContent = menu.category;

        const name = document.createElement("h3");
        name.className = "menu-name";
        name.textContent = menu.name;

        const description = document.createElement("p");
        description.className = "menu-description";
        description.textContent = menu.description;

        const price = document.createElement("span");
        price.className = "menu-price";
        price.textContent = formatRupiah(menu.price);

        info.append(
            category,
            name,
            description,
            price
        );

        card.append(
            imageWrapper,
            info
        );

        menuList.appendChild(card);
    });
}

function filterMenus() {
    const filteredMenus = menus.filter(function (menu) {

        const matchesCategory =
            selectedCategory === "Semua" ||
            menu.category === selectedCategory;

        const searchableText =
            `${menu.name} ${menu.description}`.toLowerCase();

        const matchesSearch =
            searchableText.includes(searchKeyword);

        return matchesCategory && matchesSearch;
    });

    displayMenus(filteredMenus);
}

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        categoryButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category || "Semua";

        filterMenus();
    });
});

if (searchInput) {

    searchInput.addEventListener("input", function () {

        searchKeyword = searchInput.value
            .toLowerCase()
            .trim();

        filterMenus();
    });
}

if (resetFilter) {

    resetFilter.addEventListener("click", function () {

        selectedCategory = "Semua";
        searchKeyword = "";

        if (searchInput) {
            searchInput.value = "";
        }

        categoryButtons.forEach(function (button) {

            button.classList.toggle(
                "active",
                button.dataset.category === "Semua"
            );

        });

        filterMenus();
    });
}

displayMenus(menus);