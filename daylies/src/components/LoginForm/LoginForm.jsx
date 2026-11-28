import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { setUser } from "../../store/authSlice";
import { login } from "../../api/auth";
import style from "../LoginForm/LoginForm.module.css";

const schema = Yup.object({
  email: Yup.string()
    .email("Невірний формат пошти")
    .required("Обовʼязкове поле"),
  password: Yup.string()
    .min(6, "Мінімум 6 символів")
    .required("Обовʼязкове поле"),
});

export default function LoginForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    try {
      dispatch(setUser(login(values)));
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className={style.wrapper}>
      <h1 className={style.title}>Вхід</h1>
      <p className={style.subtitle}>Раді знову бачити ефективну людину!</p>

      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched }) => (
          <Form className={style.form} noValidate>
            <label className={style.field}>
              <span className={style.label}>Пошта*</span>
              <Field
                name="email"
                type="email"
                placeholder="hello@podorozhnyky.ua"
                className={
                  errors.email && touched.email
                    ? `${style.input} ${style.inputError}`
                    : style.input
                }
              />
              <ErrorMessage
                name="email"
                component="span"
                className={style.error}
              />
            </label>

            <label className={style.field}>
              <span className={style.label}>Пароль*</span>
              <Field
                name="password"
                type="password"
                placeholder="********"
                className={
                  errors.password && touched.password
                    ? `${style.input} ${style.inputError}`
                    : style.input
                }
              />
              <ErrorMessage
                name="password"
                component="span"
                className={style.error}
              />
            </label>

            <button className={style.submit} type="submit">
              Увійти
            </button>

            <p className={style.switch}>
              Немає аккаунту?{" "}
              <Link to="/auth/register" className={style.switchLink}>
                Зареєструватись
              </Link>
            </p>
            <p className={style.copyright}>&#169; 2025 Щоденці</p>
          </Form>
        )}
      </Formik>
    </div>
  );
}
