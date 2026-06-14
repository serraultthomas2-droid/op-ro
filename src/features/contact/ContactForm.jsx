import { useState } from "react";
import { colors } from "../../lib/theme";
import { CONTACT_FORM_ENDPOINT } from "../../lib/config";

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 8,
  border: `1px solid ${colors.border}`,
  fontSize: 14,
  fontFamily: "inherit",
  background: colors.bgAlt,
  color: colors.text,
};

const labelStyle = {
  display: "block",
  fontSize: 13,
  fontWeight: 600,
  marginBottom: 6,
  color: colors.text,
};

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div style={{ textAlign: "center", padding: "40px 0", color: colors.primary, fontWeight: 700 }}>
        Merci, votre message a bien été envoyé ! Nous vous répondrons rapidement.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div>
        <label style={labelStyle} htmlFor="name">Nom</label>
        <input style={inputStyle} type="text" id="name" name="name" required />
      </div>
      <div>
        <label style={labelStyle} htmlFor="email">Email</label>
        <input style={inputStyle} type="email" id="email" name="email" required />
      </div>
      <div>
        <label style={labelStyle} htmlFor="company">Entreprise</label>
        <input style={inputStyle} type="text" id="company" name="company" />
      </div>
      <div>
        <label style={labelStyle} htmlFor="message">Message</label>
        <textarea style={{ ...inputStyle, resize: "vertical" }} id="message" name="message" rows={5} required />
      </div>
      {status === "error" && (
        <div style={{ color: "#c0392b", fontSize: 13 }}>
          Une erreur est survenue. Réessayez ou écrivez-nous directement à serraultthomas2@gmail.com.
        </div>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        style={{
          background: colors.primary,
          color: "#fff",
          fontWeight: 700,
          fontSize: 14,
          padding: "14px 28px",
          borderRadius: 8,
          border: "none",
          opacity: status === "sending" ? 0.7 : 1,
        }}
      >
        {status === "sending" ? "Envoi..." : "Envoyer"}
      </button>
    </form>
  );
}
