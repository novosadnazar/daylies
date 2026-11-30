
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

const USER_ARTICLES_KEY = "daylies_user_articles";

const readUserArticles = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_ARTICLES_KEY)) ?? [];
  } catch {
    return [];
  }
};

export const ARTICLE_CATEGORIES = [
  "Продуктивність",
  "Здоров’я",
  "Особистісний розвиток",
  "Відпочинок і сон",
  "Харчування",
  "Соціальні звички",
  "Екологічні звички",
  "Фінанси",
];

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

        return [...data, ...readUserArticles()]
          .map(normalizeArticle)
          .sort((a, b) => b.rate - a.rate);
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

const paginate = (list, { offset = 0, limit = ARTICLES_PER_PAGE } = {}) => {
  const end = offset + limit;

  return {
    items: list.slice(offset, end),
    hasMore: end < list.length,
  };
};


export const getSavedArticles = async ({
  savedIds = [],
  offset,
  limit,
} = {}) => {
  const all = await loadAllArticles();
  const byId = new Map(all.map((article) => [String(article.id), article]));

  const saved = [...savedIds]
    .reverse()
    .map((id) => byId.get(String(id)))
    .filter(Boolean);

  return paginate(saved, { offset, limit });
};


export const getUserArticles = async ({ userId, offset, limit } = {}) => {
  const all = await loadAllArticles();

  const own = all
    .filter(
      (article) =>
        article.ownerId !== null && String(article.ownerId) === String(userId),
    )
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return paginate(own, { offset, limit });
};


export const createArticle = async ({
  title,
  category,
  article,
  image,
  user,
}) => {
  const created = {
    id: `user-${Date.now()}`,
    img: image,
    title: title.trim(),
    article: article.trim(),
    category,
    author: user.name,
    ownerId: String(user.id),
    rate: 0,
    date: new Date().toISOString(),
  };

  try {
    localStorage.setItem(
      USER_ARTICLES_KEY,
      JSON.stringify([...readUserArticles(), created]),
    );
  } catch {
    throw new Error("Не вдалося зберегти статтю");
  }


  allArticlesPromise = null;

  return normalizeArticle(created);
};