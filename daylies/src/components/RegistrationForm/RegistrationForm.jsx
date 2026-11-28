import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { setUser } from "../../store/authSlice";
import { register } from "../../api/auth";
// import FormField from "../AuthForm/FormField";
import style from "../RegistrationForm/RegistrationForm.module.css";

const schema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Мінімум 2 символи")
    .required("Обовʼязкове поле"),
  email: Yup.string()
    .email("Невірний формат пошти")
    .required("Обовʼязкове поле"),
  password: Yup.string()
    .min(6, "Мінімум 6 символів")
    .required("Обовʼязкове поле"),
});

export default function RegistrationForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    try {
      dispatch(setUser(register(values)));
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className={style.wrapper}>
      <h1 className={style.title}>Реєстрація</h1>
      <p className={style.subtitle}>Покращуємо своє життя разом!</p>

      <Formik
        initialValues={{ name: "", email: "", password: "" }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        <Form className={style.form} noValidate>
          <FormField
            label="Ім'я та Прізвище*"
            name="name"
            type="text"
            placeholder="Ваше ім'я та прізвище"
          />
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
            Зареєструватись
          </button>

          <p className={style.switch}>
            Вже є аккаунт?{" "}
            <Link to="/auth/login" className={style.switchLink}>
              Авторизуватись
            </Link>
          </p>
        </Form>
      </Formik>
    </div>
  );
}
