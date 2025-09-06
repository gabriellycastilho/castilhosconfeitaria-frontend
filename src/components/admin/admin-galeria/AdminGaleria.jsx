import { useState, useEffect } from "react";
import "./admin-galeria.css";

// Componente para o painel administrativo de galeria de imagens
// Permite visualizar, adicionar e excluir imagens de categorias específicas (bolos, cestas)

export default function AdminGaleria() {
  const [imagens, setImagens] = useState([]);
  const [file, setFile] = useState(null);
  const [categoria, setCategoria] = useState("bolos"); 

  const API_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    if (!categoria) return;
    fetch(`${API_URL}/galeria/${categoria}`)
      .then((res) => res.json())
      .then((data) => setImagens(data))
      .catch((err) => console.error("Erro ao carregar imagens:", err));
  }, [categoria]);

  const handleUpload = async (e) => {
  e.preventDefault(); // importante para não recarregar a página
  if (!file) return;

  const formData = new FormData();
  formData.append("imagem", file);
  formData.append("tipo", categoria); // importante mandar a categoria pro backend

  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/galeria`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      throw new Error("Erro no upload");
    }

    const data = await res.json();
    setImagens([...imagens, data]); // adiciona a nova imagem à lista
    setFile(null); // limpa o state do arquivo
  } catch (err) {
    console.error(err);
  }
};

  const handleDelete = async (id) => {
  try {
    const token = localStorage.getItem("token"); 

    const res = await fetch(`${API_URL}/galeria/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    });

    if (res.ok) {
      setImagens(imagens.filter((img) => img.id !== id));
    } else {
      const error = await res.json();
      console.error("Erro ao deletar:", error);
      alert(error.error || "Não autorizado");
    }
  } catch (err) {
    console.error("Erro ao deletar:", err);
  }
};


  return (
    <div className="admin-galeria">
      <h2>Gerenciar Galeria</h2>

      {/* Select para escolher a categoria */}
      <div className="categoria-select">
        <label>Escolha a categoria:</label>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="bolos">Bolos</option>
          <option value="cestas">Cestas</option>
        </select>
      </div>

      {/* Upload */}
      <form onSubmit={handleUpload} className="upload-form">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button type="submit">Upload</button>
      </form>

      {/* Lista de imagens */}
      <div className="galeria-grid">
        {imagens.map((img) => (
          <div key={img.id} className="galeria-item">
            <img src={`${API_URL}${img.imagem}`} alt="galeria" />
            <button onClick={() => handleDelete(img.id)}>Excluir</button>
          </div>
        ))}
      </div>
    </div>
  );
}
