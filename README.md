# 🌿 Daylies

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-593D88?style=for-the-badge&logo=redux&logoColor=white)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-000000?style=for-the-badge&logo=css3&logoColor=white)
![Formik & Yup](https://img.shields.io/badge/Formik_%26_Yup-172B4D?style=for-the-badge&logo=formik&logoColor=white)

> **"Small steps — big changes."**

**Daylies** is a multi-page web platform and community dedicated to building healthy habits. Users can read personal development stories, share their own experiences, follow authors, and save their favorite articles to their profiles.

---

## 📌 About the Project & the Problem It Solves

Building healthy habits requires consistent motivation, practical advice, and support from like-minded people. **Daylies** brings readers and authors together in one convenient space and addresses the following needs:

- 📖 **Access to practical experience:** A convenient catalog of articles and personal stories about developing healthy habits.
- 🔖 **Personal collection:** The ability to save useful content to the *Saved Articles* section of a personal account.
- ✍️ **Sharing personal stories:** A simple tool for creating and publishing articles within the community.
- 👥 **Discovering authors:** Browse other community members' profiles and their publications.

---

## ✨ Main Features

- **Home Page (`/`)** — A hero section, platform overview (*About*), a selection of popular articles with pagination (*Popular*), a list of active authors (*OurAuthors*), and a call to join the community (*Join*).
- **Articles Catalog (`/articles`)** — Browse all publications with progressive card loading (*Show More*) and the ability to save articles to favorites.
- **Article Page (`/articles/[articleId]`)** — View the full article, including its cover image, author, publication date, and content. Users can save articles and explore recommended content.
- **Authors (`/authors` and `/authors/[authorId]`)** — Browse registered authors with pagination and view public author profiles featuring their articles.
- **Authentication & Registration (`/auth/login`, `/auth/register`)** — Login and account creation forms with client-side validation and notifications.
- **User Profile (`/profile`)** — View user information and switch between the **Saved Articles** and **My Articles** tabs.
- **Create Article (`/new-article`)** — A protected route for publishing new stories, including cover image upload, title, category, article content, and form validation.
- **Responsive Interface** — Mobile-first layout with flexible sizing starting at `320px` and responsive breakpoints at `375px`, `768px`, and `1440px`, including an interactive mobile burger menu.

---

## 🛠 Technologies Used

- **Core:** React, Vite / Next.js 15 (App Router)
- **State Management:** Redux Toolkit
- **Forms & Validation:** Formik, Yup
- **Styling:** CSS Modules, Mobile-first approach, `modern-normalize`
- **UI & Notifications:** `react-icons`, `react-hot-toast`
- **Code Quality:** Prettier, ESLint

---

## 📂 Project Structure

```text
daylies/
├── public/                 # Static files, favicon, and mock data
├── src/
│   ├── api/                # Backend requests (articles, authentication, authors)
│   ├── assets/             # Images, fonts, and icons
│   ├── components/         # Reusable components (Header, Footer, Cards, Modals, Forms)
│   ├── pages/              # Application pages (Home, Articles, Story, Authors, Profile, Auth, NewArticle)
│   ├── store/              # Redux store, slices, and selectors
│   ├── index.css           # Global styles and variables
│   └── main.jsx            # Application entry point
├── package.json
└── README.md
```

---

## ℹ️ Additional Information

- All interactive elements feature hover effects and cursor changes consistent with the UI Kit.
- Loading indicators are displayed during asynchronous requests. Errors are handled through toast notifications and confirmation modals (`ConfirmModal`).
- **© 2025 Daylies. All rights reserved.**
