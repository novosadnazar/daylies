import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form } from "formik";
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
        <Form className={style.form} noValidate>
          <FormField
            label="Пошта*"
            name="email"
            type="email"
            placeholder="hello@podorozhnyky.ua"
          />
          <FormField
            label="Пароль*"
            name="password"
            type="password"
            placeholder="********"
          />

          <button className={style.submit} type="submit">
            Увійти
          </button>

          <p className={style.switch}>
            Немає аккаунту?{" "}
            <Link to="/auth/register" className={style.switchLink}>
              Зареєструватись
            </Link>
          </p>
        </Form>
      </Formik>
    </div>
  );
}