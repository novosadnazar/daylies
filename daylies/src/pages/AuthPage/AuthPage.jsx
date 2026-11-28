import { Navigate, useParams } from "react-router-dom";
import RegistrationForm from "../../components/RegistrationForm/RegistrationForm";
import LoginForm from "../../components/LoginForm/LoginForm";

export default function AuthPage() {
  const { authType } = useParams();

  if (authType === "register") return <RegistrationForm />;
  if (authType === "login") return <LoginForm />;

  return <Navigate to="/auth/login" replace />;
}
