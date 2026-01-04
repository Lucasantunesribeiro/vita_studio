// Conteúdo do site - PERSONALIZE AQUI

export const HERO = {
  headline: "Pilates com cuidado e resultado.",
  subheadline: "Aulas com acompanhamento personalizado. Agende sua avaliação no WhatsApp.",
  ctaText: "Agendar Avaliação no WhatsApp",
  features: [
    "Profissionais qualificados",
    "Turmas reduzidas",
    "Ambiente seguro e acolhedor",
  ],
};

export const TARGET_AUDIENCE = {
  title: "Para quem é o Pilates?",
  description: "O Pilates é para todas as pessoas que buscam melhorar qualidade de vida, saúde e bem-estar.",
  cards: [
    {
      title: "Dor Lombar e Cervical",
      description: "Fortalecimento do core e melhora da postura para alívio de dores crônicas.",
      icon: "activity",
    },
    {
      title: "Melhora de Postura",
      description: "Correção de desequilíbrios musculares e alinhamento corporal.",
      icon: "user-check",
    },
    {
      title: "Mobilidade e Flexibilidade",
      description: "Aumento da amplitude de movimento e prevenção de lesões.",
      icon: "move",
    },
    {
      title: "Condicionamento Físico",
      description: "Ganho de força, resistência e consciência corporal.",
      icon: "zap",
    },
    {
      title: "Gestantes",
      description: "Preparação para o parto e fortalecimento do assoalho pélvico.",
      icon: "heart",
    },
    {
      title: "Reabilitação",
      description: "Recuperação pós-cirúrgica e tratamento de lesões.",
      icon: "shield",
    },
  ],
};

export const TESTIMONIALS = {
  title: "O que nossos alunos dizem",
  items: [
    {
      name: "Maria Silva",
      text: "Depois de 3 meses de Pilates, minhas dores nas costas diminuíram muito. A atenção da equipe é excepcional!",
      role: "Aluna há 6 meses",
    },
    {
      name: "João Santos",
      text: "O ambiente é acolhedor e os profissionais são muito qualificados. Recomendo!",
      role: "Aluno há 1 ano",
    },
    {
      name: "Ana Oliveira",
      text: "Melhorei minha postura e ganhei mais disposição no dia a dia. Pilates mudou minha qualidade de vida.",
      role: "Aluna há 8 meses",
    },
  ],
};

export const CLASS_TYPES = {
  title: "Tipos de Aula",
  description: "Oferecemos diferentes modalidades de Pilates para atender suas necessidades.",
  types: [
    {
      name: "Pilates Solo",
      description: "Exercícios no mat (colchonete) usando o peso do próprio corpo, acessórios como bola, rolo e elásticos.",
      duration: "60 minutos",
      level: "Todos os níveis",
      image: "/studio-vita-pilates/pilates-solo.jpg",
      benefits: [
        "Fortalecimento do core",
        "Melhora da postura",
        "Aumento da flexibilidade",
        "Baixo impacto articular",
      ],
    },
    {
      name: "Pilates com Aparelhos",
      description: "Aulas utilizando equipamentos como Reformer, Cadillac, Chair e Barrel para maior variedade de exercícios.",
      duration: "60 minutos",
      level: "Todos os níveis",
      image: "/studio-vita-pilates/pilates-aparelhos.jpg",
      benefits: [
        "Maior diversidade de exercícios",
        "Resistência ajustável",
        "Trabalho muscular profundo",
        "Precisão nos movimentos",
      ],
    },
    {
      name: "Pilates Funcional",
      description: "Integração do Pilates com exercícios funcionais para melhor desempenho nas atividades do dia a dia.",
      duration: "60 minutos",
      level: "Intermediário a avançado",
      image: "/studio-vita-pilates/pilates-funcional.jpg",
      benefits: [
        "Melhora do equilíbrio",
        "Ganho de força funcional",
        "Prevenção de lesões",
        "Maior coordenação motora",
      ],
    },
    {
      name: "Pilates Reabilitação",
      description: "Aulas personalizadas para recuperação pós-cirúrgica, tratamento de lesões e condições específicas.",
      duration: "60 minutos",
      level: "Adaptado individualmente",
      image: "/studio-vita-pilates/pilates-reabilitacao.jpg",
      benefits: [
        "Recuperação segura",
        "Acompanhamento individualizado",
        "Exercícios terapêuticos",
        "Retorno gradual às atividades",
      ],
    },
  ],
};

export const SCHEDULE = {
  title: "Horários Disponíveis",
  description: "Escolha o melhor horário para você. Turmas reduzidas para melhor acompanhamento.",
  schedule: [
    {
      day: "Segunda-feira",
      slots: [
        { time: "06:00", type: "Aparelhos", available: true },
        { time: "07:00", type: "Solo", available: true },
        { time: "08:00", type: "Aparelhos", available: false },
        { time: "09:00", type: "Funcional", available: true },
        { time: "17:00", type: "Solo", available: true },
        { time: "18:00", type: "Aparelhos", available: true },
        { time: "19:00", type: "Funcional", available: false },
        { time: "20:00", type: "Solo", available: true },
      ],
    },
    {
      day: "Terça-feira",
      slots: [
        { time: "06:00", type: "Solo", available: true },
        { time: "07:00", type: "Aparelhos", available: true },
        { time: "08:00", type: "Funcional", available: true },
        { time: "09:00", type: "Aparelhos", available: true },
        { time: "17:00", type: "Aparelhos", available: true },
        { time: "18:00", type: "Solo", available: false },
        { time: "19:00", type: "Aparelhos", available: true },
        { time: "20:00", type: "Funcional", available: true },
      ],
    },
    {
      day: "Quarta-feira",
      slots: [
        { time: "06:00", type: "Aparelhos", available: true },
        { time: "07:00", type: "Solo", available: true },
        { time: "08:00", type: "Aparelhos", available: true },
        { time: "09:00", type: "Funcional", available: false },
        { time: "17:00", type: "Solo", available: true },
        { time: "18:00", type: "Aparelhos", available: true },
        { time: "19:00", type: "Solo", available: true },
        { time: "20:00", type: "Aparelhos", available: true },
      ],
    },
    {
      day: "Quinta-feira",
      slots: [
        { time: "06:00", type: "Solo", available: true },
        { time: "07:00", type: "Aparelhos", available: false },
        { time: "08:00", type: "Funcional", available: true },
        { time: "09:00", type: "Aparelhos", available: true },
        { time: "17:00", type: "Aparelhos", available: true },
        { time: "18:00", type: "Solo", available: true },
        { time: "19:00", type: "Aparelhos", available: true },
        { time: "20:00", type: "Funcional", available: false },
      ],
    },
    {
      day: "Sexta-feira",
      slots: [
        { time: "06:00", type: "Aparelhos", available: true },
        { time: "07:00", type: "Solo", available: true },
        { time: "08:00", type: "Aparelhos", available: true },
        { time: "09:00", type: "Funcional", available: true },
        { time: "17:00", type: "Solo", available: true },
        { time: "18:00", type: "Aparelhos", available: false },
        { time: "19:00", type: "Solo", available: true },
        { time: "20:00", type: "Aparelhos", available: true },
      ],
    },
    {
      day: "Sábado",
      slots: [
        { time: "08:00", type: "Aparelhos", available: true },
        { time: "09:00", type: "Solo", available: true },
        { time: "10:00", type: "Funcional", available: false },
        { time: "11:00", type: "Aparelhos", available: true },
        { time: "12:00", type: "Solo", available: true },
      ],
    },
  ],
};

export const FAQ = {
  title: "Perguntas Frequentes",
  items: [
    {
      question: "Quanto custa uma aula de Pilates?",
      answer: "Oferecemos diferentes planos mensais que variam de acordo com a frequência semanal. Entre em contato pelo WhatsApp para conhecer nossos valores e promoções vigentes.",
    },
    {
      question: "Como funciona a avaliação inicial?",
      answer: "Na primeira aula, realizamos uma avaliação completa incluindo histórico de saúde, objetivos, avaliação postural e de movimento. A partir disso, montamos um plano personalizado de exercícios.",
    },
    {
      question: "Preciso usar roupa específica?",
      answer: "Recomendamos roupas confortáveis que permitam liberdade de movimento (legging, shorts, top ou camiseta). É importante praticar descalço ou com meias antiderrapantes.",
    },
    {
      question: "Posso cancelar ou remarcar uma aula?",
      answer: "Sim! Solicitamos aviso com pelo menos 3 horas de antecedência para cancelamentos ou remarcações. Assim conseguimos oferecer a vaga para outros alunos.",
    },
    {
      question: "Onde fica o estúdio?",
      answer: "Estamos localizados no Méier, Rio de Janeiro. O endereço completo e mapa estão disponíveis na página de Contato.",
    },
    {
      question: "Pilates é indicado para quem nunca praticou exercícios?",
      answer: "Sim! O Pilates é de baixo impacto e pode ser totalmente adaptado ao seu nível. Nossos profissionais acompanham de perto e ajustam os exercícios conforme sua evolução.",
    },
    {
      question: "Quantas vezes por semana devo fazer Pilates?",
      answer: "Recomendamos de 2 a 3 vezes por semana para melhores resultados. Mas você pode começar com uma vez por semana e aumentar conforme sua disponibilidade.",
    },
    {
      question: "Grávidas podem fazer Pilates?",
      answer: "Sim! O Pilates é excelente para gestantes, mas é importante ter liberação médica. Temos aulas específicas adaptadas para cada trimestre da gestação.",
    },
  ],
};

export const METHOD = {
  title: "Nosso Método",
  subtitle: "Pilates Integrativo com foco em você",
  description: "No Studio Vita Pilates, acreditamos que cada corpo é único. Por isso, desenvolvemos um método que integra avaliação detalhada, acompanhamento personalizado e progressão gradual.",
  steps: [
    {
      title: "1. Avaliação Completa",
      description: "Começamos conhecendo você: histórico de saúde, objetivos, limitações e expectativas. Realizamos avaliação postural e de movimento para criar um plano personalizado.",
      icon: "clipboard-list",
    },
    {
      title: "2. Plano Personalizado",
      description: "Com base na avaliação, montamos um programa de exercícios específico para suas necessidades, respeitando seu ritmo e limitações.",
      icon: "file-text",
    },
    {
      title: "3. Acompanhamento Individual",
      description: "Turmas reduzidas garantem atenção individualizada. Nossos profissionais acompanham cada exercício, corrigindo postura e movimento.",
      icon: "users",
    },
    {
      title: "4. Progressão Gradual",
      description: "Conforme você evolui, aumentamos gradualmente o desafio dos exercícios, sempre respeitando seus limites e celebrando suas conquistas.",
      icon: "trending-up",
    },
    {
      title: "5. Reavaliação Periódica",
      description: "A cada 3 meses, reavaliamos seu progresso e ajustamos o plano de exercícios para garantir resultados contínuos.",
      icon: "refresh-cw",
    },
  ],
  principles: [
    {
      title: "Respiração",
      description: "Fundamento do Pilates. Respiração consciente oxigena os músculos e melhora o controle dos movimentos.",
    },
    {
      title: "Concentração",
      description: "Foco total em cada movimento para executá-lo com precisão e eficiência.",
    },
    {
      title: "Centro (Core)",
      description: "Todos os movimentos partem do centro do corpo, fortalecendo a musculatura profunda.",
    },
    {
      title: "Controle",
      description: "Movimentos controlados e conscientes, sem impulso ou compensações.",
    },
    {
      title: "Precisão",
      description: "Qualidade sobre quantidade. Cada exercício é executado com máxima precisão.",
    },
    {
      title: "Fluidez",
      description: "Movimentos suaves e contínuos, sem pausas ou tensões desnecessárias.",
    },
  ],
};
