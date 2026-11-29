
const ARTICLES_URL = `${import.meta.env.BASE_URL}habits.json`;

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

export const getArticles = async () => {
  const response = await fetch(ARTICLES_URL);

  if (!response.ok) {
    throw new Error("Не вдалося завантажити статті");
  }

  const data = await response.json();
  return data.map(normalizeArticle);
};
