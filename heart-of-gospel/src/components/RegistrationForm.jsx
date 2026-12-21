import { useState } from "react";
import "./registrationform.css";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function RegistrationForm({
  onRegistrationSuccess
}) {

  const [formData, setFormData] = useState({
    fullName: "",
    gender: "",
    saved: "",
    age: "",
    ministries: [],
    otherMinistry: "",
    region: "",
    email: "",
    phone: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ministries = [
    "Mwalimu",
    "Mwinjilisti",
    "Mwimbaji",
    "IT",
    "Ushemasi",
    "Mwalimu wa watoto"
  ];

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function handleMinistryChange(e) {
    const { value, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      ministries: checked
        ? [...prev.ministries, value]
        : prev.ministries.filter(item => item !== value)
    }));
  }

  async function handleSubmit(e) {

    e.preventDefault();

    setLoading(true);
    setError("");

    try {

      const response = await fetch(
        `${API_URL}/api/members/register`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Usajili umeshindikana. Tafadhali jaribu tena."
        );
      }

      alert("Asante! Usajili wako umefanikiwa.");

      // Navigate to welcome page
      onRegistrationSuccess();

    } catch (err) {

      setError(
        err.message || "Imeshindikana kuwasiliana na server."
      );

    } finally {

      setLoading(false);

    }
  }

  return (
    <form
      className="registration-form"
      onSubmit={handleSubmit}
    >

      <div className="form-group">
        <label>1. Jina kamili la mwanachama</label>

        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Ingiza jina lako kamili"
          required
        />
      </div>

      <fieldset className="form-group">
        <legend>2. Jinsia</legend>

        <div className="radio-group">
          {["Mwanaume", "Mwanamke"].map(item => (
            <label className="option" key={item}>
              <input
                type="radio"
                name="gender"
                value={item}
                checked={formData.gender === item}
                onChange={handleChange}
                required
              />
              {item}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="form-group">
        <legend>3. Je, umeokoka?</legend>

        <div className="radio-group">
          {["Ndiyo", "Hapana"].map(item => (
            <label className="option" key={item}>
              <input
                type="radio"
                name="saved"
                value={item}
                checked={formData.saved === item}
                onChange={handleChange}
                required
              />
              {item}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-group">
        <label>4. Umri</label>

        <select
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
        >
          <option value="">Chagua umri wako</option>
          <option value="0-17">Miaka 0–17</option>
          <option value="18-40">Miaka 18–40</option>
          <option value="45-100">Miaka 45–100</option>
        </select>
      </div>

      <fieldset className="form-group">
        <legend>5. Huduma unayopenda kufanya</legend>

        <p className="helper-text">
          Unaweza kuchagua huduma zaidi ya moja.
        </p>

        <div className="checkbox-group">
          {ministries.map(item => (
            <label className="option" key={item}>
              <input
                type="checkbox"
                value={item}
                checked={formData.ministries.includes(item)}
                onChange={handleMinistryChange}
              />
              {item}
            </label>
          ))}
        </div>

        <input
          className="other-input"
          type="text"
          name="otherMinistry"
          value={formData.otherMinistry}
          onChange={handleChange}
          placeholder="Nyingine (taja huduma)"
        />
      </fieldset>

      <div className="form-group">
        <label>6. Mahali unapoishi / Mkoa</label>

        <input
          type="text"
          name="region"
          value={formData.region}
          onChange={handleChange}
          placeholder="Mfano: Morogoro"
          required
        />
      </div>

      <div className="form-group">
        <label>7. Email</label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Mfano: example@gmail.com"
        />
      </div>

      <div className="form-group">
        <label>8. Namba ya simu</label>

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Mfano: 07XXXXXXXX"
          required
        />
      </div>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="submit-btn"
        disabled={loading}
      >
        {loading
          ? "Inatuma taarifa..."
          : "Tuma Taarifa Zangu"}
      </button>

    </form>
  );
}
