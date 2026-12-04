// ✏️  TODO o texto do site mora aqui. Edite à vontade; o resto do código não precisa mexer.

export type Block =
  | { type: 'p'; text: string }
  | { type: 'verse'; text: string; ref: string }

export type Letter = {
  id: string
  emoji: string
  title: string
  blocks: Block[]
}

export const hero = {
  title: 'Iai Bebê Águia, digo Ana Carla.',
  subtitle:
    'Isso aqui é a continuação da sua carta. Vai com calma e, se for chorar, o lenço fica por sua conta.',
}

export const prayer = {
  title: 'Uma oração pra você',
  lead: 'Um versiculo para ti',
  verse: {
    text: '“mas os que esperam no Senhor renovam as suas forças, sobem com asas como águias; correm e não se cansam; caminham e não se fatigam.”',
    ref: 'Isaías 40:31',
  },
  paragraphs: [
    'Pai, obrigado pela vida da minha amiga.',
    'Obrigado por cada lágrima daquele retiro, porque elas mostram um coração que sente de verdade.',
    'Cuida dela nos dias em que ela se achar pequena. Lembra a ela que quem espera em Ti renova as forças.',
    'Que ela voe alto no tempo certo, sem pressa e sem medo de cair. E que a gente continue rindo junto por muito tempo.',
  ],
  amen: 'Amém.',
}

export const lettersSection = {
  title: 'Cartinhas pra abrir quando precisar',
  lead: 'Não precisa abrir todas hoje. Escolhe pela situação (ou abre tudo de uma vez, eu sei que você vai).',
  hint: 'toque pra abrir',
}

export const letters: Letter[] = [
  {
    id: 'chorando',
    emoji: '🐶',
    title: 'Abra quando estiver chorando (de novo)',
    blocks: [
      { type: 'p', text: 'Eu sabia que você ia abrir essa primeiro.' },
      {
        type: 'p',
        text: 'Respira. Toma uma água. Pode chorar o quanto precisar. Eu só gosto de te chamar de chorona porque sei que esse coração grande é uma das melhores coisas em você.',
      },
      {
        type: 'verse',
        text: '“Os que semeiam com lágrimas segarão com alegria.”',
        ref: 'Salmos 126:5',
      },
      { type: 'p', text: 'Depois me conta o motivo. Se for bobo, a gente ri junto.' },
    ],
  },
  {
    id: 'duvida',
    emoji: '🐭',
    title: 'Abra quando duvidar de si',
    blocks: [
      {
        type: 'p',
        text: 'Coragem não é não sentir medo. É fazer mesmo assim, e você já fez isso mais vezes do que lembra.',
      },
      {
        type: 'p',
        text: 'Se hoje você não consegue se enxergar direito, eu enxergo por nós dois até passar.',
      },
      {
        type: 'verse',
        text: '“Sê forte e corajoso; não temas, nem te espantes, porque o Senhor, teu Deus, é contigo por onde quer que andares.”',
        ref: 'Josué 1:9',
      },
    ],
  },
  {
    id: 'rir',
    emoji: '🐱',
    title: 'Abra quando precisar rir',
    blocks: [
      {
        type: 'p',
        text: 'Missão: lembra da piada mais boba que a gente já fez e ri sozinha, em público, sem explicar pra ninguém.',
      },
      { type: 'p', text: 'Se alguém perguntar, diz que é coisa de Bebê Águia.' },
      {
        type: 'p',
        text: 'Se ainda não funcionou, me manda mensagem. Tenho um estoque de piadas ruins.',
      },
    ],
  },
  {
    id: 'sozinha',
    emoji: '🐑',
    title: 'Abra quando se sentir sozinha',
    blocks: [
      { type: 'p', text: 'Você não está. Sério.' },
      { type: 'verse', text: '“O Senhor é o meu pastor, nada me faltará.”', ref: 'Salmos 23:1' },
      {
        type: 'p',
        text: 'E aqui na terra tem um amigo que esquece carta, mas não esquece de amigo. Pode me chamar a qualquer hora.',
      },
    ],
  },
  {
    id: 'feliz',
    emoji: '🐔',
    title: 'Abra quando estiver feliz',
    blocks: [
      {
        type: 'p',
        text: 'Então eu quero saber! Me conta tudo, porque festa boa é a que a gente comemora junto.',
      },
      { type: 'p', text: 'E guarda esse sentimento com carinho. Ele também faz parte de quem você é.' },
    ],
  },
]

export const egg = {
  title: 'Ainda tem uma coisa',
  // uma frase por etapa: antes de tocar, 1º toque, 2º toque, e quando choca
  hints: [
    'Tem um ovo aqui embaixo. Toca nele até acontecer alguma coisa.',
    'Mexeu. Continua.',
    'Quase. Mais uma.',
    'Nasceu!',
  ],
  greet: 'Ana Carla,',
  paragraphs: [
    'Se você chegou até aqui, abriu tudo e cutucou o ovo até ele chocar. Eu esperava exatamente isso de você.',
    'Eu esqueci de escrever sua carta no retiro, mas nunca esqueci de você. Obrigado por ser uma amiga que chora por tudo e ri comigo de tudo.',
    'Pode ir longe. Eu fico aqui torcendo por você, sempre disponível quando quiser rir ou apenas conversar. E se algum dia você se sentir sozinha, lembra que tem um amigo que não esquece de você.',
  ],
  sign: 'Gabriel',
}

export const footer = 'Feito com carinho e um pouquinho de atraso.'
