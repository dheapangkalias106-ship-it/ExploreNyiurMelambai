// Ambil parameter p dari URL
function getParameter(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Memuat file .html ke dalam elemen #content
function loadPage(page) {
    fetch(page + ".html")
        .then(response => {
            if (!response.ok) throw new Error();
            return response.text();
        })
        .then(data => {
            document.getElementById("content").innerHTML = data;
        })
        .catch(() => {
            document.getElementById("content").innerHTML = "<h2>Halaman tidak ditemukan</h2>";
        });
}

// Memberikan class 'active' pada menu yang sedang dibuka
function setActiveMenu(page) {
    const links = document.querySelectorAll("nav a");
    links.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "index.html?p=" + page) {
            link.classList.add("active");
        }
    });
}

// Inisialisasi halaman saat pertama kali dibuka
window.onload = function() {
    let page = getParameter("p");
    if (!page) page = "home"; // Default ke home jika p tidak ada
    
    loadPage(page);
    setActiveMenu(page);
};