import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "./depoimentos.css";

// Componente para exibir depoimentos de clientes
// Puxa dados do backend
// Formulário para enviar novo depoimento

export default function Depoimentos() {
  const [depoimentos, setDepoimentos] = useState([]);
  const [form, setForm] = useState({ nome: "", texto: "", estrelas: 5 });
  const [loading, setLoading] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [successMessage, setSuccessMessage] = useState("");

  const fetchDepoimentos = () => {
    fetch("http://localhost:5001/depoimentos")
      .then((res) => res.json())
      .then((data) => setDepoimentos(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchDepoimentos();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleStarClick = (num) => {
    setForm((prev) => ({ ...prev, estrelas: num }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nome || !form.texto || form.estrelas < 1 || form.estrelas > 5) {
      alert("Preencha tudo corretamente!");
      return;
    }

    setLoading(true);

    fetch("http://localhost:5001/depoimentos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        texto: form.texto,
        estrelas: Number(form.estrelas),
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao enviar depoimento");
        return res.json();
      })
      .then(() => {
        setForm({ nome: "", texto: "", estrelas: 5 });
        fetchDepoimentos();
        setSuccessMessage("Obrigada por nos dar o seu feedback!");
        setTimeout(() => setSuccessMessage(""), 4000);
      })
      .catch((err) => alert(err.message))
      .finally(() => setLoading(false));
  };

  return (
    <div id="depoimentos" className="depoimentos-container">
      <h2>O que dizem os nossos clientes:</h2>

      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        slidesPerView={1}
        loop={true}
        spaceBetween={0}
        style={{ marginTop: "20px" }}
      >
        {depoimentos.length > 0 ? (
          depoimentos.map((d) => (
            <SwiperSlide key={d.id}>
              <div className="depoimento-card">
                <strong>{d.nome}</strong>
                <p>{d.texto}</p>
                <p className="estrelas">
                  {"⭐".repeat(d.estrelas) + "☆".repeat(5 - d.estrelas)}
                </p>
              </div>
            </SwiperSlide>
          ))
        ) : (
          <SwiperSlide>
            <p>Nenhum depoimento encontrado.</p>
          </SwiperSlide>
        )}
      </Swiper>

      {/* Mensagem de sucesso */}
      {successMessage && <p className="success-message">{successMessage}</p>}

      <h3 className="form-title">Queremos saber como foi a sua experiência:</h3>
      <form className="depoimentos-form" onSubmit={handleSubmit}>
        <input
          name="nome"
          placeholder="Seu nome"
          value={form.nome}
          onChange={handleChange}
          required
        />
        <textarea
          name="texto"
          placeholder="Seu depoimento"
          value={form.texto}
          onChange={handleChange}
          required
        />

        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map((num) => (
            <span
              key={num}
              onClick={() => handleStarClick(num)}
              onMouseEnter={() => setHoverRating(num)}
              onMouseLeave={() => setHoverRating(0)}
              className={`star ${
                num <= (hoverRating || form.estrelas) ? `color-${num}` : ""
              }`}
            >
              ★
            </span>
          ))}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Enviando..." : "Enviar"}
        </button>
      </form>
    </div>
  );
}












