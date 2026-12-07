export const business = {
  name: 'Replay Weddings',
  founder: 'Mindi E. Decarie',
  url: 'https://replayweddings.com/',
  email: 'mindi@replayweddings.com',
  phone: '305-793-6290',
  telephone: '+13057936290',
  currency: 'CAD',
  description: 'Wedding photography and videography in Ottawa–Gatineau and the Greater Toronto Area. Choose a cinematic wedding film, a music-video-inspired edit, or photo and film together.',
  areas: [
    { name: 'Ottawa–Gatineau', text: 'Wedding photography and filmmaking in Ottawa, Gatineau, and surrounding communities.' },
    { name: 'Greater Toronto Area', text: 'Wedding photography and filmmaking in Toronto and across the GTA.' },
  ],
};

export const images = {
  hero: ['hero', 'A couple spinning beneath amber lights at an evening wedding reception'],
  classic: ['classic', 'A couple sharing a quiet moment during a sunlit ceremony'],
  after: ['after-hours', 'A couple dancing among their guests under warm reception lights'],
  full: ['full-production', 'A wedding couple framed by the architecture of their venue'],
  photo: ['just-flicks', 'A close wedding portrait of a couple laughing together'],
  gear: ['camera', 'A cinema camera and lens in warm studio light'],
};

export const packages = [
  {
    id: 'classic', name: 'The Classic', type: 'Traditional Wedding Film', price: '3,999', image: images.classic,
    description: 'A cinematic film with room to breathe. The vows, the reactions, and the words you’ll want to hear again have time to land.',
    includes: ['8–10 hours of coverage', 'Cinematic wedding highlight', 'Full ceremony and speeches', 'Professional audio'],
  },
  {
    id: 'after-hours', name: 'The After Hours', type: 'Signature Hype Film', price: '4,999', image: images.after, label: 'Signature Film',
    description: 'A music-video-inspired edit built around movement, quick cuts, creative transitions, and the energy of the reception. Book it on its own or get it alongside The Classic with The Full Production.',
    includes: ['8–10 hours of coverage', 'Music-video-inspired wedding edit', 'High-energy reception footage', 'Creative camera movement and transitions', 'Short vertical social media edit', 'Full ceremony and speeches available as add-ons'],
  },
  {
    id: 'full-production', name: 'The Full Production', type: 'Photo + Film', price: '6,999', image: images.full,
    includes: ['Photography team', 'Videography team', 'Traditional wedding film', 'Signature hype film', 'Edited photo gallery', 'Coordinated creative direction'],
  },
  {
    id: 'just-flicks', name: 'Just Flicks', type: 'Photography Only', price: '2,999', image: images.photo,
    includes: ['Wedding photography coverage', 'Inquire for coverage and gallery details'],
  },
];

export const about = [
  'When I started thinking about my own wedding, I knew I wanted a film that would bring me back to the day. I wanted to hear the vows and see the little moments I might have missed. I also wanted to feel what it was like when everyone we loved was on the dance floor. I started talking to other couples and realized they wanted that too. That’s where Replay Weddings began.',
  'I’ve spent years behind the camera and in the edit, directing and shooting music videos, commercials, and live events in Canada and Jamaica. I bring that same attention to rhythm, movement, and storytelling to weddings, whether I’m filming a quiet first look or a reception that feels like a concert.',
];

export const faq = [
  ['What’s the difference between The Classic and The After Hours?', 'The Classic is a cinematic story of your day with room for moments like vows and speeches. The After Hours takes its cues from music videos, with quick cuts, creative transitions, and reception energy.'],
  ['Can we book photography and both film styles together?', 'Yes. The Full Production includes a photography team, a videography team, an edited photo gallery, and both film styles.'],
  ['Can we book photography only?', 'Yes. Just Flicks is our photography-only package. Inquire for coverage and gallery details.'],
  ['Can we add the full ceremony and speeches to After Hours?', 'Yes. The full ceremony and speeches are available as add-ons to The After Hours.'],
  ['Do you travel for weddings?', 'Yes. We travel across Ontario and consider weddings elsewhere in Canada by inquiry. Include your venue and location so we can discuss coverage.'],
  ['What information should we include when inquiring?', 'Share your name, email, wedding date or approximate timeframe, city or venue, and any package you’re considering. You can also tell us what you’re planning or ask about custom coverage and add-ons.'],
];
