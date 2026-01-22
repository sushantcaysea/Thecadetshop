// Image management system for Cadet Supply Depot
// Using high-quality Unsplash images with military/tactical themes

export const getProductImage = (category: string, _productName: string, index: number = 0): string => {
  // Use local images for cadet uniforms, Unsplash for others
  if (category === 'cadet-uniforms') {
    const localImages = [
      '/images/Hooded_Canvas_Jacket_Army_new__11453.webp',
      '/images/image.jpg',
      '/images/m26760540095_1.avif',
    ];
    return localImages[index % localImages.length];
  }

  // High-quality military and tactical images from Unsplash for other categories
  const imageMap: Record<string, string[]> = {
    'police-uniforms': [
      'https://images.unsplash.com/photo-1593115057322-e94b77572f20?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Police uniform
      'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Police tactical gear
      'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Police dress uniform
    ],
    'tactical-outerwear': [
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Tactical jacket
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Military outerwear
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Tactical vest
    ],
    'boots-footwear': [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Military boots
      'https://images.unsplash.com/photo-1608667508764-33cf0726b13a?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Combat boots
      'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Tactical boots
    ],
    'headwear': [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=top&auto=format&q=80', // Military cap
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=top&auto=format&q=80', // Beret
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop&crop=top&auto=format&q=80', // Tactical hat
    ],
    'rank-insignia': [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Military insignia
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Patches
      'https://images.unsplash.com/photo-1593115057322-e94b77572f20?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Rank pins
    ],
    'belts-holsters': [
      'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Tactical belt
      'https://images.unsplash.com/photo-1593115057322-e94b77572f20?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Duty belt
      'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Holster
    ],
    'training-accessories': [
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Training gear
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Tactical accessories
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Military accessories
    ],
    'formal-dress': [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Dress shirt
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Formal uniform
      'https://images.unsplash.com/photo-1593115057322-e94b77572f20?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Dress accessories
    ],
    'clearance': [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Clearance items
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Discounted gear
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop&crop=center&auto=format&q=80', // Sale items
    ],
  };

  const categoryImages = imageMap[category] || ['/images/placeholder.svg'];
  return categoryImages[index % categoryImages.length];
};

export const getCategoryImage = (categorySlug: string): string => {
  const categoryImageMap: Record<string, string> = {
    'cadet-uniforms': '/images/image.jpg', // Using your local image
    'police-uniforms': 'https://images.unsplash.com/photo-1593115057322-e94b77572f20?w=600&h=400&fit=crop&crop=center&auto=format&q=80',
    'tactical-outerwear': 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=600&h=400&fit=crop&crop=center&auto=format&q=80',
    'boots-footwear': 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=400&fit=crop&crop=center&auto=format&q=80',
    'headwear': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&crop=top&auto=format&q=80',
    'rank-insignia': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop&crop=center&auto=format&q=80',
    'belts-holsters': 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=600&h=400&fit=crop&crop=center&auto=format&q=80',
    'training-accessories': 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=600&h=400&fit=crop&crop=center&auto=format&q=80',
    'formal-dress': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop&crop=center&auto=format&q=80',
    'clearance': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&crop=center&auto=format&q=80',
  };

  return categoryImageMap[categorySlug] || categoryImageMap['cadet-uniforms'];
};

export const getHeroImage = (): string => {
  return '/images/image.jpg'; // Using your local image for hero
};

// Generate multiple images for product gallery
export const getProductGallery = (category: string, productName: string): string[] => {
  if (category === 'cadet-uniforms') {
    // Use all your local images for cadet uniform galleries
    return [
      '/images/Hooded_Canvas_Jacket_Army_new__11453.webp',
      '/images/image.jpg',
      '/images/m26760540095_1.avif',
    ];
  }

  const baseImage = getProductImage(category, productName, 0);
  
  // Generate variations by adding different crop parameters and angles
  return [
    baseImage,
    baseImage.replace('crop=center', 'crop=top'),
    baseImage.replace('crop=center', 'crop=bottom'),
  ];
};

// Fallback image for when external images fail to load
export const getFallbackImage = (_width: number = 400, _height: number = 400): string => {
  return `/images/placeholder.svg`;
};

// Image loading utility with fallback
export const createImageWithFallback = (src: string, fallback?: string): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(src);
    img.onerror = () => resolve(fallback || getFallbackImage());
    img.src = src;
  });
};