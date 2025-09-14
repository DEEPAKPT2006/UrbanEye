import Image from 'next/image';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function MapPage() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-view');

  return (
    <>
      <PageHeader
        title="Live Issue Map"
        description="View real-time reports from your community."
      />
      <Card>
        <CardContent className="p-2">
          {mapImage ? (
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                fill
                className="object-cover rounded-md"
                data-ai-hint={mapImage.imageHint}
              />
            </div>
          ) : (
            <div className="flex items-center justify-center h-96 bg-muted rounded-md">
              <p>Map image not found.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
