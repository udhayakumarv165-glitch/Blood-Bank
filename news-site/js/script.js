// Change this if your PHP backend is hosted elsewhere, e.g. "https://yourdomain.com/api"
const API_URL = "api";

let allArticles = [];
let activeCategory = "";

const newsGrid = document.getElementById("newsGrid");
const featured = document.getElementById("featured");
const searchInput = document.getElementById("searchInput");
const categoryPills = document.getElementById("categoryPills");
const resultCount = document.getElementById("resultCount");
const articleModal = new bootstrap.Modal(document.getElementById("articleModal"));

document.getElementById("todayDate").textContent = new Date().toLocaleDateString(undefined, {
  weekday: "long", year: "numeric", month: "long", day: "numeric"
});

function placeholderImg(id, w = 600, h = 300) {
  return `https://picsum.photos/seed/news${id}/${w}/${h}`;
}

async function loadNews() {
  try {
    const res = await fetch(`${API_URL}/get_news.php`);
    allArticles = await res.json();
    populateCategoryPills();
    renderAll();
  } catch (err) {
    newsGrid.innerHTML = `<div class="col-12 text-center empty"><i class="fa-solid fa-triangle-exclamation fa-2x mb-3"></i><p>Could not load news. Is the PHP backend running?</p></div>`;
    console.error(err);
  }
}

function populateCategoryPills() {
  const cats = [...new Set(allArticles.map(a => a.category))];
  categoryPills.innerHTML = `<span class="pill active" data-cat="">All</span>` +
    cats.map(c => `<span class="pill" data-cat="${c}">${c}</span>`).join("");

  categoryPills.querySelectorAll(".pill").forEach(pill => {
    pill.addEventListener("click", () => {
      activeCategory = pill.dataset.cat;
      categoryPills.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      renderAll();
    });
  });
}

function getFiltered() {
  const q = searchInput.value.toLowerCase();
  return allArticles.filter(a =>
    (a.title.toLowerCase().includes(q) || a.content.toLowerCase().includes(q)) &&
    (activeCategory === "" || a.category === activeCategory)
  );
}

function renderAll() {
  const filtered = getFiltered();
  resultCount.textContent = `${filtered.length} article${filtered.length !== 1 ? "s" : ""}`;
  renderFeatured(filtered);
  renderNews(filtered);
}

function renderFeatured(articles) {
  if (!articles.length) { featured.innerHTML = ""; return; }
  const a = articles[0];
  featured.innerHTML = `
    <div class="featured-card" data-id="${a.id}">
      <img src="${a.image_url || placeholderImg(a.id, 1200, 500)}" alt="${a.title}">
      <div class="featured-body">
        <span class="badge-category" style="position:static; display:inline-block;">${a.category}</span>
        <h2>${a.title}</h2>
        <p class="excerpt">${a.content.slice(0, 150)}${a.content.length > 150 ? "..." : ""}</p>
        <p class="meta-line" style="border:none; color:#ddd;"><i class="fa-regular fa-user"></i> ${a.author} &nbsp; <i class="fa-regular fa-calendar"></i> ${formatDate(a.created_at)}</p>
      </div>
    </div>
  `;
  featured.querySelector(".featured-card").addEventListener("click", () => openArticle(a.id));
}

function renderNews(articles) {
  const rest = articles.slice(1);
  if (!rest.length) {
    newsGrid.innerHTML = articles.length ? "" : `<div class="col-12 text-center empty py-5"><i class="fa-regular fa-newspaper fa-2x mb-3"></i><p>No news articles found.</p></div>`;
    return;
  }
  newsGrid.innerHTML = rest.map(a => `
    <div class="col-md-6 col-lg-4">
      <div class="news-card" data-id="${a.id}">
        <div class="img-wrap">
          <span class="badge-category">${a.category}</span>
          <img src="${a.image_url || placeholderImg(a.id)}" alt="${a.title}" loading="lazy">
        </div>
        <div class="news-card-body">
          <h3>${a.title}</h3>
          <p class="excerpt">${a.content.slice(0, 90)}${a.content.length > 90 ? "..." : ""}</p>
          <p class="meta-line"><i class="fa-regular fa-user"></i> ${a.author} &nbsp; <i class="fa-regular fa-calendar"></i> ${formatDate(a.created_at)}</p>
        </div>
      </div>
    </div>
  `).join("");

  document.querySelectorAll(".news-card").forEach(card => {
    card.addEventListener("click", () => openArticle(card.dataset.id));
  });
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function openArticle(id) {
  const article = allArticles.find(a => String(a.id) === String(id));
  if (!article) return;
  document.getElementById("modalImage").src = article.image_url || placeholderImg(article.id, 800, 400);
  document.getElementById("modalCategory").textContent = article.category;
  document.getElementById("modalTitle").textContent = article.title;
  document.getElementById("modalMeta").innerHTML = `<i class="fa-regular fa-user"></i> ${article.author} &nbsp; <i class="fa-regular fa-calendar"></i> ${formatDate(article.created_at)}`;
  document.getElementById("modalContent").textContent = article.content;
  articleModal.show();
}

searchInput.addEventListener("input", renderAll);

loadNews();
