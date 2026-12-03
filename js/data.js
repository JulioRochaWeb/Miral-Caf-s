/* Dados do protótipo Miral. Preços fictícios, só para apresentação. */
window.MIRAL = {
  logo: '<svg class="logo-svg" viewBox="0 0 565 195" xmlns="http://www.w3.org/2000/svg" aria-label="Miral" role="img"><path fill="currentColor" d="M0 0H54.4919L109.582 134.134L159.284 0H201.799V2.99411C187.428 4.19163 184.434 7.78481 184.434 21.5572V169.463C184.434 183.835 188.026 188.026 202.997 189.224V192.218H135.331V189.224C150.302 188.026 153.894 183.835 153.894 169.463V27.5455L94.6123 186.23H91.6182L24.5514 26.3473V166.469C24.5514 182.038 28.1445 187.427 45.5102 189.224V192.218H0V189.224C16.1681 187.427 19.7613 182.038 19.7613 166.469V19.7607C19.7613 7.78481 15.5696 4.19163 0 2.99411V0Z"/><path fill="currentColor" d="M250.902 14.97C263.476 14.97 270.064 23.3539 270.064 34.1322C270.064 44.3121 262.279 52.0963 251.501 52.0963C239.524 52.0963 232.338 44.3121 232.338 34.1322C232.338 29.3415 233.536 25.1499 235.932 21.5573C226.949 26.9465 222.159 37.1263 222.159 48.5037C222.159 68.2644 237.728 82.0368 258.686 82.0368C281.441 82.0368 302.998 70.6594 325.753 62.2761C333.537 59.282 340.124 56.2879 345.514 55.0904V71.2585C356.292 59.8811 369.466 54.4919 381.442 54.4919C398.209 54.4919 412.581 64.6718 416.772 77.8452C422.161 93.4142 413.778 105.989 398.209 111.379L397.011 109.582C397.011 86.8275 390.424 67.0668 378.448 62.2761C363.478 56.2879 345.514 76.0492 345.514 101.199V171.26C345.514 183.835 348.508 188.026 363.478 189.823V192.817H297.609V189.823C312.579 188.026 316.172 183.835 316.172 171.26V95.2108C316.172 79.6418 313.777 76.0492 305.393 76.6477C294.016 78.4442 279.045 83.2343 268.267 84.4325V170.661C268.267 183.835 271.86 188.026 287.429 189.823V192.817H220.363V189.823C235.333 188.026 238.926 183.835 238.926 170.661V82.0368C224.554 75.4501 217.967 62.8752 217.967 48.5037C217.967 28.7431 231.74 14.97 250.902 14.97Z"/><path fill="currentColor" d="M429.347 58.6835V55.6893C434.137 55.0903 439.527 55.0903 444.916 55.6893C473.659 55.6893 486.234 69.4618 486.234 90.42V164.673C486.234 172.457 488.03 176.649 492.821 177.247C495.216 177.247 497.611 176.05 499.407 174.852L501.204 177.247C495.216 188.026 486.234 194.015 477.252 194.015C464.677 194.015 457.491 185.631 457.491 171.858C448.509 186.829 435.934 194.613 417.97 194.613C394.018 194.613 378.448 183.236 378.448 162.277C378.448 136.529 401.203 117.367 443.12 117.367H457.491V90.42C457.491 68.8633 449.706 60.4794 438.928 59.2819C435.934 58.6835 432.341 58.6835 429.347 58.6835ZM457.491 123.355C454.497 122.756 449.108 122.756 444.916 122.756C419.167 122.756 408.388 136.529 408.388 159.283C408.388 174.852 416.173 183.835 429.347 183.835C445.515 183.835 457.491 170.661 457.491 150.9V123.355Z"/><path fill="currentColor" d="M503.6 16.168C514.378 14.3715 528.15 8.98231 541.324 2.39502H546.115V170.062C546.115 183.835 549.708 187.427 564.678 189.224V192.218H498.21V189.224C513.779 187.427 517.372 183.835 517.372 170.062V32.3355C517.372 22.1557 514.378 19.1622 503.6 19.1622V16.168Z"/></svg>',

  products: [
    {
      id: 'amanhecer', name: 'Miral Amanhecer', detail: 'torra média', cat: 'dia', catLabel: 'Para o dia',
      type: 'Café em grãos ou moído', notes: 'Mel · castanhas', tag: 'Mais vendido',
      short: 'Leve e doce, para começar o dia.',
      desc: 'Para começar o dia com calma. Notas de mel e castanhas, corpo leve e doçura natural, pensado para o coado.',
      sizes: [{ label: '250 g', price: 54.9 }, { label: '500 g', price: 98.9 }],
      grinds: ['Em grãos', 'Para coado', 'Para prensa'],
      card: 'render-amanhecer-frente-sem-fundo', cardBg: 'sand', render: true,
      video: 'giro-amanhecer',
      gallery: [
        { src: 'render-amanhecer-frente-sem-fundo', render: true },
        { src: 'foto-amanhecer-estudio-travertino' },
        { src: 'render-amanhecer-costas-sem-fundo', render: true },
        { src: 'foto-amanhecer-nas-maos' },
        { src: 'foto-amanhecer-sobre-graos' },
        { src: 'foto-amanhecer-cafe-servido' }
      ],
      facts: [['Torra', 'média, em lotes curtos'], ['Notas', 'mel, castanhas, açúcar mascavo'], ['Corpo', 'leve e redondo'], ['Origem', 'pequenos produtores'], ['Momento', 'manhã']]
    },
    {
      id: 'noturno', name: 'Miral Noturno', detail: 'torra média', cat: 'noite', catLabel: 'Para a noite',
      type: 'Café em grãos ou moído', notes: 'Cacau · caramelo', tag: 'Novo',
      short: 'Encorpado, para fechar o dia.',
      desc: 'Para fechar o dia sem pressa. Notas de cacau e caramelo, corpo encorpado e final longo, para a pausa depois do jantar.',
      sizes: [{ label: '250 g', price: 54.9 }, { label: '500 g', price: 98.9 }],
      grinds: ['Em grãos', 'Para coado', 'Para prensa'],
      card: 'render-noturno-frente-sem-fundo', cardBg: 'mocha', render: true,
      video: 'giro-noturno',
      gallery: [
        { src: 'render-noturno-frente-sem-fundo', render: true, dark: true },
        { src: 'estudio-noturno-em-pe' },
        { src: 'render-noturno-costas-sem-fundo', render: true, dark: true },
        { src: 'foto-dupla-nas-maos-camisa-listrada' },
        { src: 'estudio-noturno-flutuante-com-graos' },
        { src: 'foto-dupla-cafeteria-graos' }
      ],
      facts: [['Torra', 'média, em lotes curtos'], ['Notas', 'cacau, caramelo, nozes'], ['Corpo', 'encorpado'], ['Origem', 'pequenos produtores'], ['Momento', 'noite']]
    },
    {
      id: 'dupla', name: 'Dupla Miral', detail: 'kit', cat: 'kit', catLabel: 'Kits',
      type: 'Kit com dois cafés', notes: 'Amanhecer + Noturno', tag: 'Kit',
      short: 'Um café para cada momento do dia.',
      desc: 'Os dois cafés da coleção de origem na mesma caixa: Amanhecer para começar o dia, Noturno para encerrar.',
      sizes: [{ label: '2 × 250 g', price: 104.9 }, { label: '2 × 500 g', price: 189.9 }],
      grinds: ['Em grãos', 'Para coado', 'Para prensa'],
      card: 'foto-dupla-pedra-travertino', render: false,
      gallery: [
        { src: 'foto-dupla-pedra-travertino' },
        { src: 'foto-dupla-cafeteria-graos' },
        { src: 'foto-dupla-nas-maos-camisa-listrada' },
        { src: 'foto-cinco-embalagens-abraco' }
      ],
      facts: [['Inclui', 'Amanhecer e Noturno'], ['Torra', 'média, em lotes curtos'], ['Ideal para', 'presentear ou conhecer a linha']]
    },
    {
      id: 'ecobag', name: 'Ecobag Miral', detail: 'algodão cru', cat: 'acessorio', catLabel: 'Acessórios',
      type: 'Acessório', notes: 'Algodão cru · 38 × 42 cm', tag: '',
      short: 'Para levar o ritual junto.',
      desc: 'Ecobag de algodão cru com a assinatura Miral e as ilustrações da coleção. Cabe dois pacotes e o que mais o dia pedir.',
      sizes: [{ label: 'Único', price: 69.9 }],
      grinds: [],
      card: 'foto-ecobag', render: false,
      gallery: [{ src: 'foto-ecobag' }, { src: 'foto-cinco-embalagens-abraco' }],
      facts: [['Material', 'algodão cru'], ['Medidas', '38 × 42 cm'], ['Alças', 'longas, para o ombro']]
    }
  ],

  explore: [
    { src: 'foto-amanhecer-nas-maos', label: 'Amanhecer', tags: ['amanhecer'] },
    { src: 'foto-amanhecer-cafe-servido', label: 'Café servido', tags: ['rituais', 'amanhecer'] },
    { src: 'foto-dupla-cafeteria-graos', label: 'A dupla', tags: ['amanhecer', 'noturno'] },
    { src: 'estudio-noturno-em-pe', label: 'Noturno', tags: ['noturno'] },
    { src: 'foto-cinco-embalagens-abraco', label: 'Coleção de origem', tags: ['amanhecer', 'noturno'] },
    { src: 'foto-amanhecer-cafe-servido-parede-terracota', label: 'Pausa da tarde', tags: ['rituais', 'amanhecer'] },
    { src: 'foto-supermercado-embalagens-no-ar', label: 'No dia a dia', tags: ['amanhecer', 'noturno'] },
    { src: 'foto-ecobag', label: 'Ecobag', tags: ['noturno'] },
    { src: 'foto-amanhecer-sobre-graos', label: 'Em grãos', tags: ['amanhecer'] }
  ],

  faq: [
    ['Qual a diferença entre o Amanhecer e o Noturno?', 'O Amanhecer é leve e doce, com notas de mel e castanhas, para começar o dia. O Noturno é mais encorpado, com cacau e caramelo, para a pausa do fim do dia.'],
    ['Vocês vendem o café moído?', 'Sim. Na página do produto você escolhe entre grãos, moagem para coado ou para prensa. A moagem é feita no dia do envio.'],
    ['Como funciona a assinatura?', 'Você escolhe o café e a frequência, e o pacote chega no seu ritmo. Dá para pausar, trocar o café ou cancelar quando quiser.'],
    ['Quanto tempo leva a entrega?', 'A torra é feita em lotes curtos e o pedido sai em até 2 dias úteis. O prazo de entrega aparece no checkout, depois do CEP.'],
    ['Como guardar o café depois de aberto?', 'Feche bem a embalagem e guarde em local seco, fresco e longe da luz. Evite a geladeira.']
  ]
};

window.MIRAL.find = id => window.MIRAL.products.find(p => p.id === id);
window.MIRAL.money = v => 'R$ ' + v.toFixed(2).replace('.', ',');
window.MIRAL.moneyParts = v => { const [a, b] = v.toFixed(2).split('.'); return `R$ ${a}<small>,${b}</small>`; };
