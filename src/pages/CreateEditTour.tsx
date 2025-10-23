import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTours } from '@/hooks/useTours';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft } from 'lucide-react';
import { Tour } from '@/types/tour';
import { ItinerarySection } from '@/components/tour/ItinerarySection';
import { ImageGallerySection } from '@/components/tour/ImageGallerySection';

const CreateEditTour = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTour, addTour, updateTour } = useTours();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    displayPrice: 0,
    startTime: '',
    endTime: '',
    startPlace: '',
    endPlace: '',
    tourThumbnailUrl: '',
    numberOfDays: 0,
    numberOfNights: 0,
    places: '',
    vendorId: 0,
    includesFood: false,
    includesHotel: false,
    includesGuide: false,
    includesTrain: false,
    includesBus: false,
    includesBoat: false,
    includesTent: false,
    includesFlight: false,
    includesHelicopter: false,
    youtubeVideoId: '',
    bookingUrl: '',
    itinerary: [],
    selectedImages: [],
  });

  useEffect(() => {
    if (id) {
      const tour = getTour(id);
      if (tour) {
        setFormData({
          name: tour.name,
          description: tour.description,
          displayPrice: tour.displayPrice,
          startTime: tour.startTime,
          endTime: tour.endTime,
          startPlace: tour.startPlace,
          endPlace: tour.endPlace,
          tourThumbnailUrl: tour.tourThumbnailUrl,
          numberOfDays: tour.numberOfDays,
          numberOfNights: tour.numberOfNights,
          places: tour.places,
          vendorId: tour.vendorId,
          includesFood: tour.includesFood,
          includesHotel: tour.includesHotel,
          includesGuide: tour.includesGuide,
          includesTrain: tour.includesTrain,
          includesBus: tour.includesBus,
          includesBoat: tour.includesBoat,
          includesTent: tour.includesTent,
          includesFlight: tour.includesFlight,
          includesHelicopter: tour.includesHelicopter,
          youtubeVideoId: tour.youtubeVideoId,
          bookingUrl: tour.bookingUrl,
          itinerary: tour.itinerary || [],
          selectedImages: tour.selectedImages || [],
        });
      }
    }
  }, [id, getTour]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (id) {
        updateTour(id, formData);
        toast({
          title: "Success",
          description: "Tour package updated successfully",
        });
      } else {
        addTour(formData);
        toast({
          title: "Success",
          description: "Tour package created successfully",
        });
      }
      navigate('/tours');
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: keyof typeof formData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div>
        <Button
          variant="ghost"
          onClick={() => navigate('/tours')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Tours
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">
          {id ? 'Edit' : 'Create'} Tour Package
        </h1>
        <p className="text-muted-foreground">
          {id ? 'Update' : 'Add'} tour package details
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Essential details about the tour</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="displayPrice">Display Price *</Label>
                  <Input
                    id="displayPrice"
                    type="number"
                    value={formData.displayPrice}
                    onChange={(e) => handleChange('displayPrice', parseFloat(e.target.value))}
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  rows={4}
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="startTime">Start Time *</Label>
                  <Input
                    id="startTime"
                    type="datetime-local"
                    value={formData.startTime}
                    onChange={(e) => handleChange('startTime', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime">End Time *</Label>
                  <Input
                    id="endTime"
                    type="datetime-local"
                    value={formData.endTime}
                    onChange={(e) => handleChange('endTime', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="startPlace">Start Place *</Label>
                  <Input
                    id="startPlace"
                    value={formData.startPlace}
                    onChange={(e) => handleChange('startPlace', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endPlace">End Place *</Label>
                  <Input
                    id="endPlace"
                    value={formData.endPlace}
                    onChange={(e) => handleChange('endPlace', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="numberOfDays">Number of Days *</Label>
                  <Input
                    id="numberOfDays"
                    type="number"
                    value={formData.numberOfDays}
                    onChange={(e) => handleChange('numberOfDays', parseInt(e.target.value))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="numberOfNights">Number of Nights *</Label>
                  <Input
                    id="numberOfNights"
                    type="number"
                    value={formData.numberOfNights}
                    onChange={(e) => handleChange('numberOfNights', parseInt(e.target.value))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vendorId">Vendor ID</Label>
                  <Input
                    id="vendorId"
                    type="number"
                    value={formData.vendorId}
                    onChange={(e) => handleChange('vendorId', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="places">Places (comma-separated)</Label>
                <Input
                  id="places"
                  value={formData.places}
                  onChange={(e) => handleChange('places', e.target.value)}
                  placeholder="Paris, London, Rome"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Media & Links</CardTitle>
              <CardDescription>Images and booking information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tourThumbnailUrl">Thumbnail URL</Label>
                <Input
                  id="tourThumbnailUrl"
                  type="url"
                  value={formData.tourThumbnailUrl}
                  onChange={(e) => handleChange('tourThumbnailUrl', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="youtubeVideoId">YouTube Video ID</Label>
                <Input
                  id="youtubeVideoId"
                  value={formData.youtubeVideoId}
                  onChange={(e) => handleChange('youtubeVideoId', e.target.value)}
                  placeholder="dQw4w9WgXcQ"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bookingUrl">Booking URL</Label>
                <Input
                  id="bookingUrl"
                  type="url"
                  value={formData.bookingUrl}
                  onChange={(e) => handleChange('bookingUrl', e.target.value)}
                  placeholder="https://booking.example.com"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Inclusions</CardTitle>
              <CardDescription>What's included in this package</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  { key: 'includesFood', label: 'Food' },
                  { key: 'includesHotel', label: 'Hotel' },
                  { key: 'includesGuide', label: 'Guide' },
                  { key: 'includesTrain', label: 'Train' },
                  { key: 'includesBus', label: 'Bus' },
                  { key: 'includesBoat', label: 'Boat' },
                  { key: 'includesTent', label: 'Tent' },
                  { key: 'includesFlight', label: 'Flight' },
                  { key: 'includesHelicopter', label: 'Helicopter' },
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center space-x-2">
                    <Checkbox
                      id={key}
                      checked={formData[key as keyof typeof formData] as boolean}
                      onCheckedChange={(checked) => handleChange(key as keyof typeof formData, checked)}
                    />
                    <Label htmlFor={key} className="cursor-pointer">
                      {label}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <ItinerarySection
            itinerary={formData.itinerary}
            onChange={(itinerary) => handleChange('itinerary', itinerary)}
          />

          <ImageGallerySection
            selectedImages={formData.selectedImages}
            onChange={(images) => handleChange('selectedImages', images)}
          />

          <div className="flex gap-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : id ? 'Update Tour' : 'Create Tour'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/tours')}
            >
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateEditTour;
