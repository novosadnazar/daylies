
// const ARTICLES_URL = `${import.meta.env.BASE_URL}habits.json`;

// // Скільки статей віддаємо за один «запит»
// export const ARTICLES_PER_PAGE = 3;

// // Приводимо запис до зручного формату.
// // Підтримує і Mongo-формат ({ _id: { $oid } }), і звичайний { id }
// const normalizeArticle = (raw) => ({
//   id: String(raw.id ?? raw._id?.$oid ?? raw._id),
//   image: raw.img ?? raw.image ?? "",
//   title: raw.title ?? "",
//   article: raw.article ?? "",
//   category: raw.category ?? "",
//   author: raw.author ?? "", // у даних поки лише ownerId, імені автора немає
//   ownerId: raw.ownerId?.$oid ?? raw.ownerId ?? null,
//   rate: raw.rate ?? 0,
//   date: raw.date ?? raw.createdAt ?? "",
// });

// // Файл завантажуємо з мережі один раз і зберігаємо результат,
// // щоб наступні «сторінки» нарізались із вже готового списку
// let allArticlesPromise = null;

// const loadAllArticles = () => {
//   if (!allArticlesPromise) {
//     allArticlesPromise = fetch(ARTICLES_URL)
//       .then(async (response) => {
//         if (!response.ok) {
//           throw new Error("Не вдалося завантажити статті");
//         }

//         // Якщо файлу немає, Vite віддає index.html замість JSON
//         const contentType = response.headers.get("content-type") ?? "";
//         if (!contentType.includes("json")) {
//           throw new Error("Файл public/habits.json не знайдено");
//         }

//         const data = await response.json();

//         // Найпопулярніші першими (сортування стабільне, тож порядок не «стрибає»)
//         return data.map(normalizeArticle).sort((a, b) => b.rate - a.rate);
//       })
//       .catch((error) => {
//         allArticlesPromise = null; // дозволяємо повторити спробу
//         throw error;
//       });
//   }

//   return allArticlesPromise;
// };

// // Пагінація: повертає одну «сторінку» статей і прапорець hasMore
// // (чи є ще статті після цієї сторінки)
// export const getArticles = async ({ page = 1, limit = ARTICLES_PER_PAGE } = {}) => {
//   const all = await loadAllArticles();

//   const start = (page - 1) * limit;
//   const end = start + limit;

//   return {
//     items: all.slice(start, end),
//     hasMore: end < all.length,
//   };
// };

// Статті беремо з файлу public/habits.json.
// BASE_URL = "/daylies/" (з vite.config.js), тому працює і в dev, і на GitHub Pages
const ARTICLES_URL = `${import.meta.env.BASE_URL}habits.json`;

// Скільки статей віддаємо за один «запит»
export const ARTICLES_PER_PAGE = 3; // крок «Переглянути всі» / «Показати ще»

// Приводимо запис до зручного формату.
// Підтримує і Mongo-формат ({ _id: { $oid } }), і звичайний { id }
const normalizeArticle = (raw) => ({
  id: String(raw.id ?? raw._id?.$oid ?? raw._id),
  image: raw.img ?? raw.image ?? "",
  title: raw.title ?? "",
  article: raw.article ?? "",
  category: raw.category ?? "",
  author: raw.author ?? "", // у даних поки лише ownerId, імені автора немає
  ownerId: raw.ownerId?.$oid ?? raw.ownerId ?? null,
  rate: raw.rate ?? 0,
  date: raw.date ?? raw.createdAt ?? "",
});

// Файл завантажуємо з мережі один раз і зберігаємо результат,
// щоб наступні «сторінки» нарізались із вже готового списку
let allArticlesPromise = null;

const loadAllArticles = () => {
  if (!allArticlesPromise) {
    allArticlesPromise = fetch(ARTICLES_URL)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Не вдалося завантажити статті");
        }

        // Якщо файлу немає, Vite віддає index.html замість JSON
        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("json")) {
          throw new Error("Файл public/habits.json не знайдено");
        }

        const data = await response.json();

        // Найпопулярніші першими (сортування стабільне, тож порядок не «стрибає»)
        return data.map(normalizeArticle).sort((a, b) => b.rate - a.rate);
      })
      .catch((error) => {
        allArticlesPromise = null; // дозволяємо повторити спробу
        throw error;
      });
  }

  return allArticlesPromise;
};

// Значення фільтра «Всі статті»
export const ALL_CATEGORIES = "all";

// Пагінація з фільтром за категорією.
// Можна просити «сторінку» (page + limit) або «з якого запису» (offset + limit).
// Повертає статті та прапорець hasMore (чи є ще статті після цих)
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