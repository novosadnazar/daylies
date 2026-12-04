import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import { Toaster } from "react-hot-toast";

import HomePage from "./pages/HomePage/HomePage";
import AuthPage from "./pages/AuthPage/AuthPage";
import ArticlesPage from "./pages/ArticlesPage/ArticlesPage";
import StoryPage from "./pages/StoryPage/StoryPage";
import AuthorsPage from "./pages/AuthorsPage/AuthorsPage";
import PublicAuthorPage from "./pages/PublicAuthorPage/PublicAuthorPage";
import ProfilePage from "./pages/ProfilePage/ProfilePage";
import NewArticlePage from "./pages/NewArticlePage/NewArticlePage";
import PageNotFound from "./pages/PageNotFound/PageNotFound";

import "./App.css";

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "var(--surface)",
            color: "var(--text)",
            border: "1px solid var(--surface-border)",
          },
        }}
      />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="auth/:authType" element={<AuthPage />} />
          <Route path="articles" element={<ArticlesPage />} />
          <Route path="articles/:articleNumber" element={<StoryPage />} />
          <Route path="authors" element={<AuthorsPage />} />
          <Route path="authors/:authorId" element={<PublicAuthorPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="new-article" element={<NewArticlePage />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Routes>
    </>
  );
}
