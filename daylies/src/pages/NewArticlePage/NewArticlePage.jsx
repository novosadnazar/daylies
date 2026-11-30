import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import CreateArticleForm from "../../components/CreateArticleForm/CreateArticleForm";
import style from "./NewArticlePage.module.css";

export default function NewArticlePage() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  return (
    <section className={style.page}>
      <div className="container">
        <h1 className={style.title}>Створити нову статтю</h1>
        <CreateArticleForm />
      </div>
    </section>
  );
}
