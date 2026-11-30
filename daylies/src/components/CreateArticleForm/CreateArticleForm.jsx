import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImageFill } from "react-icons/bs";
import { ARTICLE_CATEGORIES, createArticle } from "../../api/articles";
import { resetProfile } from "../../store/profileSlice";
import ErrorModal from "../ErrorModal/ErrorModal";
import style from "./CreateArticleForm.module.css";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_IMAGE_SIDE = 1200;

const schema = Yup.object({
  image: Yup.mixed()
    .required("Додайте обкладинку статті")
    .test(
      "type",
      "Дозволені лише зображення",
      (file) => !file || file.type.startsWith("image/"),
    )
    .test(
      "size",
      "Розмір фото не більше 5 МБ",
      (file) => !file || file.size <= MAX_IMAGE_SIZE,
    ),
  title: Yup.string()
    .trim()
    .min(3, "Мінімум 3 символи")
    .max(80, "Максимум 80 символів")
    .required("Обовʼязкове поле"),
  category: Yup.string()
    .oneOf(ARTICLE_CATEGORIES, "Оберіть категорію зі списку")
    .required("Оберіть категорію"),
  article: Yup.string()
    .trim()
    .min(100, "Мінімум 100 символів")
    .max(4000, "Максимум 4000 символів")
    .required("Обовʼязкове поле"),
});


const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      const scale = Math.min(
        1,
        MAX_IMAGE_SIDE / Math.max(img.width, img.height),
      );
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Не вдалося обробити зображення"));
    };
    img.src = url;
  });

const inputClass = (errors, touched, name) =>
  errors[name] && touched[name]
    ? `${style.input} ${style.inputError}`
    : style.input;

export default function CreateArticleForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const fileInput = useRef(null);

  const [preview, setPreview] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );

  const handleFile = (event, setFieldValue, setFieldTouched) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setFieldValue("image", file);
    setFieldTouched("image", true, false);
    event.target.value = "";
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const image = await fileToDataUrl(values.image);
      const created = await createArticle({ ...values, image, user });

      dispatch(resetProfile());
      navigate(`/articles/${created.id}`);
    } catch (error) {
   
      setErrorMessage(error.message || "Спробуйте ще раз пізніше");
      setSubmitting(false);
    }
  };

  return (
    <>
      <Formik
        initialValues={{ image: null, title: "", category: "", article: "" }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({
          errors,
          touched,
          dirty,
          isSubmitting,
          setFieldValue,
          setFieldTouched,
        }) => (
          <Form className={style.form} noValidate>
            <div className={style.field}>
              <span className={style.label}>Обкладинка статті</span>

              <div className={style.cover}>
                {preview ? (
                  <img
                    src={preview}
                    alt="Обкладинка статті"
                    className={style.coverImg}
                  />
                ) : (
                  <BsImageFill className={style.coverIcon} aria-hidden="true" />
                )}
              </div>

              <input
                ref={fileInput}
                type="file"
                accept="image/*"
                className={style.fileInput}
                onChange={(e) => handleFile(e, setFieldValue, setFieldTouched)}
              />
              <button
                type="button"
                className={style.uploadBtn}
                onClick={() => fileInput.current?.click()}
              >
                Завантажити фото
              </button>
              {errors.image && touched.image && (
                <span className={style.error}>{errors.image}</span>
              )}
            </div>

            <label className={style.field}>
              <span className={style.label}>Заголовок</span>
              <Field
                name="title"
                type="text"
                placeholder="Введіть заголовок історії"
                className={inputClass(errors, touched, "title")}
              />
              <ErrorMessage
                name="title"
                component="span"
                className={style.error}
              />
            </label>

            <label className={style.field}>
              <span className={style.label}>Категорія</span>
              <Field
                as="select"
                name="category"
                className={`${inputClass(errors, touched, "category")} ${style.select}`}
              >
                <option value="" disabled>
                  Категорія
                </option>
                {ARTICLE_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </Field>
              <ErrorMessage
                name="category"
                component="span"
                className={style.error}
              />
            </label>

            <label className={style.field}>
              <span className={style.label}>Текст статті</span>
              <Field
                as="textarea"
                name="article"
                placeholder="Ваша стаття тут"
                rows={5}
                className={`${inputClass(errors, touched, "article")} ${style.textarea}`}
              />
              <ErrorMessage
                name="article"
                component="span"
                className={style.error}
              />
            </label>

            <div className={style.actions}>
              <button
                type="button"
                className={style.cancelBtn}
                onClick={() => navigate("/profile")}
              >
                Відмінити
              </button>
              <button
                type="submit"
                className={`${style.submitBtn} ${dirty ? "" : style.submitIdle}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Збереження..." : "Зберегти"}
              </button>
            </div>
          </Form>
        )}
      </Formik>

      {errorMessage && (
        <ErrorModal
          message={errorMessage}
          onClose={() => setErrorMessage(null)}
        />
      )}
    </>
  );
}
