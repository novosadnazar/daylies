import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthorInfo from "../../components/AuthorInfo/AuthorInfo";
import ProfileTabs from "../../components/ProfileTabs/ProfileTabs";
import HabitsCardList from "../../components/HabitsCardList/HabitsCardList";
import {
  PROFILE_TABS,
  fetchProfileArticles,
  selectProfileError,
  selectProfileHasMore,
  selectProfileInitialized,
  selectProfileItems,
  selectProfileLoading,
  selectProfileTab,
  setTab,
} from "../../store/profileSlice";
import { selectSavedIds } from "../../store/savedSlice";
import style from "./ProfilePage.module.css";

const FIRST_LIMIT = 6;
const LOAD_MORE_STEP = 3;

const TABS = [
  { value: PROFILE_TABS.SAVED, label: "Збережені статті" },
  { value: PROFILE_TABS.OWN, label: "Мої статті" },
];

const EMPTY_TEXT = {
  [PROFILE_TABS.SAVED]: "Ви ще не зберегли жодної статті",
  [PROFILE_TABS.OWN]: "Ви ще не опублікували жодної статті",
};

export default function ProfilePage() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const savedIds = useSelector(selectSavedIds);

  const tab = useSelector(selectProfileTab);
  const items = useSelector(selectProfileItems);
  const hasMore = useSelector(selectProfileHasMore);
  const isLoading = useSelector(selectProfileLoading);
  const isInitialized = useSelector(selectProfileInitialized);
  const error = useSelector(selectProfileError);

  useEffect(() => {
    if (!isAuthenticated) return;

    dispatch(fetchProfileArticles({ tab, offset: 0, limit: FIRST_LIMIT }));
  }, [dispatch, tab, isAuthenticated]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  const handleTab = (value) => {
    if (value !== tab) dispatch(setTab(value));
  };

  const handleLoadMore = () =>
    dispatch(
      fetchProfileArticles({
        tab,
        offset: items.length,
        limit: LOAD_MORE_STEP,
      }),
    );

  const isFirstLoading = isLoading && items.length === 0;
  const isEmpty = isInitialized && !isLoading && items.length === 0;

  return (
    <section className={style.profile}>
      <div className="container">
        <AuthorInfo
          name={user?.name}
          avatar={user?.avatar}
          savedCount={savedIds.length}
        />

        <div className={style.tabs}>
          <ProfileTabs tabs={TABS} active={tab} onChange={handleTab} />
        </div>

        {isFirstLoading && <p className={style.status}>Завантаження...</p>}
        {isEmpty && <p className={style.status}>{EMPTY_TEXT[tab]}</p>}

        <HabitsCardList articles={items} showAll />

        {items.length > 0 && hasMore && (
          <button
            type="button"
            className={style.moreBtn}
            onClick={handleLoadMore}
            disabled={isLoading}
          >
            {isLoading ? "Завантаження..." : "Показати ще"}
          </button>
        )}
      </div>
    </section>
  );
}
