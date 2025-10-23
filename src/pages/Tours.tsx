import { useNavigate } from 'react-router-dom';
import { useTours } from '@/hooks/useTours';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Plus } from 'lucide-react';

const Tours = () => {
  const { tours } = useTours();
  const navigate = useNavigate();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tour Packages</h1>
          <p className="text-muted-foreground">Manage your travel offerings</p>
        </div>
        <Button onClick={() => navigate('/tours/create')}>
          <Plus className="h-4 w-4" />
          Create Tour
        </Button>
      </div>

      {tours.length === 0 ? (
        <Card>
          <CardContent className="flex min-h-[400px] flex-col items-center justify-center text-center">
            <PackageOpen className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No tours yet</h3>
            <p className="text-muted-foreground mb-4">Create your first tour package to get started</p>
            <Button onClick={() => navigate('/tours/create')}>
              <Plus className="h-4 w-4" />
              Create Tour
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <Card
              key={tour.id}
              className="cursor-pointer transition-all hover:shadow-lg"
              onClick={() => navigate(`/tours/${tour.id}`)}
            >
              <CardHeader className="p-0">
                <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-muted">
                  {tour.tourThumbnailUrl ? (
                    <img
                      src={tour.tourThumbnailUrl}
                      alt={tour.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <MapPin className="h-12 w-12 text-muted-foreground" />
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="mb-2 line-clamp-1">{tour.name}</CardTitle>
                <CardDescription className="mb-4 line-clamp-2">
                  {tour.description}
                </CardDescription>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  {formatDate(tour.startTime)}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {tour.startPlace} → {tour.endPlace}
                </div>
              </CardContent>
              <CardFooter className="flex items-center justify-between border-t p-4">
                <div className="text-2xl font-bold text-primary">
                  ${tour.displayPrice}
                </div>
                <Badge variant="secondary">
                  {tour.numberOfDays}D / {tour.numberOfNights}N
                </Badge>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

const PackageOpen = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
);

export default Tours;
