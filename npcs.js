const NPCS = [
  {
    "id": 1,
    "name": "Mathias Lang",
    "age": 18,
    "trail": "Atleta",
    "personality": "Competitivo, confiante e pouco disposto a admitir inseguranças. Costuma assumir a liderança, não gosta de ser contrariado e tenta esconder o medo atrás da postura de atleta.",
    "relations": [
      "Interesse amoroso: April Hayes — possui uma queda por ela, mas evita admitir.",
      "Já ficou: April Hayes — já se beijaram em uma festa, embora nenhum dos dois considere algo sério.",
      "Amizade próxima: Travis Peterson — compartilham o gosto por esportes e competições.",
      "Boa amizade: Allison Harries — possuem uma rivalidade amigável por conta da competitividade."
    ],
    "image": "assets/npc_01.jpg"
  },
  {
    "id": 2,
    "name": "April Hayes",
    "age": 17,
    "trail": "Garota Popular",
    "personality": "Atenta às fofocas e aos acontecimentos sociais. Gosta de manter uma boa reputação e ser reconhecida pelos outros; teme perder espaço entre os populares.",
    "relations": [
      "Interesse amoroso: Alexander Duval — chama sua atenção, embora ela não demonstre abertamente.",
      "Já ficou: Mathias Lang — já se beijaram em uma festa.",
      "Amizade próxima: Sidney Robertson — compartilham fofocas e conversam sobre os acontecimentos da turma.",
      "Boa amizade: Linda Brown — possuem interesses semelhantes e gostam de conversar sobre aparência e popularidade."
    ],
    "image": "assets/npc_02.jpg"
  },
  {
    "id": 3,
    "name": "Sophie Jackson",
    "age": 18,
    "trail": "Nerd",
    "personality": "Inteligente, observadora e curiosa. Costuma perceber detalhes que passam despercebidos, guardar informações e conectar acontecimentos.",
    "relations": [
      "Interesse amoroso: Kurt Jones — desperta sua curiosidade, mas ela não sabe como se aproximar.",
      "Amizade próxima: Beatrice Charles — compartilham interesses acadêmicos e passam bastante tempo juntas.",
      "Boa amizade: Sarah Parker — possuem personalidades compatíveis e gostam de conversar.",
      "Relação social: É respeitada pelos colegas por sua inteligência, embora prefira ficar entre pessoas mais próximas."
    ],
    "image": "assets/npc_03.jpg"
  },
  {
    "id": 4,
    "name": "Elizabeth Jones",
    "age": 17,
    "trail": "Nerd (Cabelo Preto)",
    "personality": "Provocadora e irônica. Usa o sarcasmo para evitar demonstrar sentimentos e raramente admite quando alguma coisa a incomoda.",
    "relations": [
      "Amizade próxima: Rosemary Williams — possuem bastante intimidade e gostam de provocar os outros juntas.",
      "Boa amizade: Sophie Jackson — compartilham interesses e conseguem conversar sobre praticamente qualquer assunto.",
      "Já ficou: Alexander Duval — já se beijaram em uma festa, mas não desenvolveram nada depois.",
      "Relação social: Costuma usar o sarcasmo para interagir, mesmo quando não possui muita intimidade."
    ],
    "image": "assets/npc_04.jpg"
  },
  {
    "id": 5,
    "name": "Rosemary Williams",
    "age": 17,
    "trail": "Resenha",
    "personality": "Comunicativa e descontraída. Tenta manter o ambiente leve com brincadeiras, inclusive quando está desconfortável, e não gosta de situações tensas por muito tempo.",
    "relations": [
      "Interesse amoroso: Travis Peterson — possui certo interesse nele, mas não sabe se é correspondida.",
      "Amizade próxima: Elizabeth Jones — são próximas e vivem fazendo brincadeiras juntas.",
      "Boa amizade: Zoey Hernandez — compartilham o jeito descontraído e gostam de animar os encontros.",
      "Já ficou: Gabriel Pereira — já se beijaram antes de ele começar a namorar Deborah."
    ],
    "image": "assets/npc_05.jpg"
  },
  {
    "id": 6,
    "name": "Beatrice Charles",
    "age": 18,
    "trail": "Nerd",
    "personality": "Reservada e independente. Prefere resolver os próprios problemas e demora para confiar nas pessoas; pode esconder quando precisa de ajuda.",
    "relations": [
      "Interesse amoroso: Arthur Willians — sente algo por ela, mas prefere guardar para si.",
      "Amizade próxima: Sophie Jackson — compartilham interesses e gostam de passar tempo juntas.",
      "Boa amizade: Elizabeth Jones — possuem uma convivência tranquila, apesar das diferenças.",
      "Relação social: Geralmente prefere grupos menores e evita chamar muita atenção."
    ],
    "image": "assets/npc_06.jpg"
  },
  {
    "id": 7,
    "name": "Anthony Davies",
    "age": 18,
    "trail": "Resenha",
    "personality": "Brincalhão e provocador. Usa piadas para chamar atenção e costuma esconder sentimentos atrás de brincadeiras.",
    "relations": [
      "Interesse amoroso: Charlotte Reeves — gosta dela, mas costuma esconder o sentimento atrás de provocações.",
      "Amizade próxima: Gabriel Pereira — são parceiros de conversas, brincadeiras e pequenas confusões.",
      "Boa amizade: Alexander Duval — possuem facilidade para conversar e se divertir juntos.",
      "Já ficou: Rosemary Williams — já se beijaram em uma festa, antes de seu interesse por Charlotte.",
      "Relação familiar: Kylie Davies — são irmãos e possuem uma relação de implicância e cumplicidade."
    ],
    "image": "assets/npc_07.jpg"
  },
  {
    "id": 8,
    "name": "Kylie Davies",
    "age": 18,
    "trail": "Popular",
    "personality": "Protetora com as pessoas próximas e confiante em seus vínculos. Tem uma relação de implicância e cumplicidade com o irmão.",
    "relations": [
      "Namoro: Abigail — mantêm um relacionamento e demonstram carinho uma pela outra.",
      "Amizade próxima: Deborah Nevaeh — conversam bastante e possuem confiança uma na outra.",
      "Boa amizade: April Hayes — compartilham interesses sociais e costumam se encontrar nos mesmos grupos.",
      "Relação familiar: Anthony Davies — seu irmão, com quem possui uma relação próxima apesar das provocações."
    ],
    "image": "assets/npc_08.jpg"
  },
  {
    "id": 9,
    "name": "Deborah Nevaeh",
    "age": 18,
    "trail": "Entrosa",
    "personality": "Carinhosa e receptiva com as pessoas próximas. Costuma apoiar os amigos, mas pode demorar para perceber quando alguém se aproveita de sua boa vontade.",
    "relations": [
      "Namoro: Gabriel Pereira — possuem um relacionamento e demonstram carinho um pelo outro.",
      "Amizade próxima: Agatha Lindson — compartilham responsabilidades e conversam sobre assuntos pessoais.",
      "Boa amizade: Kylie Davies — possuem confiança e gostam de passar tempo juntas.",
      "Já ficou: Alexander Duval — já se beijaram em uma festa antes de seu relacionamento com Gabriel."
    ],
    "image": "https://i.pinimg.com/736x/05/32/03/053203672f64a611ffc4a7f4e7a75831.jpg"
  },
  {
    "id": 10,
    "name": "Gabriel Pereira",
    "age": 17,
    "trail": "Resenha",
    "personality": "Descontraído e impulsivo. Tenta manter o bom humor mesmo quando o ambiente fica estranho e pode demorar a levar situações preocupantes a sério.",
    "relations": [
      "Namoro: Deborah Nevaeh — mantém um relacionamento com ela e costuma ser descontraído ao seu lado.",
      "Amizade próxima: Anthony Davies — são parceiros de brincadeiras e conversas.",
      "Boa amizade: Zoey Hernandez — compartilham o humor e gostam de deixar os encontros animados.",
      "Já ficou: Rosemary Williams — já se beijaram antes de começar a namorar Deborah."
    ],
    "image": "https://i.pinimg.com/1200x/11/80/87/118087b9da8fe218aa3a1e950e0cf663.jpg"
  },
  {
    "id": 11,
    "name": "Kurt Jones",
    "age": 17,
    "trail": "Nerdola",
    "personality": "Reservado e observador. Tem um humor peculiar, nem sempre compreendido, e prefere a companhia de pessoas com quem já possui intimidade.",
    "relations": [
      "Interesse amoroso: Sophie Jackson — sente certa atração por ela, mas não sabe como demonstrar.",
      "Amizade próxima: Henry Thompson — compartilham interesses e conseguem conversar por bastante tempo.",
      "Boa amizade: Robert Chambers — possuem gostos semelhantes e gostam de discutir assuntos incomuns.",
      "Relação social: Costuma ficar mais reservado e prefere grupos conhecidos."
    ],
    "image": "assets/npc_11.jpg"
  },
  {
    "id": 12,
    "name": "Agatha Lindson",
    "age": 18,
    "trail": "Mãezona",
    "personality": "Responsável e organizada. Sente que precisa manter tudo sob controle e frequentemente assume responsabilidades que não são necessariamente suas.",
    "relations": [
      "Interesse amoroso: Anthony Davies — gosta dele, mas tem dificuldade em demonstrar seus sentimentos.",
      "Amizade próxima: Lila Nevaeh — trabalham juntas na representação da turma e possuem bastante confiança.",
      "Boa amizade: Deborah Nevaeh — compartilham conversas pessoais e costumam se apoiar.",
      "Relação social: É bastante conhecida pelos estudantes por ser representante de turma."
    ],
    "image": "assets/npc_12.jpg"
  },
  {
    "id": 13,
    "name": "Allison Harries",
    "age": 17,
    "trail": "Atleta",
    "personality": "Competitiva e determinada. Gosta de demonstrar suas habilidades, não quer parecer fraca e pode transformar desafios simples em disputas.",
    "relations": [
      "Interesse amoroso: Mathias Lang — possui uma queda por ele, embora a competitividade entre os dois dificulte a aproximação.",
      "Amizade próxima: Lilith Walker — compartilham o gosto por esportes e possuem uma amizade energética.",
      "Boa amizade: Mariah Marley — gostam de competir e participar de atividades juntas.",
      "Já ficou: Travis Peterson — já se beijaram em uma festa, mas não levaram adiante."
    ],
    "image": "assets/npc_13.jpg"
  },
  {
    "id": 14,
    "name": "Abigail",
    "age": 18,
    "trail": "Resenha",
    "personality": "Descontraída e mais aberta quando está entre pessoas de confiança. Valoriza o relacionamento e não gosta quando alguém ultrapassa seus limites.",
    "relations": [
      "Namoro: Kylie Davies — mantêm um relacionamento e são bastante próximas.",
      "Amizade próxima: Jessica Shimmer — compartilham gostos e conversam sobre assuntos pessoais.",
      "Boa amizade: Mariah Marley — possuem uma convivência descontraída.",
      "Relação social: Costuma ser mais aberta perto de pessoas em quem confia."
    ],
    "image": "assets/npc_14.jpg"
  },
  {
    "id": 15,
    "name": "Charlotte Reeves",
    "age": 18,
    "trail": "Nerd",
    "personality": "Observadora e atenta às atitudes das pessoas. Pode ficar tímida perto de quem desperta seu interesse e tem dificuldade em demonstrar sentimentos.",
    "relations": [
      "Interesse amoroso: Agatha Lindson — gosta dela, mas não sabe se o sentimento é correspondido.",
      "Amizade próxima: Sarah Parker — possuem uma amizade tranquila e conversam sobre assuntos pessoais.",
      "Boa amizade: Sophie Jackson — compartilham interesses acadêmicos.",
      "Já ficou: Alexander Duval — já se beijaram em uma festa, mas não passou disso."
    ],
    "image": "assets/npc_15.jpg"
  },
  {
    "id": 16,
    "name": "Alexander Duval",
    "age": 17,
    "trail": "Entrosa",
    "personality": "Comunicativo e sociável. Circula entre diferentes grupos, conhece bastante gente e gosta da atenção que recebe.",
    "relations": [
      "Interesse amoroso: April Hayes — possui interesse nela, mas não demonstra muita seriedade.",
      "Amizade próxima: Anthony Davies — são parceiros de brincadeiras e conversas.",
      "Boa amizade: Gabriel Pereira — possuem uma convivência descontraída.",
      "Já ficou: Elizabeth Jones, Charlotte Reeves e Deborah Nevaeh — já beijou as três em festas diferentes, sem desenvolver relacionamentos.",
      "Relação social: Consegue circular entre diferentes grupos e costuma conhecer bastante gente."
    ],
    "image": "assets/npc_16.jpg"
  },
  {
    "id": 17,
    "name": "Sarah Parker",
    "age": 17,
    "trail": "Nerd",
    "personality": "Observadora e curiosa. Prefere entender o que está acontecendo antes de se envolver em conversas ou conflitos.",
    "relations": [
      "Interesse amoroso: Beatrice Charles — existe uma possibilidade de interesse, mas Sarah ainda não percebeu completamente.",
      "Amizade próxima: Charlotte Reeves — possuem confiança uma na outra e conversam bastante.",
      "Boa amizade: Sophie Jackson — compartilham interesses e gostam de trocar informações.",
      "Relação social: Prefere observar os acontecimentos antes de se envolver."
    ],
    "image": "assets/npc_17.jpg"
  },
  {
    "id": 18,
    "name": "Travis Peterson",
    "age": 17,
    "trail": "Atleta",
    "personality": "Ativo e competitivo. Gosta de desafios, tem dificuldade em ficar parado e às vezes age antes de pensar nas consequências.",
    "relations": [
      "Interesse amoroso: Rosemary Williams — sente atração por ela, mas não sabe como se aproximar.",
      "Amizade próxima: Mathias Lang — compartilham o gosto por esportes e competições.",
      "Boa amizade: Allison Harries — possuem uma rivalidade amigável.",
      "Já ficou: Allison Harries — já se beijaram em uma festa, mas não conversaram muito sobre isso depois."
    ],
    "image": "assets/npc_18.jpg"
  },
  {
    "id": 19,
    "name": "Sidney Robertson",
    "age": 17,
    "trail": "Garota Popular",
    "personality": "Preocupa-se com a própria imagem e reputação. Gosta de estar por dentro dos acontecimentos sociais e é seletiva com seu círculo.",
    "relations": [
      "Interesse amoroso: Mathias Lang — possui uma queda por ele, mas não sabe se é correspondida.",
      "Amizade próxima: April Hayes — são confidentes e costumam compartilhar fofocas.",
      "Boa amizade: Linda Brown — possuem interesses sociais semelhantes.",
      "Já ficou: Mathias Lang — já se beijaram em uma festa, sem saber que ele também havia ficado com April."
    ],
    "image": "assets/npc_19.jpg"
  },
  {
    "id": 20,
    "name": "Zoey “Resenha” Hernandez",
    "age": 19,
    "trail": "Resenha",
    "personality": "Extrovertida, espontânea e sem muita vergonha de falar o que pensa. Gosta de animar os encontros, embora às vezes passe dos limites nas brincadeiras.",
    "relations": [
      "Interesse amoroso: Não possui interesse fixo — gosta de flertar e conhecer pessoas.",
      "Amizade próxima: Rosemary Williams — compartilham o jeito descontraído.",
      "Boa amizade: Gabriel Pereira — possuem afinidade e gostam de fazer brincadeiras.",
      "Já ficou: Alexander Duval — já se beijaram em uma festa, mas foi algo casual.",
      "Relação social: É conhecida pela personalidade extrovertida e facilidade para conversar com qualquer grupo."
    ],
    "image": "assets/npc_20.jpg",
    "nickname": "Resenha"
  },
  {
    "id": 21,
    "name": "Kyle Matters III",
    "age": 18,
    "trail": "Garoto Popular",
    "personality": "Gosta de chamar atenção e costuma agir como se estivesse acima dos outros. Tem dificuldade em aceitar críticas ou perder disputas e pode usar a popularidade para influenciar colegas.",
    "relations": [
      "Interesse amoroso: Sidney Robertson — possui interesse nela, mas seu orgulho dificulta que demonstre.",
      "Amizade próxima: April Hayes — compartilham o mesmo círculo social e costumam conversar.",
      "Boa amizade: Mathias Lang — possuem uma amizade marcada por disputas e competição.",
      "Já ficou: Garota de outra turma — já se beijaram em uma festa, mas ele nunca revelou quem era.",
      "Relação social: Gosta de manter uma posição de destaque entre os estudantes."
    ],
    "image": "assets/npc_21.jpg"
  },
  {
    "id": 22,
    "name": "Rachel Elizabeth Dare",
    "age": 18,
    "trail": "Garota Popular / Nerd",
    "personality": "Curiosa, inteligente, expressiva e criativa. Circula entre diferentes grupos e costuma se interessar por assuntos incomuns.",
    "relations": [
      "Amizade próxima: Jessica Shimmer — possuem gostos alternativos e conversam bastante.",
      "Boa amizade: Henry Thompson — compartilham interesses por assuntos incomuns.",
      "Relação social: Rachel consegue circular entre os grupos populares e os nerds sem grandes dificuldades."
    ],
    "image": "assets/npc_22.jpg"
  },
  {
    "id": 23,
    "name": "Jessica Shimmer",
    "age": 17,
    "trail": "Entrosa",
    "personality": "Extrovertida, criativa e espontânea. Gosta de música, sugere atividades diferentes e expressa suas opiniões com facilidade.",
    "relations": [
      "Amizade próxima: Austin Winchester — compartilham gostos e possuem bastante intimidade.",
      "Boa amizade: Rachel Elizabeth Dare — gostam de conversar e trocar ideias.",
      "Já ficou: Ellie Miller — já se beijaram em uma festa, mas não estabeleceram um relacionamento.",
      "Relação social: Costuma animar os grupos e pode agir por impulso quando está empolgada."
    ],
    "image": "assets/npc_23.jpg"
  },
  {
    "id": 24,
    "name": "Linda Brown",
    "age": 18,
    "trail": "Patricinha",
    "personality": "Vaidosa e exigente, preocupa-se com a aparência e com as condições ao seu redor. Pode entrar em conflito com quem não compartilha seus padrões.",
    "relations": [
      "Amizade próxima: Isabelle Mason — compartilham interesses e costumam andar juntas.",
      "Boa amizade: April Hayes — possuem interesses sociais semelhantes.",
      "Relação complicada: Mariah Marley — existe certa antipatia e dificuldade de convivência.",
      "Relação social: Pode reclamar de situações que considera abaixo de suas expectativas."
    ],
    "image": "assets/npc_24.jpg"
  },
  {
    "id": 25,
    "name": "Henry Thompson",
    "age": 17,
    "trail": "Nerdola",
    "personality": "Introvertido, inteligente e um pouco inseguro. Costuma ficar em segundo plano, observa antes de confiar e possui interesses específicos.",
    "relations": [
      "Amizade próxima: Robert Chambers — compartilham interesses e costumam conversar sobre assuntos específicos.",
      "Boa amizade: Violet Watson — possuem uma convivência tranquila.",
      "Já ficou: Violet Watson — já se beijaram em uma festa, mas não assumiram nada.",
      "Relação social: Prefere observar antes de participar e pode conhecer detalhes que os outros ignoram."
    ],
    "image": "assets/npc_25.jpg"
  },
  {
    "id": 26,
    "name": "Mariah Marley",
    "age": 18,
    "trail": "Entrosa",
    "personality": "Confiante, descontraída e independente. Gosta de explorar lugares, participar de atividades e não depende muito da aprovação dos outros.",
    "relations": [
      "Amizade próxima: Lilith Walker — compartilham energia e gosto por atividades competitivas.",
      "Boa amizade: Luke Morgan — gostam de explorar lugares e conversar sobre assuntos variados.",
      "Boa amizade: Allison Harries — gostam de competir e participar de atividades juntas.",
      "Confidente: Austin Winchester — existe confiança para conversar sobre assuntos pessoais.",
      "Relação complicada: Linda Brown — existe certa antipatia entre as duas."
    ],
    "image": "assets/npc_26.jpg"
  },
  {
    "id": 27,
    "name": "Ellie Miller",
    "age": 18,
    "trail": "Resenha",
    "personality": "Brincalhona, extrovertida e atrevida. Gosta de provocar, chamar atenção e costuma flertar sem muita cerimônia.",
    "relations": [
      "Interesse amoroso: Garotas da turma — demonstra interesse por personagens femininas e costuma paquerar.",
      "Amizade próxima: Austin Winchester — possuem uma convivência descontraída.",
      "Boa amizade: Jessica Shimmer — compartilham brincadeiras e espontaneidade.",
      "Já ficou: Jessica Shimmer — já se comeram depois em uma festa, sem compromisso."
    ],
    "image": "assets/npc_27.jpg"
  },
  {
    "id": 28,
    "name": "Lucia Lillian “Lila” Nevaeh",
    "age": 17,
    "trail": "Nerd (Vice-representante)",
    "personality": "Tímida, responsável e dedicada. Ajuda a manter a turma organizada, percebe mudanças no comportamento dos colegas e pode assumir tarefas demais.",
    "relations": [
      "Amizade próxima: Agatha Lindson — trabalham juntas na representação da turma e possuem bastante confiança.",
      "Boa amizade: Deborah Nevaeh — conversam e costumam se apoiar.",
      "Relação social: Como vice-representante, ajuda Agatha a organizar a turma e resolver pequenos problemas."
    ],
    "image": "assets/npc_28.jpg",
    "nickname": "Lila"
  },
  {
    "id": 29,
    "name": "Austin Winchester",
    "age": 18,
    "trail": "Entrosa",
    "personality": "Descontraído e autêntico. Tem facilidade para quebrar momentos constrangedores, aproxima grupos diferentes e não gosta de formalidade.",
    "relations": [
      "Amizade próxima: Jessica Shimmer — compartilham gostos e possuem bastante intimidade.",
      "Boa amizade: Ethan Mason — possuem uma convivência descontraída.",
      "Confidente: Mariah Marley — existe confiança para conversar sobre assuntos pessoais.",
      "Relação social: Costuma circular entre diferentes grupos sem grandes dificuldades."
    ],
    "image": "assets/npc_29.jpg"
  },
  {
    "id": 30,
    "name": "Ethan Mason",
    "age": 17,
    "trail": "Escoteiro",
    "personality": "Aventureiro, curioso e independente. Gosta de estar preparado, conhece atividades de acampamento e tende a assumir responsabilidades práticas.",
    "relations": [
      "Amizade próxima: Luke Morgan — compartilham o interesse por atividades ao ar livre e possuem bastante afinidade.",
      "Boa amizade: Austin Winchester — possuem uma convivência descontraída.",
      "Relação social: Costuma ajudar quando o grupo precisa organizar atividades ou resolver problemas práticos."
    ],
    "image": "assets/npc_30.jpg"
  },
  {
    "id": 31,
    "name": "Robert Chambers",
    "age": 18,
    "trail": "Nerdola",
    "personality": "Introvertido, desconfiado e reservado. Questiona explicações, presta atenção em contradições e prefere não confiar de imediato.",
    "relations": [
      "Amizade próxima: Henry Thompson — compartilham interesses e costumam conversar sobre assuntos específicos.",
      "Boa amizade: Isha James — possuem gostos semelhantes e conversam sobre assuntos incomuns.",
      "Interesse amoroso: Isha James — ela possui uma queda por ele; Robert percebe algo, mas não sabe como reagir.",
      "Relação social: Costuma questionar decisões e explicações que não parecem fazer sentido."
    ],
    "image": "assets/npc_31.jpg"
  },
  {
    "id": 32,
    "name": "Isabelle Mason",
    "age": 17,
    "trail": "Patricinha",
    "personality": "Vaidosa, arrogante e elitista. Preocupa-se com aparência e status, reclama de condições que considera inferiores e pode tratar os outros com superioridade.",
    "relations": [
      "Amizade próxima: Linda Brown — compartilham interesses e costumam andar juntas.",
      "Relação complicada: Mariah Marley — existe antipatia e dificuldade de convivência.",
      "Relação social: É seletiva com quem considera parte de seu círculo e pode evitar dividir responsabilidades."
    ],
    "image": "assets/npc_32.jpg"
  },
  {
    "id": 33,
    "name": "Lilith Walker",
    "age": 17,
    "trail": "Atleta",
    "personality": "Determinada, competitiva e energética. Não gosta de demonstrar fraqueza e tem dificuldade em aceitar limites ou derrotas.",
    "relations": [
      "Amizade próxima: Mariah Marley — compartilham energia e gosto por atividades competitivas.",
      "Boa amizade: Allison Harries — possuem interesses esportivos e gostam de competir.",
      "Rivalidade amigável: Mathias Lang — a competitividade dos dois pode transformar atividades simples em disputas."
    ],
    "image": "assets/npc_33.jpg"
  },
  {
    "id": 34,
    "name": "Alisha “Isha” James",
    "age": 18,
    "trail": "Nerd",
    "personality": "Inteligente, tranquila e introspectiva. É curiosa, gosta de entender como as coisas funcionam e costuma guardar descobertas para si.",
    "relations": [
      "Amizade próxima: Violet Watson — possuem uma amizade tranquila e bastante confiança.",
      "Boa amizade: Robert Chambers — compartilham interesses e conversam sobre assuntos incomuns.",
      "Interesse amoroso: Robert Chambers — possui uma queda por ele, embora não saiba como se aproximar.",
      "Relação social: Prefere observar e investigar antes de compartilhar o que descobriu."
    ],
    "image": "assets/npc_34.jpg",
    "nickname": "Isha"
  },
  {
    "id": 35,
    "name": "Violet Watson",
    "age": 17,
    "trail": "Nerd",
    "personality": "Tímida, gentil e reservada. Demora a se soltar com desconhecidos, mas presta atenção em pequenos detalhes e costuma ser atenciosa com os amigos.",
    "relations": [
      "Amizade próxima: Isha James — possuem uma amizade tranquila e bastante confiança.",
      "Boa amizade: Arthur Willians — compartilham uma convivência reservada.",
      "Já ficou: Arthur Willians— já se beijaram em uma festa, mas não assumiram nada.",
      "Relação social: Prefere observar antes de participar e pode ter dificuldade com pessoas desconhecidas."
    ],
    "image": "assets/npc_35.jpg"
  },
  {
    "id": 36,
    "name": "Mrs. Clark",
    "age": 40,
    "trail": "Chato Pacarai",
    "personality": "Impaciente, rígida e rabugenta. Cobra disciplina dos estudantes, demonstra pouca tolerância com brincadeiras e prefere manter tudo sob controle.",
    "relations": [
      "Relação profissional: Agatha Lindson — cobra bastante da representante e espera que mantenha os estudantes organizados.",
      "Relação profissional: Lila Nevaeh — por ser vice-representante, frequentemente recebe tarefas e orientações.",
      "Boa relação: Deborah Nevaeh — considera Deborah uma estudante relativamente responsável e educada.",
      "Relação complicada: Mathias Lang — não gosta de sua postura competitiva e dificuldade em seguir instruções.",
      "Relação complicada: Zoey Hernandez — considera seu comportamento barulhento e suas brincadeiras inconvenientes.",
      "Relação social: É uma professora pouco querida pelos estudantes, principalmente por sua rigidez e falta de paciência."
    ],
    "image": "assets/npc_36.jpg"
  }
];
