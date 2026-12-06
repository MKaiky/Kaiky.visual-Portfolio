
export type Project = {
  slug: string;
  title: string;
  year: string;
  category: string;
  filterCategory: 'Eventos' | 'Esportes' | 'Marcas';
  cover: string;
  description: string;
  images: string[];
  video?: string;
};

// Para adicionar um projeto, copie um bloco e atualize os dados.
// Coloque as fotos em public/images/projetos/.

export const projects: Project[] = [
  {
    slug: 'inauguracao-escola-sao-joao',
    title: 'Inauguração | Escola de São João',
    year: '2026',
    category: 'Evento institucional · Fotografia',
    filterCategory: 'Eventos',
    cover: '/images/projetos/inauguracao-escola-sao-joao-01.JPG',
    description:
      'Registro fotográfico da inauguração da Escola de São João, reunindo pessoas, apresentações e momentos importantes para a comunidade.',
    images: [
      '/images/projetos/inauguracao-escola-sao-joao-01.JPG',
      '/images/projetos/inauguracao-escola-sao-joao-02.JPG',
      '/images/projetos/inauguracao-escola-sao-joao-03.JPG',
      '/images/projetos/inauguracao-escola-sao-joao-04.JPG',
      '/images/projetos/inauguracao-escola-sao-joao-05.JPG',
      '/images/projetos/inauguracao-escola-sao-joao-06.JPG',
      '/images/projetos/inauguracao-escola-sao-joao-07.JPG',
      '/images/projetos/inauguracao-escola-sao-joao-08.JPG',
      '/images/projetos/inauguracao-escola-sao-joao-09.JPG',
      '/images/projetos/inauguracao-escola-sao-joao-10.JPG',
    ],
  },

  {
    slug: 'apresentacao-conedu-escola-sao-joao',
    title: 'Apresentação CONEDU | Escola de São João',
    year: '2026',
    category: 'Evento educacional · Fotografia',
    filterCategory: 'Eventos',
    cover: '/images/projetos/important-project-01.jpg',
    description:
      'Registro da apresentação da Escola de São João no CONEDU, destacando a participação e os momentos da atividade.',
    images: [
      '/images/projetos/important-project-01.jpg',
      '/images/projetos/important-project-02.jpg',
      '/images/projetos/important-project-03.jpg',
      '/images/projetos/important-project-04.jpg',
      '/images/projetos/important-project-05.jpg',
      '/images/projetos/important-project-06.jpg',
      '/images/projetos/important-project-07.jpg',
    ],
  },

  {
    slug: 'fotografia-futsal-racha-amigos',
    title: 'Fotos | Futsal - Racha Amigos',
    year: '2026',
    category: 'Esporte · Fotografia',
    filterCategory: 'Esportes',
    cover: '/images/projetos/IMG_6908.JPG',
    description:
      'Registro fotográfico de um racha de futsal entre amigos, acompanhando jogadas, disputas e momentos espontâneos da partida.',
    images: [
      '/images/projetos/IMG_6712.JPG',
      '/images/projetos/IMG_6820.JPG',
      '/images/projetos/IMG_6841.JPG',
      '/images/projetos/IMG_6872.JPG',
      '/images/projetos/IMG_6887.JPG',
      '/images/projetos/IMG_6901.JPG',
      '/images/projetos/IMG_6908.JPG',
      '/images/projetos/IMG_6960.JPG',
      '/images/projetos/IMG_6973.JPG',
      '/images/projetos/IMG_6981.JPG',
      '/images/projetos/IMG_6986.JPG',
      '/images/projetos/IMG_6991.JPG',
      '/images/projetos/IMG_7009.JPG',
      '/images/projetos/IMG_7078.JPG',
    ],
  },

  {
    slug: 'sessao-fotografica-anamodafashion',
    title: 'Fotos | Sessão Fotográfica - Loja AnaModaFashion',
    year: '2026',
    category: 'Moda · Fotografia',
    filterCategory: 'Marcas',
    cover: '/images/projetos/Mae 1 - Copia.jpg',
    description:
      'Ensaio fotográfico de moda para a Ana Moda Fashion, explorando poses, composições e detalhes das peças em uma produção voltada à apresentação da coleção.',
    images: [
      '/images/projetos/Mae 1.jpg',
      '/images/projetos/Mae 2.jpg',
      '/images/projetos/Mae 3.jpg',
      '/images/projetos/Mae 4.jpg',
      '/images/projetos/Mae 5.jpg',
      '/images/projetos/Mae 6.jpg',
    ],
  },

  {
    slug: 'documentario-cozinha-comunitaria',
    title: 'Documentário | Cozinha Comunitária - Mauro Malessardi',
    year: '2026',
    category: 'Documentário · Audiovisual',
    filterCategory: 'Eventos',
    cover: '/images/projetos/Doc-Cozinha.jpg',
    description:
      'Registro audiovisual da Cozinha Comunitária Mauro Malessardi, documentando o espaço, as pessoas e as atividades desenvolvidas.',
    images: [],
    video:
      'https://drive.google.com/file/d/1twnTBFeQX7AHuWdruN1SLSJuMP2lbvJk/preview',
  },

  {
    slug: 'documentario-feira-da-prata',
    title: 'Documentário | Feira da Prata - Bastidores',
    year: '2026',
    category: 'Documentário · Bastidores',
    filterCategory: 'Eventos',
    cover: '/images/projetos/IMG_5995.jpg',
    description:
      'Registros de bastidores de uma produção documental na Feira da Prata, acompanhando pessoas, ambientes e cenas do cotidiano do local.',
    images: [
      '/images/projetos/IMG_5996.jpeg',
      '/images/projetos/IMG_5993.jpg',
      '/images/projetos/IMG_5995.jpg',
      '/images/projetos/IMG_6006.jpg',
      '/images/projetos/IMG_6049.jpg',
      '/images/projetos/IMG_6033.jpg',
      '/images/projetos/IMG_6045.jpg',
      '/images/projetos/IMG_6047.jpg',
    ],
  },
];
