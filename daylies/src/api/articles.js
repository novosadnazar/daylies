const ARTICLES_URL = `${import.meta.env.BASE_URL}habits.json`;

export const ARTICLES_PER_PAGE = 3;

const normalizeArticle = (raw) => ({
  id: String(raw.id ?? raw._id?.$oid ?? raw._id),
  image: raw.img ?? raw.image ?? "",
  title: raw.title ?? "",
  article: raw.article ?? "",
  category: raw.category ?? "",
  author: raw.author ?? "",
  ownerId: raw.ownerId?.$oid ?? raw.ownerId ?? null,
  rate: raw.rate ?? 0,
  date: raw.date ?? raw.createdAt ?? "",
});

let allArticlesPromise = null;

const loadAllArticles = () => {
  if (!allArticlesPromise) {
    allArticlesPromise = fetch(ARTICLES_URL)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Не вдалося завантажити статті");
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("json")) {
          throw new Error("Файл public/habits.json не знайдено");
        }

        const data = await response.json();

        return data.map(normalizeArticle).sort((a, b) => b.rate - a.rate);
      })
      .catch((error) => {
        allArticlesPromise = null;
        throw error;
      });
  }

  return allArticlesPromise;
};

export const ALL_CATEGORIES = "all";

export const getArticles = async ({
  page = 1,
  limit = ARTICLES_PER_PAGE,
  offset,
  category = ALL_CATEGORIES,
} = {}) => {
  const all = await loadAllArticles();

  const filtered =
    category === ALL_CATEGORIES
      ? all
      : all.filter((article) => article.category === category);

  const start = offset ?? (page - 1) * limit;
  const end = start + limit;

  return {
    items: filtered.slice(start, end),
    hasMore: end < filtered.length,
  };
};

export const getArticleById = async (id) => {
  const articles = await loadAllArticles();

  return articles.find((article) => String(article.id) === String(id)) ?? null;
};
