export const hairstyleCategories = [
  {
    id: 'trending',
    name: 'Trending Now',
    styles: [
      {
        id: 1,
        name: 'Curtain Bangs Bob',
        description: 'A chic bob cut with face-framing curtain bangs',
        tags: ['bob', 'bangs', 'trendy'],
        previewImageUrl: 'https://images.unsplash.com/photo-1594736797933-d0c65d7fdd62?w=300&h=300&fit=crop',
        faceShapes: ['oval', 'heart', 'round'],
        maintenance: {
          difficulty: 'Medium',
          frequency: '6-8 weeks',
          products: ['Heat protectant', 'Round brush', 'Styling cream']
        }
      },
      {
        id: 2,
        name: 'Textured Pixie Cut',
        description: 'A modern pixie with textured layers and movement',
        tags: ['pixie', 'short', 'textured'],
        previewImageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop',
        faceShapes: ['oval', 'heart'],
        maintenance: {
          difficulty: 'High',
          frequency: '4-6 weeks',
          products: ['Texturizing paste', 'Hair wax', 'Volume spray']
        }
      },
      {
        id: 3,
        name: 'Beach Waves Lob',
        description: 'Long bob with effortless beach waves',
        tags: ['lob', 'waves', 'casual'],
        previewImageUrl: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=300&h=300&fit=crop',
        faceShapes: ['oval', 'square', 'round'],
        maintenance: {
          difficulty: 'Low',
          frequency: '8-10 weeks',
          products: ['Sea salt spray', 'Curl cream', 'Diffuser']
        }
      }
    ]
  },
  {
    id: 'classic',
    name: 'Classic Styles',
    styles: [
      {
        id: 4,
        name: 'Sleek Straight Bob',
        description: 'A timeless straight bob with blunt edges',
        tags: ['bob', 'straight', 'classic'],
        previewImageUrl: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=300&h=300&fit=crop',
        faceShapes: ['oval', 'square'],
        maintenance: {
          difficulty: 'Medium',
          frequency: '6-8 weeks',
          products: ['Straightening serum', 'Heat protectant', 'Shine spray']
        }
      },
      {
        id: 5,
        name: 'Long Layered',
        description: 'Classic long hair with face-framing layers',
        tags: ['long', 'layers', 'versatile'],
        previewImageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=300&fit=crop',
        faceShapes: ['all'],
        maintenance: {
          difficulty: 'Low',
          frequency: '10-12 weeks',
          products: ['Leave-in conditioner', 'Hair oil', 'Wide-tooth comb']
        }
      }
    ]
  },
  {
    id: 'edgy',
    name: 'Edgy & Bold',
    styles: [
      {
        id: 6,
        name: 'Asymmetrical Bob',
        description: 'Bold asymmetrical bob with sharp angles',
        tags: ['bob', 'asymmetrical', 'edgy'],
        previewImageUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=300&h=300&fit=crop',
        faceShapes: ['oval', 'square'],
        maintenance: {
          difficulty: 'High',
          frequency: '4-6 weeks',
          products: ['Strong hold gel', 'Flat iron', 'Edge control']
        }
      }
    ]
  }
];

export function getHairstyleById(id) {
  for (const category of hairstyleCategories) {
    const style = category.styles.find(s => s.id === parseInt(id));
    if (style) return style;
  }
  return null;
}

export function getRecommendedStyles(faceShape) {
  const recommended = [];
  hairstyleCategories.forEach(category => {
    category.styles.forEach(style => {
      if (style.faceShapes.includes(faceShape) || style.faceShapes.includes('all')) {
        recommended.push(style);
      }
    });
  });
  return recommended;
}