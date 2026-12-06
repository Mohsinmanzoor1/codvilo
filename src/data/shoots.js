// Photography & video portfolio: one entry per client.
//
// Add ONLY work that Codvilo shot or edited. Each item can be:
//   { ig: 'https://www.instagram.com/reel/XXXXXXXX/' }   → official Instagram embed (post or reel link)
//   { img: '/shoots/brand-01.jpg', alt: 'Description' }   → your own photo, saved in public/shoots/
//   { video: '/shoots/brand-reel.mp4', poster: '/shoots/brand-reel.jpg', alt: '...' } → your own reel file
//
// A client only appears in the portfolio once it has at least one item.
// `name` is how the brand is written. Please check the spelling of each brand name.
export const shootClients = [
  { handle: 'maverapk', name: 'Mavera', work: ['Photoshoot', 'Reel editing'], items: [] },
  { handle: 'zynabykhadijabokhari', name: 'Zyna by Khadija Bokhari', work: ['Photoshoot', 'Reel editing'], items: [] },
  { handle: 'alpar_pk', name: 'Alpar', work: ['Photoshoot', 'Reel editing'], items: [] },
  { handle: 'laeliseonline', name: 'Laelise', work: ['Photoshoot', 'Reel editing'], items: [] },
  { handle: 'thedistrictfour', name: 'The District Four', work: ['Photoshoot', 'Reel editing'], items: [] },
  { handle: 'thehouseofsayofficial', name: 'House of Say', work: ['Photoshoot', 'Reel editing'], items: [] },
];

export const igUrl = (handle) => `https://www.instagram.com/${handle}/`;
export const shootsWithWork = () => shootClients.filter((c) => c.items.length > 0);
