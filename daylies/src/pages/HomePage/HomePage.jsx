import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAuthors,
  selectAuthors,
  selectAuthorsLoading,
} from "../../store/authorsSlice";

import Hero from "../../components/Hero/Hero";
import About from "../../components/About/About";
import Popular from "../../components/Popular/Popular";
import AuthorsList from "../../components/AuthorsList/AuthorsList";
import Join from "../../components/Join/Join";

export default function HomePage() {
  const dispatch = useDispatch();
  const authors = useSelector(selectAuthors);
  const isLoading = useSelector(selectAuthorsLoading);

  useEffect(() => {
    if (authors.length === 0) {
      dispatch(fetchAuthors({ offset: 0, limit: 4, reset: true }));
    }
  }, [dispatch, authors.length]);

  return (
    <>
      <div className="container">
        <Hero />
        <About />
        <Popular />
        <AuthorsList authors={authors.slice(0, 4)} isLoading={isLoading} />
        <Join />
      </div>
    </>
  );
}
