import { useNavigate } from "react-router-dom";
import RegistrationForm from "../components/RegistrationForm.jsx";

export default function Register() {

  const navigate = useNavigate();

  function handleRegistrationSuccess() {
    navigate("/");
  }

  return (
    <main className="register-page">

      <div className="register-container">

        <div className="registration-card">

          <div className="form-header">
            <h2>Fomu ya Usajili wa Wanachama</h2>
          </div>

          <RegistrationForm
            onRegistrationSuccess={handleRegistrationSuccess}
          />

        </div>

      </div>

    </main>
  );
}
