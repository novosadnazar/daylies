const AUTHORS_URL = `${import.meta.env.BASE_URL}authors.json`;

let allAuthorsPromise = null;

const resolveAssetUrl = (path) => {
  if (!path) return "";
  if (/^(https?:\/\/|\/|data:|blob:)/i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
};

const normalizeAuthor = (raw) => ({
  id: String(raw.id ?? raw._id ?? ""),
  name: raw.name ?? "",
  avatar: resolveAssetUrl(raw.avatar ?? raw.avatarUrl ?? ""),
  bio: raw.bio ?? "",
});

const loadAllAuthors = () => {
  if (!allAuthorsPromise) {
    allAuthorsPromise = fetch(AUTHORS_URL)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Не вдалося завантажити список авторів");
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("json")) {
          throw new Error("Файл public/authors.json не знайдено");
        }

        const data = await response.json();
        return (Array.isArray(data) ? data : []).map(normalizeAuthor);
      })
      .catch((error) => {
        allAuthorsPromise = null;
        throw error;
      });
  }

  return allAuthorsPromise;
};

export const getAuthors = async ({ offset = 0, limit = 12 } = {}) => {
  const all = await loadAllAuthors();
  const safeOffset = Math.max(0, Number(offset) || 0);
  const safeLimit = Math.max(1, Number(limit) || 12);
  const end = safeOffset + safeLimit;

  return {
    items: all.slice(safeOffset, end),
    hasMore: end < all.length,
    total: all.length,
  };
};

export const getAuthorById = async (authorId) => {
  const all = await loadAllAuthors();
  return all.find((author) => String(author.id) === String(authorId)) ?? null;
};
