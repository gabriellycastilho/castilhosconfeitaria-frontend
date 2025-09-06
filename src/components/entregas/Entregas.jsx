import { motion } from "framer-motion";
import "./entregas.css";
import entregasImg from "../../assets/images/entregasimg.png";
import retiradasImg from "../../assets/images/retiradasimg.png";

export default function Entregas() {
  return (
    <div className="entregas-page-container">
      <motion.h1
        className="entregas-page-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Entregas / Retiradas
      </motion.h1>

      <motion.p
        className="entregas-page-text"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Temos <strong>entregador próprio</strong>, mas você também pode{" "}
        <strong>retirar seu pedido conosco</strong>.
      </motion.p>

      <div className="entregas-page-grid">
        <motion.div
          className="entregas-page-card"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <img src={entregasImg} alt="Entrega" className="entregas-page-img" />
          <h2>Entrega</h2>
          <p>Levamos até você com todo carinho e segurança.</p>
           <p>Entregas limitadas à Mauá e Região.</p>
        </motion.div>

        <motion.div
          className="entregas-page-card"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <img src={retiradasImg} alt="Retirada" className="entregas-page-img" />
          <h2>Retirada</h2>
          <p>Também pode retirar diretamente em nosso endereço:</p>
          <a
            href="https://www.google.com/maps?q=Rua+Pernambuco,+498,+Jardim+Elizabeth,+Mauá"
            target="_blank"
            rel="noopener noreferrer"
            className="entregas-page-link"
          >
            Rua Pernambuco, 498, Jardim Elizabeth, Mauá
          </a>
        </motion.div>
      </div>
    </div>
  );
}


