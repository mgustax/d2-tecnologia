import { useState } from 'react';
import './FAQ.css';

const questions = [
  ['Quais tipos de empresa podem usar as soluções da D2?', 'As soluções atendem diferentes segmentos do comércio e de serviços, como supermercados, padarias, restaurantes, pet shops, oficinas, distribuidoras e prestadores de serviços.'],
  ['A D2 oferece implantação e treinamento?', 'Sim. A equipe acompanha a implantação dos sistemas e o treinamento dos usuários para apoiar uma adoção mais segura na rotina da empresa.'],
  ['Como funciona o suporte técnico?', 'O suporte é realizado por uma equipe especializada, com atendimento próximo para orientar clientes durante a operação dos sistemas.'],
  ['Posso solicitar uma demonstração?', 'Sim. Entre em contato com a equipe comercial pelo telefone, e-mail ou WhatsApp para conversar sobre sua operação e agendar uma apresentação.'],
  ['Como saber qual solução é a mais adequada?', 'A equipe da D2 entende as necessidades e o segmento da sua empresa para orientar a solução mais compatível com a sua rotina.'],
];

export default function FAQ() {
  const [active, setActive] = useState(0);
  return <section className="section faq section--soft" id="faq"><div className="container faq__grid">
    <div className="faq__intro"><span className="eyebrow">Perguntas frequentes</span><h2>Ficou com alguma dúvida?</h2><p>Reunimos respostas rápidas sobre soluções, implantação e suporte.</p><a href="mailto:atendimento@d2tecnologia.com">Falar com a nossa equipe →</a></div>
    <div className="faq__list">{questions.map(([q,a],i)=><div className={`faq__item ${active===i?'is-active':''}`} key={q}><h3><button type="button" aria-expanded={active===i} aria-controls={`answer-${i}`} onClick={()=>setActive(active===i?-1:i)}>{q}<span>{active===i?'−':'+'}</span></button></h3><div className="faq__answer" id={`answer-${i}`} role="region" aria-hidden={active!==i}><p>{a}</p></div></div>)}</div>
  </div></section>;
}
