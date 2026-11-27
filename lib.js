export const empresa = {
  nome: "Leandro Café",
  cnpj: "20.801.919/0001-91",
  razao: "Café Fino de Três Corações-MG",
  endereco: "Av. Dep. Renato Azeredo, 1.325 — Três Corações-MG",
  telefoneFixo: "(35) 3235-1902",
  whatsapp: "5535998359463",
  whatsappFmt: "+55 35 99835-9463",
  // Redes sociais: coloque os links reais aqui
  instagram: "#",
  facebook: "#",
  youtube: "#",
};

export const produtos = [
  { nome: "Café Tradicional", desc: "Sabor equilibrado e aroma marcante.", img: "/img/m-p1.jpg", w: 260 },
  { nome: "Café Gourmet", desc: "Experiência única em cada xícara.", img: "/img/m-p2.jpg", w: 250 },
  { nome: "Café Especial", desc: "Notas aromaticas incomparáveis.", img: "/img/m-p3.jpg", w: 250 },
  { nome: "Café Premium", desc: "O melhor do nosso terroir.", img: "/img/m-p4.jpg", w: 255 },
];

export function waLink(msg) {
  return `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(msg)}`;
}
