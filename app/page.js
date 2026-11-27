import Image from "next/image";
import Header, { Logo } from "../components/Header";
import Reveal from "../components/Reveal";
import { empresa, produtos, waLink } from "../lib";
import { WaIcon, Arrow, LeafIcon, BeanIcon, MedalIcon, MountainIcon, CupIcon, ShieldIcon, TruckIcon, InstaIcon, FbIcon, YtIcon } from "../components/Icons";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section id="inicio" className="hero">
          <div className="hero-img" />
          <div className="hero-content">
            <Reveal>
              <span className="eyebrow">TRADIÇÃO DO SUL DE MINAS</span>
              <h1>
                O prazer de um bom café começa <em>na origem.</em>
              </h1>
              <p>Café 100% Arábica, torrado e moído, com o cuidado da produção artesanal.</p>
              <a className="btn-olive" target="_blank" rel="noreferrer" href={waLink("Olá! Gostaria de comprar o Leandro Café.")}>
                <WaIcon size={26} /> Compre pelo WhatsApp <Arrow />
              </a>
            </Reveal>
          </div>
        </section>

        {/* NOSSOS CAFÉS */}
        <section id="cafes" className="cafes">
          <Image className="leaf leaf-l" src="/img/m-leaf-l.jpg" alt="" width={110} height={130} />
          <Image className="leaf leaf-r" src="/img/m-leaf-r.jpg" alt="" width={104} height={130} />
          <div className="container">
            <Reveal className="section-head">
              <LeafIcon size={36} />
              <h2><i /> Nossos Cafés <i /></h2>
              <p>Qualidade e sabor em cada detalhe</p>
            </Reveal>
            <div className="cafes-grid">
              {produtos.map((p, i) => (
                <Reveal key={p.nome} delay={i * 110}>
                  <article className="cafe">
                    <Image src={p.img} alt={`${p.nome} Leandro Café`} width={p.w} height={227} />
                    <h3>{p.nome}</h3>
                    <p>{p.desc}</p>
                    <a className="btn-dark" target="_blank" rel="noreferrer" href={waLink(`Olá! Gostaria de consultar o ${p.nome}.`)}>
                      <WaIcon size={22} /> Consultar pelo WhatsApp
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* HISTÓRIA */}
        <section id="historia" className="historia">
          <div className="historia-img"><Image src="/img/m-plantacao.jpg" alt="Cafezal no Sul de Minas ao nascer do sol" width={470} height={267} /></div>
          <Reveal className="historia-text">
            <span className="kicker"><LeafIcon size={30} color="#8aa63a" /> Nossa História –</span>
            <h2>Uma paixão pelo café</h2>
            <p>O Leandro Café nasceu no coração do Sul de Minas, com o propósito de levar até você um café de alta qualidade, produzido com dedicação, tradição e amor pela terra.</p>
            <a className="btn-outline" href="#contato">Conheça nossa história <Arrow /></a>
          </Reveal>
          <Reveal delay={150} className="historia-items">
            <div><BeanIcon /><span><b>100% Arábica</b>Qualidade superior</span></div>
            <div><MedalIcon /><span><b>Produção Artesanal</b>Cuidado em cada etapa</span></div>
            <div><MountainIcon /><span><b>Sul de Minas</b>Terroir privilegiado</span></div>
          </Reveal>
        </section>

        {/* FAIXA VERDE */}
        <section id="qualidade" className="faixa">
          <div><CupIcon /><span><b>Sabor Incomparável</b>em cada xícara</span></div>
          <div><ShieldIcon /><span><b>Qualidade Garantida</b>em todos os pacotes</span></div>
          <div><TruckIcon /><span><b>Entrega para</b>todo o Brasil</span></div>
        </section>

        {/* PEDIDO */}
        <section id="contato" className="pedido">
          <div className="pedido-grid">
            <Reveal className="pedido-l">
              <h2>Faça seu pedido!</h2>
              <p>Estamos prontos para atender você pelo WhatsApp.</p>
              <a className="btn-olive big" target="_blank" rel="noreferrer" href={waLink("Olá! Gostaria de fazer um pedido do Leandro Café.")}>
                <WaIcon size={42} /> {empresa.whatsappFmt} <Arrow />
              </a>
            </Reveal>
            <Reveal delay={120} className="pedido-c"><Logo big /></Reveal>
            <Reveal delay={200} className="pedido-r">
              <span>Acompanhe nossas redes</span>
              <div className="socials">
                <a href={empresa.instagram} aria-label="Instagram"><InstaIcon /></a>
                <a href={empresa.facebook} aria-label="Facebook"><FbIcon /></a>
                <a href={empresa.youtube} aria-label="YouTube"><YtIcon /></a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span><b>Leandro Café</b> · Café 100% Arábica · Tradição e Qualidade do Sul de Minas</span>
        <span>© {new Date().getFullYear()} Leandro Café. Todos os direitos reservados.</span>
        <span>Desenvolvido com <i>♥</i> para quem ama café.</span>
      </footer>
    </>
  );
}
