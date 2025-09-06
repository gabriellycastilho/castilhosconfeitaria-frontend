import { useEffect, useState } from "react";
import "./galeria-imagens.css";

// Componente para exibir uma galeria de imagens a partir de uma API
// Recebe a URL da API como prop (imagesApiUrl)
// Busca as imagens ao montar o componente e as exibe com animação
// Usa lazy loading para otimizar o carregamento das imagens

const GaleriaImagens = ({ imagesApiUrl }) => {
  const [imagens, setImagens] = useState([]);

  useEffect(() => {
    fetch(imagesApiUrl)
      .then((res) => res.json())
      .then((data) => {
        const imagensFiltradas = data.filter((item) => item.imagem);
        setImagens(imagensFiltradas);
      })
      .catch((err) => {
        console.error("Erro ao carregar imagens:", err);
        setImagens([]);
      });
  }, [imagesApiUrl]);

  return (
    <div className="galeria-imagens">
      {imagens.map((item, index) => (
        <img
          key={item.id || index}
          src={`http://localhost:5001${item.imagem}`}
          alt={`Imagem ${index + 1} - ${item.tipo}`}
          style={{ animationDelay: `${index * 0.1}s` }}
          loading="lazy"
        />
      ))}
    </div>
  );
};

export default GaleriaImagens;


