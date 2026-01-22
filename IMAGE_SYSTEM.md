# Image System Documentation

## Overview

The Cadet Supply Depot application uses a sophisticated image management system that provides high-quality military and tactical images with smart fallbacks and performance optimization.

## Image Sources

### Primary Images
- **Unsplash Integration**: High-quality military, tactical, and uniform images
- **Optimized URLs**: Auto-format, quality optimization, and responsive sizing
- **Military Theme**: Carefully curated images that match the military aesthetic

### Image Categories

#### 1. Product Images
- **Cadet Uniforms**: Military dress uniforms, field uniforms, training gear
- **Police Uniforms**: Professional patrol uniforms, dress blues, tactical uniforms
- **Tactical Outerwear**: Tactical jackets, military outerwear, protective vests
- **Boots & Footwear**: Combat boots, dress shoes, tactical footwear
- **Headwear**: Military caps, berets, tactical hats
- **Rank Insignia**: Military insignia, patches, rank pins
- **Belts & Holsters**: Tactical belts, duty belts, holsters
- **Training Accessories**: Training gear, tactical accessories, military equipment
- **Formal Dress**: Dress shirts, formal uniforms, ceremonial items
- **Clearance**: Discounted items, sale products

#### 2. Category Images
- High-resolution category showcase images (600x400)
- Consistent styling and military theme
- Optimized for category landing pages

#### 3. Hero Images
- Large format images for homepage hero section (800x600)
- Professional military photography
- Inspiring and brand-appropriate

## Technical Implementation

### Image Management (`src/utils/images.ts`)

```typescript
// Get product image by category and index
getProductImage(category: string, productName: string, index: number): string

// Get category showcase image
getCategoryImage(categorySlug: string): string

// Get hero section image
getHeroImage(): string

// Generate product gallery with multiple angles
getProductGallery(category: string, productName: string): string[]

// Fallback image for errors
getFallbackImage(width?: number, height?: number): string
```

### Image Component (`src/components/ui/Image.tsx`)

Features:
- **Lazy Loading**: Performance optimization with native lazy loading
- **Error Handling**: Graceful fallback to placeholder images
- **Loading States**: Smooth loading animations and skeleton screens
- **Responsive**: Automatic sizing and optimization

### URL Structure

All images use Unsplash's transformation API:
```
https://images.unsplash.com/photo-{id}?w={width}&h={height}&fit=crop&crop={position}&auto=format&q={quality}
```

Parameters:
- `w`: Width in pixels
- `h`: Height in pixels
- `fit=crop`: Crop to exact dimensions
- `crop=center/top/bottom`: Crop position
- `auto=format`: Automatic format optimization (WebP when supported)
- `q=80`: Quality level (80% for optimal balance)

## Image Specifications

### Product Images
- **Dimensions**: 400x400px (square format)
- **Quality**: 80% (optimized for web)
- **Format**: Auto (WebP/JPEG based on browser support)
- **Variations**: 3 angles per product (center, top, bottom crop)

### Category Images
- **Dimensions**: 600x400px (3:2 aspect ratio)
- **Quality**: 80%
- **Format**: Auto-optimized
- **Usage**: Category pages, homepage sections

### Hero Images
- **Dimensions**: 800x600px (4:3 aspect ratio)
- **Quality**: 80%
- **Format**: Auto-optimized
- **Usage**: Homepage hero section

## Fallback System

### Primary Fallback
- Custom SVG placeholder with military branding
- Located at `/images/placeholder.svg`
- Includes Cadet Supply Depot branding

### Error Handling
1. **Network Failure**: Automatic fallback to local placeholder
2. **Image Not Found**: Graceful degradation with branded placeholder
3. **Loading States**: Skeleton screens during image load

### Performance Features
- **Lazy Loading**: Images load only when entering viewport
- **Progressive Enhancement**: Base64 placeholders for instant display
- **Caching**: Browser caching with appropriate headers
- **Compression**: Automatic format and quality optimization

## Usage Examples

### Basic Product Image
```tsx
import { getProductImage } from '@/utils/images';

const productImage = getProductImage('cadet-uniforms', 'Class A Dress Uniform', 0);
```

### Product Gallery
```tsx
import { getProductGallery } from '@/utils/images';

const galleryImages = getProductGallery('tactical-outerwear', 'Tactical Jacket');
// Returns: [center_crop, top_crop, bottom_crop]
```

### With Image Component
```tsx
import Image from '@/components/ui/Image';
import { getProductImage } from '@/utils/images';

<Image
  src={getProductImage('boots-footwear', 'Combat Boots', 0)}
  alt="Military Combat Boots"
  className="w-full h-48 object-cover"
  lazy={true}
/>
```

## Brand Assets

### Logo
- **File**: `/images/logo.svg`
- **Usage**: Header navigation, branding
- **Format**: SVG for scalability
- **Colors**: Military green (#355E3B) and gold (#D4AF37)

### Favicon
- **File**: `/favicon.svg`
- **Format**: SVG favicon for modern browsers
- **Design**: Military shield with gold accent

## Performance Considerations

### Optimization Strategies
1. **Lazy Loading**: Reduces initial page load time
2. **WebP Support**: Automatic format selection for smaller file sizes
3. **Responsive Images**: Appropriate sizing for device capabilities
4. **CDN Delivery**: Unsplash's global CDN for fast delivery
5. **Caching**: Browser and CDN caching for repeat visits

### Loading Performance
- **First Contentful Paint**: Optimized with skeleton screens
- **Largest Contentful Paint**: Hero images optimized for LCP
- **Cumulative Layout Shift**: Proper aspect ratios prevent layout shifts

## Accessibility

### Alt Text
- Descriptive alt text for all images
- Product names and relevant details included
- Screen reader friendly descriptions

### Focus States
- Proper focus indicators on interactive images
- Keyboard navigation support
- High contrast mode compatibility

## Future Enhancements

### Planned Features
1. **Image Optimization Service**: Custom image processing pipeline
2. **Multiple Formats**: AVIF support for even better compression
3. **Blur Placeholders**: Base64 blur placeholders for smoother loading
4. **Image Variants**: Multiple sizes for different use cases
5. **Local Image Management**: Admin panel for custom image uploads

### Performance Improvements
1. **Preloading**: Critical images preloaded for faster display
2. **Service Worker**: Offline image caching
3. **Progressive Loading**: Progressive JPEG support
4. **Image Sprites**: Icon sprites for better performance

## Troubleshooting

### Common Issues
1. **Images Not Loading**: Check network connectivity and Unsplash availability
2. **Slow Loading**: Verify image dimensions and quality settings
3. **Layout Shifts**: Ensure proper aspect ratios are maintained
4. **Fallback Not Showing**: Verify placeholder.svg exists in public folder

### Debug Tools
- Browser DevTools Network tab for image loading analysis
- Lighthouse for performance auditing
- Console logs for image loading errors

This image system provides a professional, performant, and maintainable solution for the Cadet Supply Depot ecommerce application.