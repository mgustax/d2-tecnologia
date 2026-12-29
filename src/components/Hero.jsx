import Icon from './Icon';
import './Hero.css';

function DeviceScene() {
  return <div className="devices" aria-label="Painéis de gestão exibidos em computador, notebook e celular" role="img">
    <div className="devices__glow" />
    <div className="monitor">
      <div className="screen">
        <div className="screen__nav" />
        <div className="screen__body">
          <span className="screen__title" />
          <div className="screen__stats"><i/><i/><i/></div>
          <div className="screen__rows"><i/><i/><i/></div>
        </div>
      </div><div className="monitor__neck"/><div className="monitor__base"/>
    </div>
    <div className="laptop">
      <div className="laptop__screen">
        <div className="dash__top"><span/><span/></div>
        <div className="dash__grid"><i/><i/><i/></div>
        <div className="dash__chart"><b/><b/><b/><b/><b/><b/></div>
      </div><div className="laptop__base" />
    </div>
    <div className="mobile">
      <div className="mobile__speaker"/><div className="mobile__chart"><i/><i/><i/><i/></div><span>R$ 8.420</span><b>Vendas hoje</b>
    </div>
    <div className="float-card float-card--one"><Icon name="chart" size={18}/><span><b>+24%</b> este mês</span></div>
    <div className="float-card float-card--two"><Icon name="check" size={17}/><span>Operação integrada</span></div>
  </div>;
}

export default function Hero() {
  return <section className="hero" id="inicio">
    <div className="hero__orb hero__orb--one"/><div className="hero__orb hero__orb--two"/>
    <div className="container hero__grid">
      <div className="hero__content">
        <div className="hero__badge"><span/> Tecnologia que simplifica</div>
        <h1>Mais controle.<br/><span>Mais resultados</span><br/>para seu negócio.</h1>
        <p>Soluções de gestão e automação comercial para simplificar sua rotina, conectar sua operação e ajudar sua empresa a crescer.</p>
        <div className="hero__actions">
          <a className="btn btn--light" href="#contato">Solicitar demonstração <Icon name="arrow" size={18}/></a>
          <a className="btn btn--outline" href="#solucoes">Conhecer soluções</a>
        </div>
        <div className="hero__note"><span className="hero__avatars"><i>D2</i><i>20+</i></span><span>Há 20 anos no mercado<br/> Oferecendo suporte expecializado em cada etapa</span></div>
      </div>
      <DeviceScene />
    </div>
  </section>;
}
