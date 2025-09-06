import { motion } from "framer-motion";
import "./fale-conosco.css";

// Componente para o formulário de contato
// Permite que os usuários enviem mensagens para a equipe
// Usa animações suaves com Framer Motion

export default function FaleConosco() {

  const API_URL = process.env.REACT_APP_API_URL; 

  const enviarMensagem = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    try {
      const res = await fetch(`${API_URL}/api/enviar-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) alert("Mensagem enviada com sucesso!");
      else alert("Erro ao enviar mensagem.");
    } catch (err) {
      console.error(err);
      alert("Erro ao enviar mensagem.");
    }
    e.target.reset();
  };

  return (
    <div className="fale-conosco-container">
      <motion.h1
        className="fale-conosco-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Fale Conosco
      </motion.h1>

      <motion.p
        className="fale-conosco-text"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Quer enviar uma mensagem para nós? Preencha o formulário abaixo.
      </motion.p>

      <motion.form
        className="fale-conosco-form"
        onSubmit={enviarMensagem}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <input name="nome" type="text" placeholder="Nome" required />
        <input name="email" type="email" placeholder="Email" required />
        <textarea name="mensagem" placeholder="Mensagem" required />
        <button type="submit">Enviar</button>
      </motion.form>
    </div>
  );
}

