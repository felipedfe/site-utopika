// Feed de mentira pra ver o InstaFeed em desenvolvimento, já que a API do Instagram
// não responde no localhost. Só é usado quando o app roda com `npm start`.
const mockFeed = [
  {
    id: 'mock-1',
    media_type: 'IMAGE',
    media_url: '/images/projects/vozes/vozes-frame-1.jpg',
    permalink: 'https://www.instagram.com/',
  },
  {
    id: 'mock-2',
    media_type: 'VIDEO',
    media_url: '',
    thumbnail_url: '/images/projects/mata/mata-frame-2.jpg',
    permalink: 'https://www.instagram.com/',
  },
  {
    id: 'mock-3',
    media_type: 'IMAGE',
    media_url: '/images/projects/agricultura/agricultura-frame-1.png',
    permalink: 'https://www.instagram.com/',
  },
  {
    id: 'mock-4',
    media_type: 'VIDEO',
    media_url: '',
    thumbnail_url: '/images/projects/mata/mata-frame-11.jpg',
    permalink: 'https://www.instagram.com/',
  },
  {
    // vídeo sem capa: deve sumir do grid
    id: 'mock-5',
    media_type: 'VIDEO',
    media_url: '',
    permalink: 'https://www.instagram.com/',
  },
  {
    id: 'mock-6',
    media_type: 'IMAGE',
    media_url: '/images/projects/vozes/vozes-banner.jpg',
    permalink: 'https://www.instagram.com/',
  },
  {
    id: 'mock-7',
    media_type: 'VIDEO',
    media_url: '',
    thumbnail_url: '/images/projects/agricultura/agricultura-frame-10.webp',
    permalink: 'https://www.instagram.com/',
  },
];

export default mockFeed;
