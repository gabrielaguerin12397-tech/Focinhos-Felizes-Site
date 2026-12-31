export type Animal = {
  id: string;
  nome: string;
  especie: "Cão" | "Gato";
  idade: string;
  sexo: "Macho" | "Fêmea";
  porte: "Pequeno" | "Médio" | "Grande";
  cor: string;
  cidade: string;
  status: "Disponível" | "Em processo" | "Adotado" | "Apadrinhado";
  castrado: boolean;
  vacinado: boolean;
  vermifugado: boolean;
  personalidade: string;
  historia: string;
  energia: "Calma" | "Moderada" | "Ativa";
  moradia: string[];
  perfilIdeal: string[];
  compatibilidade: {
    criancas: string;
    outrosAnimais: string;
    tempoSozinho: string;
    experiencia: string;
    experiencias?: string[];
  };
  foto: string;
  fotos?: string[];
  tags: string[];
};

export type DonationProduct = {
  key: string;
  name: string;
  price: number;
  image: string;
  description: string;
  type: "item" | "recurring";
};

export const animals: Animal[] = [
  {
    id: "thor",
    nome: "Thor",
    especie: "Cão",
    idade: "3 anos",
    sexo: "Macho",
    porte: "Médio",
    cor: "Caramelo",
    cidade: "Manaus",
    status: "Disponível",
    castrado: true,
    vacinado: true,
    vermifugado: true,
    personalidade: "Carinhoso, sociável e ótimo para famílias.",
    historia: "Resgatado após abandono em via pública, hoje está pronto para uma casa segura.",
    energia: "Moderada",
    moradia: ["Casa com quintal", "Casa sem quintal"],
    perfilIdeal: ["Familia presente", "Passeios diarios", "Criancas"],
    compatibilidade: {
      criancas: "Sim",
      outrosAnimais: "Com adaptacao",
      tempoSozinho: "Moderado",
      experiencia: "Primeira adocao"
    },
    foto: "/assets/caramel-dog.png",
    tags: ["adulto", "macho", "medio"]
  },
  {
    id: "luna",
    nome: "Luna",
    especie: "Gato",
    idade: "2 anos",
    sexo: "Fêmea",
    porte: "Pequeno",
    cor: "Tigrado",
    cidade: "Manaus",
    status: "Disponível",
    castrado: true,
    vacinado: true,
    vermifugado: true,
    personalidade: "Calma, curiosa e ideal para apartamento telado.",
    historia: "Chegou com filhotes, cuidou de todos e agora espera sua própria família.",
    energia: "Calma",
    moradia: ["Apartamento", "Casa sem quintal"],
    perfilIdeal: ["Apartamento telado", "Rotina calma", "Adultos"],
    compatibilidade: {
      criancas: "Com supervisao",
      outrosAnimais: "Com adaptacao",
      tempoSozinho: "Longo",
      experiencia: "Primeira adocao"
    },
    foto: "/assets/tabby-cat.png",
    tags: ["adulto", "femea", "pequeno"]
  },
  {
    id: "bento",
    nome: "Bento",
    especie: "Cão",
    idade: "5 meses",
    sexo: "Macho",
    porte: "Pequeno",
    cor: "Preto e branco",
    cidade: "Manaus",
    status: "Em processo",
    castrado: false,
    vacinado: true,
    vermifugado: true,
    personalidade: "Brincalhão, esperto e cheio de energia.",
    historia: "Foi acolhido em lar temporário e precisa de uma família paciente para crescer.",
    energia: "Ativa",
    moradia: ["Casa com quintal", "Casa sem quintal"],
    perfilIdeal: ["Familia ativa", "Tempo para educar", "Brincadeiras"],
    compatibilidade: {
      criancas: "Sim",
      outrosAnimais: "Sim",
      tempoSozinho: "Pouco",
      experiencia: "Ja tive animais"
    },
    foto: "/assets/puppy.png",
    tags: ["filhote", "macho", "pequeno"]
  },
  {
    id: "nico",
    nome: "Nico",
    especie: "Cão",
    idade: "9 anos",
    sexo: "Macho",
    porte: "Grande",
    cor: "Dourado",
    cidade: "Manaus",
    status: "Disponível",
    castrado: true,
    vacinado: true,
    vermifugado: true,
    personalidade: "Tranquilo, leal e apaixonado por companhia.",
    historia: "Um veterano gentil que merece viver seus próximos anos com dignidade.",
    energia: "Calma",
    moradia: ["Casa com quintal"],
    perfilIdeal: ["Rotina tranquila", "Companhia", "Poucas escadas"],
    compatibilidade: {
      criancas: "Com supervisao",
      outrosAnimais: "Prefere ser unico",
      tempoSozinho: "Moderado",
      experiencia: "Primeira adocao"
    },
    foto: "/assets/senior-dog.png",
    tags: ["idoso", "macho", "grande"]
  }
];

export const donationItems: DonationProduct[] = [
  { key: "racao-10kg", name: "Saco de ração 10 kg", price: 95, image: "/assets/donation-food.png", description: "Ajuda a alimentar cães acolhidos durante a semana.", type: "item" },
  { key: "vacina-v10", name: "Vacina V10", price: 80, image: "/assets/donation-vaccine.png", description: "Proteção essencial para cães resgatados.", type: "item" },
  { key: "vacina-antirrabica", name: "Vacina antirrábica", price: 45, image: "/assets/donation-vaccine.png", description: "Imunização básica para adoção responsável.", type: "item" },
  { key: "cobertor", name: "Cobertor", price: 35, image: "/assets/donation-blanket.png", description: "Conforto para animais em recuperação ou lares temporários.", type: "item" },
  { key: "vermifugo", name: "Vermífugo", price: 28, image: "/assets/donation-dewormer.png", description: "Primeiro cuidado de saúde para novos resgatados.", type: "item" },
  { key: "kit-higiene", name: "Kit higiene", price: 50, image: "/assets/donation-hygiene.png", description: "Produtos de limpeza, tapetes higiênicos e materiais de rotina.", type: "item" },
  { key: "apoio-mensal", name: "Doação mensal recorrente", price: 30, image: "/assets/hero-rescue.png", description: "Um apoio fixo todo mês para ração, medicamentos e emergências.", type: "recurring" }
];

export const posts = [
  {
    title: "Ano novo, novos hábitos: 8 atitudes para melhorar a rotina de cães e gatos",
    subtitle: "Organize o cuidado diário com seu pet e transforme boas intenções em hábitos para o ano inteiro.",
    category: "Bem-estar animal",
    summary: "Um guia para organizar alimentação, brincadeiras, higiene, descanso e responsabilidades familiares no cuidado de cães e gatos.",
    image: "/assets/blog-habitos-pets-2026-12-31.png",
    content: "A chegada de um novo ano é uma oportunidade de rever a rotina de toda a família, incluindo os animais de estimação. Para cães e gatos, pequenas atitudes repetidas diariamente ajudam a construir um ambiente acolhedor e previsível. A proposta é escolher mudanças possíveis de manter durante todos os meses.",
    body: [
      "Animais resgatados podem ter histórias e necessidades muito diferentes. Alguns precisam de mais tempo para explorar a casa, enquanto outros procuram companhia e brincadeiras. Observe as preferências do seu companheiro e considere também sua idade, seu nível de atividade e as orientações veterinárias individuais.",
      "Comece avaliando uma semana habitual: quem cuida da alimentação, quando os potes são lavados, quanto tempo existe para interação e onde o animal descansa? Essa avaliação permite identificar tarefas esquecidas e dividir responsabilidades sem sobrecarregar uma única pessoa."
    ],
    steps: [
      {
        title: "Organize um calendário de cuidados",
        text: "Escolha um quadro, agenda ou calendário compartilhado pela família. Registre as tarefas diárias e indique o adulto responsável por cada uma. Inclua uma pessoa de apoio para os dias de trabalho prolongado ou compromissos inesperados. Ao final da semana, avalie quais tarefas precisam de ajustes."
      },
      {
        title: "Cuide dos pontos de água e alimentação",
        text: "Confira os recipientes ao longo do dia e mantenha água limpa disponível. Escolha lugares tranquilos e acessíveis, especialmente em casas com mais de um animal. Siga as porções e horários orientados pelo veterinário e organize a compra de alimentos antes que o estoque termine. Em Manaus, considere também as condições de armazenamento durante o calor."
      },
      {
        title: "Reserve tempo para atividades escolhidas pelo pet",
        text: "Observe se o cão prefere explorar cheiros durante o passeio ou brincar com objetos, e se o gato gosta de perseguir brinquedos, utilizar arranhadores ou explorar caixas. Proponha atividades compatíveis com o perfil individual, respeitando pausas e sinais de desinteresse. Distribua momentos de interação ao longo da semana."
      },
      {
        title: "Revise os espaços de descanso",
        text: "Confira se as camas estão limpas e se existem locais tranquilos onde cada animal possa descansar sem ser interrompido. Em residências com crianças, ensine que o pet deve poder se afastar quando desejar. Organize os móveis e os objetos do ambiente de modo que os espaços favoritos permaneçam acessíveis."
      },
      {
        title: "Distribua as tarefas de higiene",
        text: "Combine horários para recolher resíduos, limpar potes, cuidar das caixas de areia e lavar mantas. Organize os materiais em local próprio e mantenha os produtos fora do alcance dos animais. Faça uma revisão semanal dos acessórios para identificar desgaste ou necessidade de substituição."
      },
      {
        title: "Planeje o orçamento e os compromissos veterinários",
        text: "Reúna os registros de atendimento e converse com o veterinário sobre o acompanhamento indicado para o próximo ano. Anote os retornos recomendados e organize uma reserva financeira dentro das possibilidades da família. Tenha os contatos de atendimento disponíveis para todos os adultos responsáveis."
      },
      {
        title: "Inclua as crianças de forma supervisionada",
        text: "Convide as crianças a participar de tarefas adequadas à idade, como organizar brinquedos ou ajudar a preencher o calendário. Os adultos continuam responsáveis pelos cuidados e pela supervisão das interações. Ensine a observar quando o animal procura companhia e quando prefere ficar no próprio espaço."
      },
      {
        title: "Revise suas metas a cada mês",
        text: "Reserve um momento para avaliar como a rotina está funcionando. Identifique atividades que o animal aprecia, horários que precisam mudar e materiais que devem ser repostos. Ajuste as metas à realidade da família. Se houver mudanças importantes no comportamento ou na saúde, procure orientação veterinária."
      }
    ],
    closing: "Escolha duas atitudes para começar nesta primeira semana do ano e registre quem ficará responsável por elas. Aos poucos, acrescente outras melhorias ao calendário. A Focinhos Felizes deseja que o próximo ano seja repleto de oportunidades de adoção responsável, convivência respeitosa e cuidado diário. Imagem ilustrativa gerada por inteligência artificial."
  },
  {
    title: "Férias com responsabilidade: 9 passos para organizar os cuidados com seu pet",
    subtitle: "Planeje viagens e períodos de ausência sem comprometer o conforto, a segurança e a rotina de cães e gatos.",
    category: "Guarda responsável",
    summary: "Saiba como escolher um cuidador, preparar a rotina, organizar os pertences e acompanhar seu pet durante as férias.",
    image: "/assets/blog-ferias-responsaveis-2026-12-29.png",
    content: "As férias são uma oportunidade de descansar e conhecer novos lugares. Para quem convive com cães e gatos, também são um momento de planejamento. O animal depende de pessoas que garantam alimentação, higiene, companhia e segurança todos os dias, inclusive quando a família precisa viajar.",
    body: [
      "A melhor organização começa antes de reservar a viagem. Leve em consideração o comportamento do animal, a duração da ausência e as pessoas disponíveis para ajudar. Alguns pets se sentem confortáveis na própria casa com um cuidador conhecido, enquanto outros acompanham a família ou ficam em uma hospedagem previamente avaliada.",
      "Um animal adotado recentemente pode precisar de uma rotina especialmente previsível. Converse com quem conhece seu histórico e organize os cuidados com antecedência. As nove etapas a seguir ajudam a transformar essa responsabilidade em um plano que toda a família consegue acompanhar."
    ],
    steps: [
      {
        title: "Avalie qual alternativa combina com seu animal",
        text: "Considere três possibilidades: viajar com o pet, contratar atendimento domiciliar ou organizar hospedagem com alguém responsável. Observe como ele reage a ambientes novos, mudanças de rotina e separação. Faça uma lista das necessidades individuais e use-a para conversar com possíveis cuidadores."
      },
      {
        title: "Escolha e conheça o cuidador antecipadamente",
        text: "Combine uma visita antes da viagem para apresentar o animal, demonstrar a rotina e observar como ocorre a interação. Pergunte sobre experiência, disponibilidade, formas de supervisão e plano para imprevistos. Em hospedagens, conheça os ambientes, a proteção contra fugas, a higiene e como os animais são acomodados."
      },
      {
        title: "Defina uma rotina por escrito",
        text: "Prepare uma ficha com horários habituais de alimentação, troca de água, passeios, limpeza da caixa de areia e brincadeiras. Explique preferências e comportamentos observados, como medo de visitas ou hábito de se esconder. Combine a frequência e duração dos cuidados de acordo com as necessidades do animal, incluindo companhia e supervisão."
      },
      {
        title: "Organize alimentos e pertences",
        text: "Separe a alimentação habitual em quantidade suficiente para todo o período, com instruções claras sobre porções. Inclua potes, itens de higiene, brinquedos familiares, cama e equipamentos de passeio. Mantenha uma reserva para possíveis atrasos no retorno. Informe onde encontrar materiais adicionais caso seja necessário."
      },
      {
        title: "Revise os cuidados de saúde com antecedência",
        text: "Converse com o médico-veterinário sobre as necessidades do animal, especialmente se houver tratamento em andamento ou histórico de dificuldade com viagens. Entregue ao cuidador as instruções prescritas, os contatos de atendimento e a autorização necessária para procurar ajuda. Combine previamente como serão resolvidas as despesas de emergência."
      },
      {
        title: "Prepare a segurança do local",
        text: "Confira telas, portas, portões e frestas antes de sair. Mostre ao cuidador quais acessos precisam de atenção especial. Atualize os dados de identificação do pet e deixe uma fotografia recente disponível. Se houver outros animais na hospedagem, combine apresentações graduais e espaços individuais de descanso."
      },
      {
        title: "Planeje o deslocamento caso o pet viaje junto",
        text: "Confirme diretamente com a transportadora ou hospedagem as condições de aceitação e documentos exigidos. Escolha equipamento de transporte compatível com o animal e permita que ele se familiarize com ele antes da partida. Organize o percurso considerando pausas, conforto e supervisão. Consulte o veterinário sobre cuidados específicos para o trajeto."
      },
      {
        title: "Mantenha contato durante a ausência",
        text: "Combine uma atualização regular sobre alimentação, comportamento e atividades. Deixe um segundo contato para quando estiver indisponível e informe a previsão de retorno. Se o cuidador notar mudanças preocupantes, deve ter orientações claras para entrar em contato com o profissional responsável pelo atendimento do animal."
      },
      {
        title: "Organize o retorno com tranquilidade",
        text: "Ao chegar, reserve tempo para o reencontro e retome gradualmente os horários habituais. Pergunte ao cuidador como foram os dias e anote o que funcionou bem ou precisa ser ajustado. Essas informações ajudam a planejar futuras ausências e a escolher opções mais confortáveis para o próprio animal."
      }
    ],
    closing: "Antes de fazer as malas, confira cinco pontos essenciais: responsável definido, rotina escrita, suprimentos suficientes, ambiente protegido e contatos de emergência. Se alguma dessas etapas estiver pendente, resolva antes da partida. A guarda responsável acompanha todas as fases da vida, inclusive as férias. Compartilhe esse checklist com outras famílias e ajude a fortalecer uma cultura de cuidado e prevenção do abandono. Imagem ilustrativa gerada por inteligência artificial."
  },
  {
    title: "Como ajudar uma ONG de animais: 8 formas de fazer a diferença o ano inteiro",
    subtitle: "Doações planejadas, voluntariado e divulgação ajudam a transformar resgates em novas oportunidades de vida.",
    category: "Proteção animal",
    summary: "Descubra como escolher doações úteis, organizar campanhas, contribuir com tempo e apoiar cães e gatos resgatados de forma responsável.",
    image: "/assets/blog-como-ajudar-ong-2026-12-28.png",
    content: "Resgatar um cão ou gato é apenas o começo de uma jornada que envolve alimentação, acolhimento, atendimento veterinário e a busca por uma família responsável. Por trás de cada adoção existem muitas tarefas diárias que podem ser realizadas com o apoio da comunidade. Mesmo quem não tem condições de adotar pode participar dessa transformação.",
    body: [
      "As necessidades de uma organização de proteção animal variam conforme o número de animais acolhidos, os tratamentos em andamento e a disponibilidade de lares temporários. Por isso, perguntar o que está faltando antes de comprar ou arrecadar produtos é uma das maneiras mais eficientes de ajudar. Uma contribuição pequena, quando atende a uma necessidade concreta, pode ter grande valor.",
      "O fim do ano é um bom momento para organizar um plano de solidariedade para os próximos meses. Pense em quanto tempo, dinheiro ou conhecimento você pode oferecer regularmente, sem comprometer seu próprio orçamento. Confira oito maneiras de colaborar de acordo com suas possibilidades."
    ],
    steps: [
      {
        title: "Consulte as necessidades atuais da organização",
        text: "Entre em contato pelos canais oficiais e pergunte quais itens estão em falta, quais quantidades podem ser armazenadas e como realizar a entrega. Uma ONG pode precisar de ração para gatos adultos em um mês e material de limpeza no seguinte. Confirme as prioridades antes de mobilizar amigos ou comprar grandes volumes. Combine endereço e horário de entrega para evitar deslocamentos desnecessários."
      },
      {
        title: "Doe alimentos e materiais em boas condições",
        text: "Prefira alimentos com embalagem original intacta, identificação e validade adequada. Confirme a espécie, a faixa etária e as necessidades alimentares dos animais antes da compra. Toalhas, mantas lavadas, potes e caixas de transporte em bom estado também podem ser úteis, conforme a orientação da equipe. Separe materiais de limpeza dos alimentos e verifique se a organização aceita os itens antes de enviá-los."
      },
      {
        title: "Organize uma contribuição financeira que caiba no orçamento",
        text: "Despesas com alimentação, higiene e atendimento veterinário continuam mesmo nos meses em que há menos campanhas. Defina um valor que possa oferecer com tranquilidade e confirme os dados do destinatário em um canal oficial antes de transferir. Guarde o comprovante e acompanhe as informações de prestação de contas disponibilizadas pela entidade. Uma contribuição recorrente facilita o planejamento de despesas quando a organização oferece essa modalidade."
      },
      {
        title: "Monte uma campanha de arrecadação organizada",
        text: "Convide colegas de trabalho, familiares ou vizinhos para participar. Defina com a ONG uma lista de prioridades, um prazo e um ponto de coleta. Mantenha registro das quantidades recebidas, confira as condições dos produtos e combine o transporte. Ao concluir a entrega, informe aos participantes o resultado real da campanha, respeitando a privacidade das pessoas envolvidas."
      },
      {
        title: "Ofereça seu tempo e suas habilidades",
        text: "Voluntariado pode incluir fotografar animais para adoção, organizar materiais, ajudar com transporte previamente combinado ou apoiar atividades administrativas. Pessoas com experiência em comunicação, design ou organização também podem contribuir à distância. Pergunte quais atividades estão disponíveis, quais orientações são necessárias e quais horários a equipe consegue acompanhar. Assuma compromissos compatíveis com sua rotina."
      },
      {
        title: "Divulgue animais que aguardam uma família",
        text: "Compartilhe perfis oficiais com informações atualizadas sobre idade, personalidade, necessidades e processo de adoção. Evite prometer que um animal é adequado a qualquer família ou publicar contatos particulares sem autorização. Encaminhe interessados à equipe responsável pela adoção. Ao compartilhar campanhas de arrecadação, confirme que elas continuam ativas e que os dados de pagamento correspondem à entidade."
      },
      {
        title: "Avalie a possibilidade de oferecer um lar temporário",
        text: "Se sua casa tem espaço seguro e sua rotina permite, converse com a organização sobre acolhimento temporário. Esclareça duração prevista, alimentação, despesas veterinárias, transporte e acompanhamento. Considere a convivência com outros pets e as regras da moradia. Um acordo claro ajuda a proteger o animal e torna o compromisso viável para a família acolhedora."
      },
      {
        title: "Transforme a solidariedade em um hábito",
        text: "Escolha uma frequência realista para colaborar. Você pode organizar uma pequena coleta trimestral, apoiar uma campanha por mês ou reservar algumas horas para voluntariado. Anote os compromissos no calendário e revise suas possibilidades periodicamente. Compartilhar orientações de adoção responsável e incentivar vizinhos a manter seus próprios animais seguros também fortalece a proteção animal na comunidade."
      }
    ],
    closing: "Para começar, escolha uma ação que você consiga realizar nesta semana. Conheça os canais de doação e adoção da Focinhos Felizes e consulte as prioridades da equipe. Cada contribuição responsável ajuda a construir uma rede de cuidado para cães e gatos. Com participação regular da comunidade, a solidariedade pode continuar muito além das festas de fim de ano. Imagem ilustrativa gerada por inteligência artificial."
  },
  {
    title: "Fogos de artifício e pets: 10 passos para proteger cães e gatos nas festas de fim de ano",
    subtitle: "Prepare a casa antes do Réveillon e ajude seu animal a enfrentar os estampidos com mais segurança.",
    category: "Bem-estar animal",
    summary: "Confira um guia de prevenção de fugas, manejo do medo e preparação de cães e gatos para os fogos de Natal e Ano-Novo.",
    image: "/assets/blog-fogos-pets-2026-12-22.png",
    content: "As celebrações de fim de ano podem ser momentos de alegria para as famílias, mas os estampidos e clarões dos fogos de artifício podem assustar cães e gatos. Para um animal resgatado, que ainda está conhecendo seu novo lar, essas mudanças também podem representar uma experiência difícil. A preparação antecipada ajuda a reduzir riscos e a oferecer conforto.",
    body: [
      "Cada animal manifesta medo de maneira diferente. Alguns se escondem, outros procuram companhia, tremem ou tentam escapar. Observe como seu companheiro reage aos ruídos e adapte o ambiente às necessidades dele. O objetivo é oferecer segurança física e permitir que o animal encontre um lugar onde se sinta protegido.",
      "O Conselho Federal de Medicina Veterinária (CFMV) recomenda medidas preventivas e a preferência por celebrações sem estampidos. A organização britânica de proteção animal RSPCA também orienta preparar refúgios familiares e procurar aconselhamento veterinário quando o medo é intenso. Confira como colocar essas orientações em prática antes das festas."
    ],
    steps: [
      {
        title: "Comece o planejamento antes da festa",
        text: "Converse com todos os moradores sobre os horários das comemorações e defina quem ficará responsável pelos animais. Se houver visitas, explique que portas e portões precisam permanecer fechados. Organize água, alimentação e locais de descanso antes de receber os convidados."
      },
      {
        title: "Confira telas, portões e identificação",
        text: "Verifique a fixação das telas de proteção, o funcionamento das fechaduras e a existência de possíveis frestas. Mantenha uma foto atual do animal e confira os dados de contato da plaquinha e do cadastro do microchip, quando houver. Essas informações ajudam na localização caso ocorra uma fuga."
      },
      {
        title: "Escolha um refúgio confortável",
        text: "Identifique um cômodo interno onde o animal já goste de descansar. Ofereça uma cama, mantas e objetos familiares. Gatos podem preferir uma caixa aberta, um esconderijo ou uma prateleira segura. Deixe água disponível e permita que o animal escolha onde permanecer."
      },
      {
        title: "Reduza a exposição ao barulho e aos clarões",
        text: "Feche cortinas e acessos externos antes dos fogos, mantendo ventilação e temperatura confortáveis, especialmente no calor de Manaus. Música familiar ou televisão em volume moderado podem ajudar a suavizar os ruídos. Evite acrescentar sons muito altos ao ambiente."
      },
      {
        title: "Antecipe os passeios",
        text: "Organize a saída do cão em um horário tranquilo, antes das comemorações, com guia e equipamento bem ajustado. Mantenha os gatos dentro de casa. Se o cão precisar sair mais tarde para fazer suas necessidades, espere um momento de menor barulho e acompanhe-o de perto."
      },
      {
        title: "Respeite a forma como o pet procura segurança",
        text: "Se ele escolher ficar ao seu lado, ofereça companhia tranquila. Se preferir se esconder, deixe que permaneça no refúgio. Evite tirar o gato à força de seu esconderijo, repreender vocalizações ou restringir os movimentos do animal com correntes."
      },
      {
        title: "Organize os cuidados se precisar viajar",
        text: "Combine previamente com uma pessoa de confiança ou hospedagem especializada os horários de alimentação, supervisão e higiene. Informe os hábitos do animal, suas reações ao barulho e os contatos do veterinário. Verifique se o local possui proteção contra fugas e experiência com animais medrosos."
      },
      {
        title: "Converse com o veterinário sobre medo intenso",
        text: "Se o animal já tentou fugir, se machucou ou apresentou pânico em outras festas, agende uma avaliação antes do Réveillon. Um plano individual pode incluir acompanhamento comportamental e tratamento prescrito pelo profissional. Evite administrar calmantes ou medicamentos por conta própria."
      },
      {
        title: "Observe o comportamento após os fogos",
        text: "Quando o ambiente voltar a ficar tranquilo, deixe o animal retomar suas atividades no próprio ritmo. Verifique se houve ferimentos e observe possíveis alterações persistentes de comportamento. Dificuldade para respirar, colapso ou lesões exigem atendimento veterinário imediato."
      },
      {
        title: "Incentive celebrações que respeitem os animais",
        text: "Converse com familiares, vizinhos e amigos sobre alternativas de comemoração com menos ruído. Quem apoia a causa animal também pode colaborar com lares temporários e organizações de resgate, perguntando antecipadamente quais recursos são necessários durante as festas."
      }
    ],
    closing: "Ainda hoje, reserve alguns minutos para conferir a identificação do seu companheiro, preparar seu lugar de descanso e combinar os cuidados com a família. Uma festa planejada com responsabilidade pode ser mais tranquila para todos. A Focinhos Felizes deseja que cada cão e gato tenha um fim de ano acolhedor, seguro e cercado de cuidado. Imagem ilustrativa gerada por inteligência artificial."
  },
  {
    title: "Antes de adotar um cão ou gato: 12 perguntas para uma decisão responsável",
    subtitle: "Refletir sobre rotina, custos e compromisso ajuda a encontrar um companheiro compatível e reduz o risco de devolução.",
    category: "Adoção responsável",
    summary: "Confira 12 perguntas essenciais para avaliar tempo, orçamento, moradia e perfil familiar antes de adotar um cão ou gato.",
    image: "/assets/blog-perguntas-antes-adocao-2026-09-03.png",
    content: "A adoção transforma a vida de um animal, mas também muda a rotina de quem o recebe. Antes de escolher pela aparência ou pela emoção do primeiro encontro, vale conversar com todas as pessoas da casa e avaliar, com honestidade, se a família está preparada para um compromisso que pode durar muitos anos.",
    body: [
      "Não existe família perfeita, mas existe decisão bem informada. Alimentação, cuidados veterinários, adaptação da casa, passeios, limpeza e companhia passam a fazer parte do cotidiano. Quando essas responsabilidades são discutidas antes da chegada, o vínculo começa com expectativas mais realistas.",
      "As perguntas abaixo não servem para desestimular a adoção. Elas ajudam a identificar o tipo de animal mais compatível com a rotina disponível e mostram quais preparativos devem ser feitos. Leve as respostas para a conversa com a ONG: o histórico conhecido do animal pode orientar uma escolha mais segura para todos."
    ],
    steps: [
      {
        title: "Todos na casa concordam com a adoção?",
        text: "Converse com adultos, crianças e outras pessoas que participam da rotina. Definam quem será o responsável legal e quem cuidará de alimentação, limpeza, passeios e consultas. Um animal não deve chegar como surpresa, pois a convivência depende do compromisso coletivo."
      },
      {
        title: "Quanto tempo posso oferecer todos os dias?",
        text: "Considere horários de trabalho, deslocamentos, estudos e viagens. Filhotes exigem supervisão e educação frequentes; adultos e idosos também precisam de companhia, atividade e cuidados. Avalie quem atenderá o pet quando a rotina mudar ou o responsável principal estiver ausente."
      },
      {
        title: "Meu orçamento comporta os custos contínuos?",
        text: "Some alimentação adequada, vacinas, vermifugação, antiparasitários, consultas, exames, higiene e acessórios. Reserve também um valor para emergências. A taxa de adoção, quando existe, representa apenas uma pequena parte do custo ao longo da vida."
      },
      {
        title: "A moradia é segura e permite animais?",
        text: "Confirme regras do imóvel ou condomínio e avalie janelas, sacadas, portões, muros e rotas de fuga. Gatos precisam de telas de proteção; cães necessitam de barreiras firmes e local protegido do sol e da chuva. Espaço grande não substitui interação e atividade."
      },
      {
        title: "Qual nível de energia combina com minha rotina?",
        text: "Um animal muito ativo pode sofrer em uma casa sem tempo para passeios e brincadeiras, enquanto um pet tranquilo pode não acompanhar uma rotina intensa. Pergunte à ONG sobre comportamento observado, necessidades de exercício e capacidade de permanecer sozinho."
      },
      {
        title: "Estou preparado para o período de adaptação?",
        text: "Nos primeiros dias podem ocorrer medo, vocalização, xixi fora do lugar, pouco apetite ou dificuldade para dormir. Mudanças devem ser graduais. Paciência, rotina previsível e orientação profissional ajudam mais do que punições ou expectativas de comportamento perfeito."
      },
      {
        title: "Como será a convivência com crianças e outros animais?",
        text: "Informe à ONG idade e comportamento de todos os moradores e pets. Planeje apresentações graduais, supervisione interações com crianças e mantenha recursos separados no início. Compatibilidade deve ser avaliada pelo perfil individual, não apenas por espécie, raça ou porte."
      },
      {
        title: "Consigo cuidar do animal quando ele envelhecer?",
        text: "Com o passar dos anos, podem surgir consultas mais frequentes, medicamentos, adaptações de mobilidade e mudanças na alimentação. A adoção inclui todas as fases da vida. Pense se a família poderá oferecer conforto e acompanhamento mesmo quando as necessidades aumentarem."
      },
      {
        title: "O que farei em viagens, mudanças ou separações?",
        text: "Defina uma rede de apoio confiável e inclua o animal nos planos de longo prazo. Mudança de cidade, nascimento de filhos ou alteração de relacionamento não elimina a responsabilidade assumida. Hospedagem, transporte e documentação também precisam entrar no planejamento."
      },
      {
        title: "Busco um animal real ou uma expectativa idealizada?",
        text: "Cor, tamanho ou semelhança com determinada raça não garantem personalidade. Conheça o pet, escute quem cuidou dele e aceite que haverá aprendizagem dos dois lados. Fotos despertam interesse, mas comportamento e necessidades devem orientar a decisão."
      },
      {
        title: "Tenho disposição para educar sem violência?",
        text: "Comportamentos desejados são construídos com manejo do ambiente, repetição e reforço positivo. Gritos, intimidação e castigos causam medo e podem piorar problemas. Quando houver dificuldade, procure veterinário e profissional de comportamento que trabalhe com métodos respeitosos."
      },
      {
        title: "Estou disposto a manter contato e pedir ajuda?",
        text: "Leia o termo de adoção, esclareça dúvidas e atualize identificação e contatos. Muitas ONGs orientam o período inicial e precisam saber cedo quando surge uma dificuldade. Pedir ajuda antes que o problema cresça protege o animal e fortalece a adoção."
      }
    ],
    closing: "Se alguma resposta ainda estiver indefinida, transforme-a em preparação: faça um orçamento, instale telas, organize uma rede de apoio e converse com a ONG. Esperar o momento adequado também é uma atitude responsável. Quando a decisão estiver madura, procure um animal cujo perfil combine com a vida real da família e ofereça tempo para que a confiança seja construída."
  },
  {
    title: "Como apresentar um novo pet aos animais da casa: passo a passo para uma adaptação segura",
    subtitle: "Uma aproximação gradual, com espaços separados e respeito aos sinais de cada animal, ajuda a construir uma convivência tranquila.",
    category: "Comportamento e adaptação",
    summary: "Veja como preparar a casa e conduzir o primeiro contato entre cães e gatos com segurança, paciência e associações positivas.",
    image: "/assets/blog-adaptacao-entre-pets-2026-08-20.png",
    content: "A chegada de um novo cão ou gato muda cheiros, espaços e rotinas. Mesmo animais sociáveis podem precisar de tempo para entender essa novidade. Uma apresentação gradual reduz o estresse, previne conflitos e permite que cada pet avance no próprio ritmo.",
    body: [
      "A adaptação não deve ser medida pela rapidez com que os animais ficam juntos. O verdadeiro objetivo é criar segurança e previsibilidade. Alguns pets relaxam em poucos dias; outros precisam de semanas. Idade, saúde, experiências anteriores, nível de energia e comportamento influenciam esse processo.",
      "Antes da adoção, converse com a ONG sobre o perfil do novo animal e descreva com sinceridade os pets que já vivem na casa. Compatibilidade não significa personalidades idênticas: significa ter condições de manejar diferenças, oferecer recursos suficientes e supervisionar os encontros."
    ],
    steps: [
      {
        title: "Prepare um cômodo exclusivo para o recém-chegado",
        text: "Organize um espaço tranquilo com água, alimento, cama, brinquedos e, para gatos, caixa de areia e esconderijos. Esse será o ponto seguro do novo pet nos primeiros dias. Não permita que os outros animais invadam o local enquanto ele ainda estiver se ambientando."
      },
      {
        title: "Mantenha rotina e recursos separados",
        text: "Ofereça potes, camas, brinquedos e locais de descanso suficientes para evitar competição. Caixas de areia devem ficar distribuídas em pontos acessíveis e tranquilos. Preserve horários de alimentação, passeios e atenção dos animais residentes para reduzir insegurança."
      },
      {
        title: "Comece pela troca de cheiros",
        text: "Antes do contato visual, troque mantas ou panos usados pelos animais e permita que explorem os ambientes separadamente. Associe o cheiro do outro a petiscos, brincadeiras ou carinho, sem forçar aproximação. Cheirar e se afastar é uma resposta normal."
      },
      {
        title: "Faça o primeiro contato visual com uma barreira",
        text: "Use portão infantil, tela ou porta entreaberta com proteção para que os pets se vejam sem alcançar um ao outro. Mantenha distância confortável e sessões curtas. Em encontros entre cão e gato, deixe o gato escolher onde ficar e garanta rotas de fuga e locais altos."
      },
      {
        title: "Observe a linguagem corporal",
        text: "Corpo relaxado, curiosidade e capacidade de desviar a atenção indicam que a sessão pode continuar. Rigidez, olhar fixo, perseguição, rosnados persistentes, orelhas muito baixas ou tentativa de esconder-se mostram que é hora de aumentar a distância e encerrar com calma."
      },
      {
        title: "Reforce comportamentos tranquilos",
        text: "Recompense quando os animais observarem um ao outro sem avançar, responderem ao chamado ou relaxarem no mesmo ambiente. Não puna rosnados ou assopros: esses sinais comunicam desconforto. A punição pode aumentar medo e retirar avisos importantes antes de um conflito."
      },
      {
        title: "Avance para encontros supervisionados",
        text: "Quando ambos estiverem confortáveis com a barreira, faça encontros curtos no mesmo espaço. Mantenha o cão com guia frouxa no início, sem puxar nem permitir perseguição. Nunca segure o gato para aproximá-lo. Termine a sessão enquanto todos ainda estão calmos."
      },
      {
        title: "Aumente o tempo de convivência aos poucos",
        text: "Amplie a duração somente após várias experiências tranquilas. Continue separando os animais quando ninguém puder supervisionar. O acesso livre à casa deve acontecer gradualmente, e cada pet precisa conservar locais onde possa descansar sem ser incomodado."
      },
      {
        title: "Procure ajuda diante de sinais persistentes",
        text: "Interrompa contatos diretos se houver brigas, perseguição intensa, recusa prolongada de alimento, eliminação fora do lugar ou medo constante. Uma avaliação veterinária descarta dor e outros problemas de saúde; um profissional de comportamento pode criar um plano individualizado."
      }
    ],
    closing: "Paciência é parte do cuidado. Evite expectativas de amizade imediata e comemore avanços pequenos, como comer perto da barreira ou descansar no mesmo cômodo. Com ambiente bem organizado, supervisão e respeito aos limites, muitos cães e gatos aprendem a compartilhar a casa com segurança. Adotantes também podem manter contato com a ONG durante a adaptação para receber orientações sobre o histórico e as necessidades do novo companheiro."
  },
  {
    title: "Como evitar fugas de cães e gatos: 10 passos para manter seu pet seguro",
    subtitle: "Telas, identificação e uma rotina preventiva reduzem riscos dentro e fora de casa.",
    category: "Segurança animal",
    summary: "Aprenda a prevenir fugas de cães e gatos com um checklist prático para portas, janelas, passeios, transporte, identificação e situações de emergência.",
    image: "/assets/blog-prevencao-fugas-2026-08-18.png",
    content: "Uma porta aberta por poucos segundos, uma tela danificada ou um susto durante o passeio podem ser suficientes para um animal se perder. Prevenir fugas exige atenção ao ambiente, identificação atualizada e hábitos consistentes de toda a família.",
    body: [
      "Cães e gatos podem tentar sair por curiosidade, medo, instinto reprodutivo, ansiedade ou falta de adaptação. Fogos, tempestades, mudanças de casa e a chegada de visitas também aumentam o risco. Mesmo animais tranquilos podem reagir de forma inesperada quando se assustam.",
      "A prevenção funciona melhor quando combina barreiras físicas, supervisão e identificação. O objetivo não é limitar o bem-estar do animal, mas permitir que ele explore, brinque e descanse em um espaço protegido. O checklist abaixo ajuda tutores, adotantes e lares temporários a revisar os pontos mais importantes."
    ],
    steps: [
      {
        title: "Revise portas, portões e rotas de saída",
        text: "Observe a casa na altura do animal e procure frestas, portões que não travam, muros baixos e portas que ficam abertas durante entregas ou visitas. Instale trincos firmes e combine com a família que uma barreira só deve ser aberta depois que a outra estiver fechada."
      },
      {
        title: "Instale telas resistentes em janelas e varandas",
        text: "Gatos precisam de telas de proteção em todas as janelas, basculantes, sacadas e áreas de serviço acessíveis. Verifique fixação, tensão e desgaste com frequência. Mosquiteiros comuns não substituem redes próprias para proteção animal."
      },
      {
        title: "Mantenha identificação visível e atualizada",
        text: "Use coleira adequada com plaquinha contendo nome do animal e um telefone atualizado. Em gatos, prefira modelos com fecho de segurança. A identificação não evita a fuga, mas aumenta muito a chance de contato rápido caso alguém encontre o pet."
      },
      {
        title: "Considere a microchipagem",
        text: "O microchip oferece uma identificação permanente, lida por equipamento específico em clínicas e órgãos participantes. Mantenha os dados do responsável atualizados no cadastro e entenda que ele complementa, mas não substitui, a plaquinha visível."
      },
      {
        title: "Use guia e equipamento compatíveis nos passeios",
        text: "Escolha peitoral ou coleira ajustados ao corpo do cão, sem folgas que permitam escapar ao recuar. Para animais medrosos, o veterinário ou profissional de comportamento pode orientar uma combinação mais segura. Nunca solte o animal em vias públicas ou áreas sem fechamento confiável."
      },
      {
        title: "Transporte sempre em caixa apropriada",
        text: "Gatos e cães pequenos devem sair em caixa de transporte íntegra e bem fechada. Prenda a caixa com o cinto quando possível e confirme as travas antes de abrir o carro. Para cães maiores, use dispositivo de retenção próprio e coloque a guia antes de abrir a porta."
      },
      {
        title: "Prepare a casa para visitas e prestadores de serviço",
        text: "Antes de abrir portões para entregas, manutenção ou mudanças, acomode o animal em um cômodo seguro com água, ventilação e itens familiares. Avise quem entra na casa e coloque um lembrete discreto próximo à porta quando houver risco de fuga."
      },
      {
        title: "Reduza gatilhos de medo e ansiedade",
        text: "Em dias de fogos ou tempestades, mantenha o pet dentro de casa, feche acessos, ofereça esconderijos e use som ambiente suave. Não force contato. Se as reações forem intensas ou frequentes, procure orientação veterinária com antecedência e não ofereça medicamentos por conta própria."
      },
      {
        title: "Organize rotina, atividade e adaptação",
        text: "Passeios seguros, brincadeiras, enriquecimento ambiental e horários previsíveis ajudam a reduzir tédio e tentativas de saída. Após uma adoção ou mudança, dê tempo para o animal reconhecer o novo espaço e reforce os cuidados nas primeiras semanas."
      },
      {
        title: "Tenha um plano para agir rapidamente",
        text: "Guarde fotos recentes e nítidas, número do microchip, características marcantes e contatos de clínicas e protetores da região. Se houver fuga, procure primeiro nas proximidades, avise vizinhos, divulgue informações objetivas e registre o desaparecimento nos canais locais adequados."
      }
    ],
    closing: "A segurança de cães e gatos depende de pequenas decisões repetidas todos os dias. Faça uma vistoria mensal nas telas, travas, coleiras e caixas de transporte, atualize os contatos de identificação e envolva toda a família no mesmo protocolo. Quem adota também pode pedir à ONG orientações específicas sobre o comportamento e o período de adaptação do novo companheiro."
  },
  {
    title: "Adoção de cães e gatos idosos: como oferecer conforto, rotina e uma nova chance",
    subtitle: "Animais mais velhos também esperam por família e podem se adaptar muito bem quando recebem cuidado adequado.",
    category: "Adoção responsável",
    summary: "Entenda os principais cuidados ao adotar cães e gatos idosos, da avaliação veterinária à adaptação da casa e da rotina.",
    image: "/assets/blog-adocao-idosos-2026-08-11.png",
    content: "Adotar um cão ou gato idoso é escolher uma forma muito concreta de cuidado. Animais mais velhos costumam ser tranquilos, gratos pela rotina e capazes de criar vínculos fortes, mas precisam de atenção especial com saúde, conforto e adaptação.",
    body: [
      "Muitos animais idosos passam mais tempo esperando por adoção porque as pessoas imaginam que apenas filhotes se adaptam bem. Na prática, cães e gatos mais velhos podem ser excelentes companheiros, especialmente para famílias que buscam uma rotina mais calma, previsível e afetiva.",
      "A adoção de um animal idoso exige compromisso, mas não deve ser vista como um problema. Com avaliação veterinária, pequenas adaptações na casa e respeito ao ritmo do animal, essa chegada pode ser segura e muito significativa para todos."
    ],
    steps: [
      {
        title: "Converse com a ONG sobre o histórico do animal",
        text: "Pergunte sobre comportamento, saúde, alimentação, rotina, medicações, exames já feitos, relação com outros animais e nível de energia. Quanto mais informações a família tiver antes da adoção, mais fácil será preparar um ambiente compatível."
      },
      {
        title: "Faça uma avaliação veterinária inicial",
        text: "A consulta ajuda a verificar peso, dentes, pele, visão, audição, articulações, vacinas, vermifugação e possíveis exames de rotina. Animais idosos podem precisar de acompanhamento mais próximo, mas prevenção bem organizada evita sofrimento e decisões tardias."
      },
      {
        title: "Adapte a casa para conforto e mobilidade",
        text: "Use caminhas baixas, mantas laváveis, potes em local acessível e tapetes antiderrapantes em pisos lisos. Se o animal tem dificuldade para subir em sofá, cama ou carro, rampas e degraus baixos reduzem esforço e risco de queda."
      },
      {
        title: "Mantenha uma rotina previsível",
        text: "Horários parecidos para alimentação, passeio, descanso e higiene dão segurança. Animais idosos se beneficiam de estabilidade, principalmente quando passaram por abandono, mudança de lar ou períodos de abrigo."
      },
      {
        title: "Ajuste exercícios ao ritmo do animal",
        text: "Passeios curtos, cheiros no caminho, brincadeiras leves e interação tranquila costumam ser melhores do que atividades intensas. O objetivo é manter movimento e estímulo sem causar dor, exaustão ou ansiedade."
      },
      {
        title: "Observe sinais sutis de dor ou desconforto",
        text: "Mudanças no apetite, dificuldade para levantar, isolamento, irritação, lambedura excessiva, mancar, evitar escadas ou dormir mais do que o normal merecem atenção. Animais nem sempre demonstram dor de forma evidente."
      },
      {
        title: "Cuide da alimentação com orientação profissional",
        text: "A dieta pode precisar de ajustes conforme idade, peso, dentes, rins, alergias ou doenças crônicas. Evite trocar ração ou oferecer suplementos sem orientação, porque animais idosos podem ser mais sensíveis a mudanças bruscas."
      },
      {
        title: "Respeite o tempo de vínculo",
        text: "Alguns idosos se aproximam rápido; outros precisam observar a casa antes de confiar. Dê espaço, fale com calma e evite excesso de visitas no início. Segurança emocional também faz parte da adoção responsável."
      },
      {
        title: "Planeje custos e acompanhamento contínuo",
        text: "Adoção de idoso pode envolver consultas mais frequentes, exames e medicamentos. Isso não diminui o valor da adoção; apenas torna o planejamento mais honesto. Com organização, a família oferece cuidado digno e evita abandono secundário."
      }
    ],
    closing: "Animais idosos não precisam de pena: precisam de oportunidade, rotina e cuidado. Ao abrir espaço para um cão ou gato mais velho, a família oferece dignidade a quem ainda tem muito afeto para viver e compartilhar."
  },
  {
    title: "Vacinação e vermifugação: cuidados essenciais antes e depois da adoção",
    subtitle: "Prevenção organizada protege o animal, a família e outros cães e gatos da casa.",
    category: "Saúde preventiva",
    summary: "Entenda como organizar carteira de vacinação, vermifugação, antipulgas e acompanhamento veterinário para cães e gatos adotados.",
    image: "/assets/blog-vacinacao-vermifugacao-2026-07-23.png",
    content: "Vacinação, vermifugação e controle de parasitas fazem parte da base de uma adoção responsável. Esses cuidados ajudam a proteger cães e gatos contra doenças, reduzem riscos para outros animais da casa e dão mais segurança para a adaptação.",
    body: [
      "Quando um animal é resgatado, nem sempre existe histórico completo de saúde. Ele pode ter passado por rua, abrigo, lar temporário, contato com outros animais ou períodos sem acompanhamento veterinário. Por isso, a prevenção precisa ser organizada desde o início, sem depender apenas de aparência saudável.",
      "A carteira de vacinação, a vermifugação, o controle de pulgas e carrapatos e as consultas de rotina ajudam a construir um plano real de cuidado. Para adotantes, isso evita dúvidas e atrasos. Para ONGs, facilita acompanhamento e reduz devoluções motivadas por problemas que poderiam ser orientados previamente."
    ],
    steps: [
      {
        title: "Comece com uma avaliação veterinária",
        text: "Antes de aplicar vacinas ou medicamentos por conta própria, leve o animal para avaliação. O veterinário verifica idade aproximada, peso, temperatura, hidratação, mucosas, pele, fezes, histórico disponível e sinais de doença. Esse primeiro check-up define o que pode ser feito com segurança."
      },
      {
        title: "Organize a carteira de vacinação",
        text: "Cães e gatos precisam de protocolos diferentes, definidos por idade, região, risco de exposição e histórico. Guarde a carteira física ou digital e anote datas de reforço. Vacina atrasada não deve ser ignorada: peça orientação para regularizar sem pular etapas importantes."
      },
      {
        title: "Respeite o intervalo entre doses",
        text: "Filhotes geralmente precisam de uma sequência de doses para desenvolver proteção adequada. Adultos sem histórico também podem precisar reiniciar ou atualizar protocolo. O intervalo correto é parte do tratamento preventivo; antecipar ou atrasar demais pode comprometer a proteção."
      },
      {
        title: "Faça vermifugação com dose correta",
        text: "Vermífugo deve considerar peso, idade, espécie e condição clínica. Dose errada pode não funcionar ou causar efeitos indesejados. Em animais recém-resgatados, o veterinário pode pedir exame de fezes ou indicar repetição em datas específicas."
      },
      {
        title: "Controle pulgas, carrapatos e ácaros",
        text: "Parasitas causam coceira, feridas, anemia e podem transmitir doenças. O controle precisa incluir o animal e o ambiente: caminhas, mantas, frestas, quintal e locais de descanso. Use apenas produtos indicados para a espécie; alguns produtos seguros para cães são perigosos para gatos."
      },
      {
        title: "Mantenha quarentena quando houver outros animais",
        text: "Se já existem cães ou gatos na casa, faça uma adaptação gradual. Até avaliação veterinária e orientação sobre vacinas e parasitas, mantenha o recém-chegado separado, com potes, caixa de areia ou caminha próprios. Isso protege todos e reduz estresse."
      },
      {
        title: "Observe reações e sinais de alerta",
        text: "Após vacinas ou medicamentos, algum cansaço leve pode acontecer, mas sinais como inchaço intenso, vômitos repetidos, dificuldade para respirar, prostração forte, diarreia persistente ou piora rápida exigem contato imediato com o veterinário."
      },
      {
        title: "Planeje os reforços como parte da adoção",
        text: "Adoção responsável continua depois da chegada. Coloque lembretes para reforços, consultas, antiparasitários e exames. Quando a família assume esse calendário, o animal fica protegido e a ONG consegue acompanhar melhor o sucesso da adoção."
      }
    ],
    closing: "Prevenção é uma forma concreta de cuidado. Com orientação veterinária, registros organizados e rotina de acompanhamento, cães e gatos adotados têm mais chance de viver com saúde, segurança e estabilidade na nova família."
  },
  {
    title: "Enriquecimento ambiental: como reduzir estresse e melhorar a vida de cães e gatos",
    subtitle: "Brincadeiras simples, rotina previsível e desafios seguros ajudam animais resgatados a ganhar confiança.",
    category: "Bem-estar animal",
    summary: "Veja como preparar atividades de baixo custo para cães e gatos, especialmente em adoção, lar temporário ou adaptação depois do resgate.",
    image: "/assets/blog-enriquecimento-ambiental-2026-07-21.png",
    content: "Enriquecimento ambiental é o conjunto de cuidados que torna a rotina do animal mais interessante, segura e parecida com suas necessidades naturais. Para cães e gatos resgatados, isso pode reduzir ansiedade, melhorar a adaptação e evitar comportamentos ligados ao tédio ou ao medo.",
    body: [
      "Muitos animais chegam ao lar temporário ou à nova família depois de experiências difíceis: rua, abandono, barulho, fome, disputa por espaço ou longos períodos sem previsibilidade. Nesses casos, carinho é importante, mas não basta. O animal também precisa de ambiente organizado, estímulos adequados e tempo para entender que está seguro.",
      "O enriquecimento ambiental não precisa ser caro. Caixas de papelão, brinquedos simples, passeios bem conduzidos, cheiros diferentes, arranhadores, comedouros interativos e pequenas rotinas já fazem diferença. O ponto principal é oferecer escolhas e atividades sem forçar contato, exposição ou agitação excessiva."
    ],
    steps: [
      {
        title: "Comece pela segurança do ambiente",
        text: "Antes de oferecer brinquedos ou desafios, retire fios soltos, produtos de limpeza, objetos pequenos, plantas tóxicas e qualquer item que possa ser engolido. Para gatos, janelas teladas são prioridade. Para cães, portões, guias e áreas de descanso precisam estar bem definidos."
      },
      {
        title: "Crie uma rotina previsível",
        text: "Horários parecidos para alimentação, descanso, passeio, limpeza e brincadeiras ajudam o animal a relaxar. Animais resgatados costumam se beneficiar de repetição, porque a previsibilidade mostra que comida, atenção e descanso não são eventos incertos."
      },
      {
        title: "Ofereça alimentação com desafio leve",
        text: "Tapetes de farejar, brinquedos recheáveis e ração escondida em pequenas porções estimulam o olfato e a concentração. Comece fácil para não gerar frustração. O objetivo é ocupar a mente do animal, não criar competição ou estresse."
      },
      {
        title: "Use cheiros e exploração controlada",
        text: "Cães podem explorar cheiros durante passeios tranquilos, sem pressa. Gatos podem investigar caixas, túneis, mantas e objetos novos em ambiente seguro. O olfato é uma forma poderosa de enriquecimento, especialmente para animais medrosos ou com energia acumulada."
      },
      {
        title: "Monte pontos de descanso protegidos",
        text: "Todo animal precisa de um local onde possa ficar sem ser incomodado. Caminhas em cantos calmos, caixas para gatos, mantas laváveis e espaços longe de barulho ajudam na recuperação emocional. Crianças e visitas devem ser orientadas a respeitar esse refúgio."
      },
      {
        title: "Adapte atividades para a espécie e personalidade",
        text: "Gatos costumam gostar de altura, arranhadores, esconderijos e brincadeiras de caça com varinhas. Cães podem preferir farejar, roer itens seguros, treinar comandos simples ou passear. O que funciona para um animal pode não funcionar para outro."
      },
      {
        title: "Evite excesso de estímulo",
        text: "Brincadeira demais, visitas frequentes, barulho e tentativa constante de interação podem aumentar ansiedade. Observe sinais como bocejos repetidos, tentativa de se esconder, rosnado, pupilas dilatadas, ofegância ou agitação. Pausas fazem parte do cuidado."
      },
      {
        title: "Registre o que ajuda na adaptação",
        text: "Anote quais brinquedos, horários, alimentos e atividades deixam o animal mais tranquilo. Essas informações ajudam a ONG, o lar temporário e a futura família a manter uma rotina compatível com a personalidade do cão ou gato."
      }
    ],
    closing: "Enriquecimento ambiental é bem-estar colocado em prática. Com segurança, observação e criatividade, é possível transformar a rotina de cães e gatos resgatados em uma experiência mais calma, saudável e preparada para a adoção responsável."
  },
  {
    title: "Lar temporário para cães e gatos: como ajudar mesmo sem adotar agora",
    subtitle: "Abrir a casa por um período combinado pode salvar vidas e liberar espaço para novos resgates.",
    category: "Voluntariado",
    summary: "Entenda o que é lar temporário, como preparar a casa e quais cuidados tornam essa ajuda mais segura para animais resgatados.",
    image: "/assets/blog-lar-temporario-2026-07-17.png",
    content: "O lar temporário é uma das formas mais importantes de ajudar uma ONG de proteção animal. Ele oferece abrigo, rotina e cuidado enquanto o cão ou gato se recupera, aguarda adoção ou precisa sair de uma situação de risco.",
    body: [
      "Nem toda pessoa pode adotar de forma definitiva, mas muitas conseguem ajudar por alguns dias, semanas ou meses. Esse período pode ser decisivo para um animal resgatado que precisa ganhar peso, se recuperar de estresse, terminar tratamento, aprender a confiar ou simplesmente esperar uma família responsável.",
      "Para a ONG, cada lar temporário amplia a capacidade de resgate sem depender apenas de abrigos cheios. Para o animal, significa sair de um ambiente inseguro e viver uma rotina mais próxima da vida em família, com observação diária e cuidados individualizados."
    ],
    steps: [
      {
        title: "Entenda o compromisso antes de aceitar",
        text: "Lar temporário não é adoção definitiva, mas exige responsabilidade. Combine com a ONG o prazo previsto, quem fornece ração, medicamentos, transporte, atendimento veterinário e como será feita a divulgação para adoção. Tudo precisa estar claro antes da chegada do animal."
      },
      {
        title: "Prepare um espaço separado e seguro",
        text: "Reserve um cômodo ou área tranquila para os primeiros dias. O animal pode chegar assustado, cansado ou sem histórico completo de saúde. Separar de outros pets evita brigas, fugas, estresse e possíveis transmissões até que a adaptação seja feita com segurança."
      },
      {
        title: "Monte um kit básico de acolhimento",
        text: "Tenha potes de água e comida, caminha ou manta lavável, tapete higiênico ou caixa de areia, guia ou caixa de transporte, brinquedos simples e produtos de limpeza adequados. O objetivo é oferecer conforto sem depender de improviso."
      },
      {
        title: "Faça a adaptação sem pressa",
        text: "Nos primeiros dias, evite visitas, excesso de colo, barulho e contato direto com muitos animais. Deixe o resgatado explorar no próprio ritmo. Medo, silêncio, vontade de se esconder ou pouca interação inicial podem ser respostas normais ao estresse."
      },
      {
        title: "Observe comportamento, alimentação e saúde",
        text: "Anote se o animal come bem, bebe água, faz xixi e cocô, dorme, brinca, manca, coça, tosse ou demonstra dor. Essas informações ajudam a ONG e o veterinário a entenderem o estado real do animal fora da rua ou do abrigo."
      },
      {
        title: "Registre fotos e pequenas evoluções",
        text: "Fotos nítidas, vídeos curtos e relatos sobre personalidade ajudam muito na adoção. Conte se o animal é calmo, brincalhão, sociável, independente, medroso, acostumado com crianças ou melhor para uma rotina tranquila. Informação honesta evita devoluções."
      },
      {
        title: "Respeite os critérios de adoção da ONG",
        text: "Mesmo que alguém conhecido se interesse, o encaminhamento deve seguir o processo combinado: entrevista, orientação, termo de adoção e checagem de segurança. O lar temporário ajuda a cuidar, mas a adoção precisa ser responsável e documentada."
      },
      {
        title: "Prepare-se emocionalmente para a despedida",
        text: "Apego acontece, e isso é normal. A despedida pode ser difícil, mas também é o sinal de que o lar temporário cumpriu sua missão. Quando um animal é adotado com segurança, outro pode ocupar aquele espaço e receber a mesma chance."
      }
    ],
    closing: "Ser lar temporário é transformar espaço disponível em proteção concreta. Com organização, comunicação com a ONG e cuidado diário, essa ajuda cria pontes entre o resgate e a adoção definitiva, uma vida por vez."
  },
  {
    title: "Castração responsável: por que ela protege animais, famílias e a comunidade",
    subtitle: "Entenda quando conversar com o veterinário, quais cuidados preparar e como a castração ajuda a reduzir abandono.",
    category: "Saúde preventiva",
    summary: "A castração é uma medida de saúde pública e bem-estar animal que ajuda a prevenir ninhadas não planejadas, abandono e alguns problemas de saúde.",
    image: "/assets/blog-castracao-responsavel-2026-07-14.png",
    content: "A castração responsável é uma das ações mais efetivas para proteger cães e gatos, reduzir ninhadas não planejadas e diminuir o ciclo de abandono. Ela deve ser planejada com orientação veterinária, cuidados antes e depois do procedimento e compromisso da família com a recuperação do animal.",
    body: [
      "Quando uma ONG fala sobre castração, o objetivo não é apenas evitar filhotes. A conversa envolve saúde, segurança, planejamento familiar e responsabilidade coletiva. Cada ninhada não planejada aumenta a pressão sobre lares temporários, protetores, abrigos e famílias que muitas vezes não conseguem cuidar de todos os animais.",
      "A castração também precisa ser tratada com seriedade. Ela é um procedimento veterinário e deve respeitar idade, condição clínica, exames recomendados e recuperação adequada. Com informação correta, tutores e adotantes tomam decisões melhores e os animais passam pelo processo com mais segurança."
    ],
    steps: [
      {
        title: "Entenda a castração como prevenção, não como punição",
        text: "Cães e gatos não precisam cruzar para serem saudáveis ou felizes. A castração é uma ferramenta de prevenção que reduz ninhadas indesejadas e ajuda a evitar que mais animais nasçam sem garantia de lar, cuidado veterinário e alimentação adequada."
      },
      {
        title: "Converse com um veterinário antes de marcar",
        text: "A avaliação profissional define o melhor momento para o procedimento, considerando idade, peso, histórico de saúde, vacinas, vermifugação e possíveis exames. Filhotes, idosos, fêmeas no cio, animais doentes ou recém-resgatados podem precisar de uma preparação específica."
      },
      {
        title: "Organize o pré-operatório com antecedência",
        text: "Siga corretamente as orientações sobre jejum, transporte, documentação e medicamentos. Prepare uma caixa de transporte segura para gatos e uma guia adequada para cães. Evite improvisos no dia, porque estresse e atrasos prejudicam o bem-estar do animal."
      },
      {
        title: "Prepare um espaço calmo para a volta para casa",
        text: "Depois da cirurgia, o animal precisa descansar em local limpo, seco, ventilado e sem acesso a escadas, pulos ou brincadeiras intensas. Separe caminha, água, alimento orientado pelo veterinário e um ambiente onde ele possa se recuperar sem ser incomodado."
      },
      {
        title: "Use roupa cirúrgica ou colar quando indicado",
        text: "Lamber ou morder os pontos pode causar inflamação, abertura da cirurgia e dor. Se o veterinário recomendar roupa cirúrgica ou colar elizabetano, mantenha o uso pelo período indicado, mesmo que o animal pareça incomodado no início."
      },
      {
        title: "Observe sinais de alerta no pós-operatório",
        text: "Procure orientação veterinária se houver sangramento, inchaço intenso, mau cheiro, apatia prolongada, vômitos repetidos, falta de apetite persistente, dor forte ou tentativa constante de mexer nos pontos. A recuperação deve ser acompanhada, não apenas esperada."
      },
      {
        title: "Mantenha o acompanhamento e a retirada de pontos",
        text: "Se houver retorno agendado, compareça. A retirada de pontos, quando necessária, deve ser feita no prazo correto. Esse acompanhamento confirma se a cicatrização está adequada e evita complicações que poderiam ser resolvidas cedo."
      },
      {
        title: "Apoie campanhas de castração e educação",
        text: "Além de castrar o próprio animal, divulgar informação responsável ajuda a comunidade. Campanhas, mutirões e doações para castrações sociais reduzem abandono de forma concreta, especialmente em regiões com muitos animais vulneráveis."
      }
    ],
    closing: "Castração responsável é cuidado individual e impacto coletivo. Quando tutores, adotantes, ONGs e veterinários trabalham juntos, menos animais nascem em situação de risco e mais cães e gatos têm chance de viver com saúde, segurança e dignidade."
  },
  {
    title: "Encontrei um animal abandonado: passo a passo para ajudar com segurança",
    subtitle: "Agir com calma, proteger o animal e acionar apoio correto aumenta as chances de um resgate responsável.",
    category: "Resgate responsável",
    summary: "Saiba o que fazer ao encontrar cão ou gato abandonado, desde a aproximação segura até lar temporário, atendimento veterinário e divulgação.",
    image: "/assets/blog-animal-abandonado-2026-07-07.png",
    content: "Encontrar um cão ou gato abandonado costuma gerar urgência e emoção. A ajuda é importante, mas precisa ser feita com segurança para o animal, para quem está ajudando e para as pessoas ao redor. Um resgate responsável começa com calma, observação e decisões práticas.",
    body: [
      "Animais em situação de rua podem estar assustados, com fome, feridos, perdidos ou simplesmente tentando se proteger. Por isso, a primeira atitude não deve ser correr, gritar ou tentar pegar no colo imediatamente. A aproximação precisa respeitar o estado emocional do animal.",
      "Também é importante entender que resgatar não é apenas tirar o animal da rua. O processo envolve acolhimento, avaliação de saúde, busca por tutor, lar temporário, divulgação responsável e, quando for o caso, adoção com critérios. Quanto melhor esse caminho for organizado, maior a chance de o animal realmente ficar seguro."
    ],
    steps: [
      {
        title: "Observe antes de se aproximar",
        text: "Veja se o animal está em local de risco, como avenida movimentada, estacionamento ou área com outros animais. Observe sinais de medo, agressividade, dor, cansaço ou desorientação. Essa leitura inicial ajuda a decidir se é seguro agir sozinho ou se é melhor chamar apoio."
      },
      {
        title: "Aproxime-se devagar e sem pressionar",
        text: "Fale baixo, evite movimentos bruscos e não tente encurralar o animal. Se tiver alimento ou água, coloque no chão a uma distância segura e espere. Muitos cães e gatos precisam de alguns minutos para entender que a aproximação não é uma ameaça."
      },
      {
        title: "Evite colocar a mão diretamente no animal assustado",
        text: "Mesmo animais dóceis podem morder ou arranhar quando estão com dor ou medo. Se precisar conduzir o animal, use guia, toalha, caixa de transporte ou peça ajuda a alguém experiente. Segurança reduz acidentes e evita que o animal fuja para uma área mais perigosa."
      },
      {
        title: "Verifique se ele pode estar perdido",
        text: "Procure coleira, plaquinha, identificação, sinais de tosa recente ou comportamento de animal domiciliado. Tire fotos nítidas e divulgue em grupos locais informando bairro, rua aproximada e características. Evite divulgar todos os detalhes se houver suspeita de tutor: isso ajuda a confirmar quem realmente conhece o animal."
      },
      {
        title: "Ofereça água, sombra e contenção segura",
        text: "Antes de qualquer decisão, tire o animal do sol, ofereça água aos poucos e mantenha-o em ambiente calmo. Se for levá-lo em carro, use caixa de transporte, guia ou contenção adequada. Não transporte animal solto, pois ele pode se assustar e causar acidente."
      },
      {
        title: "Procure avaliação veterinária",
        text: "A consulta ajuda a identificar ferimentos, desidratação, parasitas, doenças transmissíveis, necessidade de exames, vacinas ou medicação. Se houver sangramento, dificuldade para respirar, atropelamento, apatia intensa ou convulsão, trate como emergência."
      },
      {
        title: "Organize lar temporário antes da divulgação para adoção",
        text: "O animal precisa de um local seguro para se recuperar e ser observado. Em casa, mantenha-o separado de outros animais até avaliação veterinária. Separe potes, panos, caixa de areia ou caminha e mantenha uma rotina tranquila."
      },
      {
        title: "Divulgue com responsabilidade",
        text: "Use fotos boas, conte a situação com objetividade e informe necessidades reais: ração, consulta, castração, lar temporário ou adoção. Evite doar o animal para a primeira pessoa interessada. Faça perguntas sobre rotina, segurança da casa, experiência e compromisso com castração e cuidados."
      },
      {
        title: "Peça ajuda, mas não transfira o problema sem combinar",
        text: "ONGs e protetores costumam estar lotados e dependem de recursos. Ao pedir apoio, informe claramente onde o animal está, condição de saúde, fotos, se você pode oferecer transporte, lar temporário ou ajuda com custos. Isso torna o pedido mais viável."
      }
    ],
    closing: "Ajudar um animal abandonado é um gesto de responsabilidade. Quando a ação é organizada, o resgate deixa de ser apenas impulso e vira uma chance real de proteção, recuperação e encaminhamento seguro para uma nova família."
  },
  {
    title: "Calor e pets: passo a passo para proteger cães e gatos nos dias quentes",
    subtitle: "Hidratação, sombra, horários seguros e atenção aos sinais de alerta ajudam a evitar sofrimento.",
    category: "Cuidados",
    summary: "Veja cuidados práticos para manter cães e gatos seguros em dias de calor, especialmente animais resgatados, idosos, filhotes ou em adaptação.",
    image: "/assets/blog-calor-pets-2026-07-02.png",
    content: "Dias quentes exigem atenção redobrada com cães e gatos. Água fresca, sombra, ventilação e rotina ajustada reduzem riscos e tornam o cuidado mais seguro, principalmente para animais resgatados, idosos, filhotes ou pets que ainda estão se adaptando a uma nova casa.",
    body: [
      "O calor pode afetar cães e gatos com rapidez. Diferente das pessoas, eles não conseguem regular a temperatura do corpo da mesma forma, e muitos sinais de desconforto aparecem quando o animal já está cansado, ofegante ou buscando um local mais fresco.",
      "Para ONGs, lares temporários e famílias adotantes, a prevenção é o ponto central. Pequenas decisões de rotina, como trocar a água mais vezes, evitar passeios em horários inadequados e observar o comportamento do animal, ajudam a proteger a saúde e o bem-estar."
    ],
    steps: [
      {
        title: "Mantenha água fresca sempre disponível",
        text: "Use mais de um pote pela casa ou abrigo, lave os recipientes diariamente e troque a água sempre que ela esquentar. Em dias muito quentes, pedras de gelo podem ajudar, desde que o animal aceite bem e não fique assustado."
      },
      {
        title: "Garanta sombra e ventilação",
        text: "O animal precisa ter acesso a locais cobertos, frescos e bem ventilados durante todo o dia. Varandas, quintais e áreas externas só são seguras quando existe sombra real, circulação de ar e possibilidade de entrar em um ambiente mais fresco."
      },
      {
        title: "Evite passeios no sol forte",
        text: "Prefira sair cedo pela manhã ou no fim da tarde. Antes do passeio, encoste a mão no chão por alguns segundos: se estiver desconfortável para você, também pode machucar as patas do cão. Leve água e faça trajetos mais curtos."
      },
      {
        title: "Nunca deixe o animal preso em carro ou local abafado",
        text: "Mesmo por poucos minutos, ambientes fechados podem aquecer rapidamente e colocar o animal em risco. Isso vale para carros, caixas de transporte expostas ao sol, cômodos sem ventilação e áreas pequenas sem sombra."
      },
      {
        title: "Observe sinais de alerta",
        text: "Ofegância intensa, fraqueza, salivação excessiva, vômito, língua muito vermelha, desorientação ou dificuldade para andar exigem atenção imediata. Leve o animal para um local fresco, ofereça água aos poucos e procure atendimento veterinário."
      },
      {
        title: "Ajuste a rotina de alimentação e descanso",
        text: "Alguns pets comem menos nos horários mais quentes. Mantenha a alimentação orientada pelo veterinário, evite exercícios após as refeições e ofereça um local tranquilo para descanso. Animais idosos, braquicefálicos, filhotes e doentes precisam de cuidado extra."
      },
      {
        title: "Use enriquecimento ambiental sem esforço excessivo",
        text: "Brinquedos recheáveis, tapetes úmidos em local ventilado e brincadeiras leves dentro de casa ajudam a gastar energia com menos risco. O objetivo é manter o animal estimulado sem forçar corrida, agitação ou exposição ao calor."
      }
    ],
    closing: "Proteger cães e gatos do calor é uma forma simples e direta de bem-estar animal. Quando a família ou o lar temporário prepara o ambiente, observa sinais e ajusta a rotina, o animal fica mais seguro para descansar, brincar e se adaptar com tranquilidade."
  },
  {
    title: "Adoção responsável: um compromisso que começa antes da chegada",
    subtitle: "Preparar rotina, espaço e segurança é parte essencial de receber um novo animal.",
    category: "Bem-estar animal",
    summary: "Preparar rotina, espaço e segurança é parte essencial de receber um novo animal.",
    image: "/assets/blog-adocao-responsavel-2026-06-30.png",
    content: "Adotar um cão ou gato é uma decisão bonita, mas também prática. Antes da chegada, a família precisa entender que o animal não está entrando apenas em uma casa: ele está entrando em uma rotina, em regras, em cheiros novos e em vínculos que ainda serão construídos. Quando a adoção é planejada, a adaptação costuma ser mais tranquila para todos.",
    body: [
      "Adotar um cão ou gato é uma decisão bonita, mas também prática. Antes da chegada, a família precisa entender que o animal não está entrando apenas em uma casa: ele está entrando em uma rotina, em regras, em cheiros novos e em vínculos que ainda serão construídos.",
      "Quando a adoção é planejada, a adaptação costuma ser mais tranquila para todos. O animal se sente mais seguro, a família evita frustrações e a ONG consegue acompanhar melhor esse novo começo."
    ],
    steps: [
      {
        title: "Converse com todos da casa",
        text: "Antes de adotar, alinhe responsabilidades: quem coloca comida, quem limpa o espaço, quem leva ao veterinário e como serão os passeios ou brincadeiras. A adoção precisa ser uma escolha coletiva, não uma surpresa que vira conflito depois."
      },
      {
        title: "Prepare um espaço seguro",
        text: "Separe um cantinho calmo com água, alimento, caminha e local de higiene. Para gatos, telas de proteção e caixa de areia são essenciais. Para cães, retire produtos de limpeza, fios soltos e objetos pequenos que possam ser engolidos."
      },
      {
        title: "Faça a chegada com calma",
        text: "Evite visitas, barulho e excesso de colo no primeiro dia. O animal precisa explorar o ambiente no próprio ritmo. Alguns se aproximam rápido; outros observam de longe antes de confiar. Os dois comportamentos são normais."
      },
      {
        title: "Mantenha uma rotina previsível",
        text: "Horários parecidos para alimentação, passeio, limpeza e descanso ajudam o animal a entender o novo lar. Previsibilidade reduz ansiedade, especialmente em animais que passaram por abandono, rua ou mudanças frequentes."
      },
      {
        title: "Marque uma avaliação veterinária",
        text: "Mesmo quando o animal já chega vacinado ou castrado, uma consulta inicial ajuda a revisar vermifugação, antipulgas, alimentação, peso, exames e próximos cuidados. Saúde preventiva evita sofrimento e gastos maiores no futuro."
      },
      {
        title: "Tenha paciência com a adaptação",
        text: "Xixi fora do lugar, medo, latidos, miados ou vontade de se esconder podem acontecer nos primeiros dias. Em vez de bronca, use orientação, reforço positivo e paciência. A confiança nasce quando o animal percebe que está seguro."
      },
      {
        title: "Mantenha contato com a ONG",
        text: "Enviar notícias, fotos e dúvidas ajuda a equipe a acompanhar a adaptação. A adoção responsável não termina na assinatura do termo: ela continua no cuidado diário e no compromisso de oferecer uma vida digna."
      }
    ],
    closing: "Receber um animal adotado é oferecer uma chance real de recomeço. Com preparo, respeito e acompanhamento, essa chegada pode se transformar em uma relação segura, afetuosa e duradoura."
  },
  {
    title: "Mutirão de castração abre inscrições",
    subtitle: "Famílias podem se cadastrar para atendimento social com vagas limitadas.",
    category: "Campanhas",
    summary: "Orientações, critérios e documentos necessários para participar do próximo mutirão.",
    image: "/assets/donation-vaccine.png",
    content: "A castração é uma das ações mais importantes para reduzir abandono e sofrimento animal. Nesta campanha, a Focinhos Felizes organiza inscrições para famílias que precisam de apoio, priorizando animais em situação de vulnerabilidade e tutores de baixa renda."
  },
  {
    title: "12 adoções confirmadas na feira de sábado",
    subtitle: "Novas famílias assinaram termo de adoção e iniciaram acompanhamento.",
    category: "Adoções",
    summary: "A feira reuniu voluntários, adotantes e animais que agora começam uma nova fase.",
    image: "/assets/caramel-dog.png",
    content: "Cada adoção responsável libera espaço para um novo resgate. Depois da feira, a equipe continua acompanhando as famílias para orientar adaptação, rotina, alimentação e segurança dos animais adotados."
  },
  {
    title: "Como preparar a casa para um gato recém-adotado",
    subtitle: "Pequenos cuidados deixam a adaptação mais tranquila e segura.",
    category: "Dicas",
    summary: "Veja dicas sobre telas, caixa de areia, enriquecimento ambiental e rotina.",
    image: "/assets/tabby-cat.png",
    content: "Gatos precisam de tempo, esconderijos seguros e uma rotina previsível para se adaptar. Antes da chegada, organize caixa de areia, água, alimento, arranhadores e proteja janelas com telas."
  }
];
