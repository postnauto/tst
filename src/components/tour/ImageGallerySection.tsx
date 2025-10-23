import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828',
  'https://images.unsplash.com/photo-1530789253388-582c481c54b0',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b',
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e',
  'https://images.unsplash.com/photo-1519904981063-b0cf448d479e',
  'https://images.unsplash.com/photo-1505142468610-359e7d316be0',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23',
];

interface ImageGallerySectionProps {
  selectedImages: string[];
  onChange: (images: string[]) => void;
}

export const ImageGallerySection = ({ selectedImages, onChange }: ImageGallerySectionProps) => {
  const toggleImage = (imageUrl: string) => {
    if (selectedImages.includes(imageUrl)) {
      onChange(selectedImages.filter((url) => url !== imageUrl));
    } else {
      onChange([...selectedImages, imageUrl]);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Image Gallery</CardTitle>
        <CardDescription>
          Select images for your tour ({selectedImages.length} selected)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((imageUrl) => {
            const isSelected = selectedImages.includes(imageUrl);
            return (
              <div
                key={imageUrl}
                className="relative group cursor-pointer"
                onClick={() => toggleImage(imageUrl)}
              >
                <div
                  className={cn(
                    'relative aspect-square rounded-lg overflow-hidden border-2 transition-all',
                    isSelected
                      ? 'border-primary shadow-lg scale-95'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  <img
                    src={imageUrl}
                    alt="Gallery"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={cn(
                      'absolute inset-0 bg-primary/20 transition-opacity',
                      isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                    )}
                  />
                  <div className="absolute top-2 right-2">
                    <Checkbox checked={isSelected} className="bg-background" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
