const API_URL = "api";

const form = document.getElementById("newsForm");
const formMessage = document.getElementById("formMessage");
const adminList = document.getElementById("adminList");

function placeholderImg(id, w = 100, h = 100) {
  return `https://picsum.photos/seed/news${id}/${w}/${h}`;
}

async function loadArticles() {
  try {
    const res = await fetch(`${API_URL}/get_news.php`);
    const articles = await res.json();
    renderAdminList(articles);
  } catch (err) {
    adminList.innerHTML = `<p class="empty text-center py-4">Could not load articles.</p>`;
    console.error(err);
  }
}

function renderAdminList(articles) {
  if (!articles.length) {
    adminList.innerHTML = `<p class="empty text-center py-4">No articles yet. Publish your first one!</p>`;
    return;
  }
  adminList.innerHTML = articles.map(a => `
    <div class="admin-item">
      <img src="${a.image_url || placeholderImg(a.id)}" alt="${a.title}">
      <div class="info">
        <h5>${a.title}</h5>
        <p><i class="fa-solid fa-tag"></i> ${a.category} &nbsp; <i class="fa-regular fa-user"></i> ${a.author}</p>
      </div>
      <button data-id="${a.id}"><i class="fa-solid fa-trash"></i> Delete</button>
    </div>
  `).join("");

  document.querySelectorAll(".admin-item button").forEach(btn => {
    btn.addEventListener("click", () => deleteArticle(btn.dataset.id));
  });
}

async function deleteArticle(id) {
  if (!confirm("Delete this article?")) return;
  try {
    const res = await fetch(`${API_URL}/delete_news.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    const data = await res.json();
    if (data.success) loadArticles();
  } catch (err) {
    alert("Failed to delete article.");
    console.error(err);
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    title: document.getElementById("title").value.trim(),
    category: document.getElementById("category").value.trim() || "General",
    author: document.getElementById("author").value.trim() || "Admin",
    imageUrl: document.getElementById("imageUrl").value.trim(),
    content: document.getElementById("content").value.trim()
  };

  try {
    const res = await fetch(`${API_URL}/add_news.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) {
      formMessage.innerHTML = `<span class="text-success"><i class="fa-solid fa-circle-check"></i> Article published!</span>`;
      form.reset();
      document.getElementById("category").value = "General";
      document.getElementById("author").value = "Admin";
      loadArticles();
    } else {
      formMessage.innerHTML = `<span class="text-danger">${data.error || "Something went wrong."}</span>`;
    }
  } catch (err) {
    formMessage.innerHTML = `<span class="text-danger">Failed to connect to server.</span>`;
    console.error(err);
  }
});

loadArticles();
