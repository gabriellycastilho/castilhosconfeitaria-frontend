import Hero from "../../components/hero/hero";
import ListaProdutos from "../../components/lista-produtos/ListaProdutos";
import Sobre from "../../components/sobre/sobre";
import Depoimentos from "../../components/depoimentos/depoimentos";
import Divisao from "../../components/divisao/divisao";
import "./home.css";

// Componente Home que integra Hero, ListaProdutos, Sobre e Depoimentos

function Home() {
  return (
    <div>
      <Hero />
      <section id="produtos-principais">
        <h2 className="produtos-principais-title">Os nossos melhores produtos pra você se apaixonar</h2>
        <ListaProdutos categoriaProp="doces" limite={4} mostrarHeader={false} />
      </section>
      <Divisao />
      <Sobre />
      <Divisao />
      <Depoimentos />
    </div>
  );
}

export default Home;

