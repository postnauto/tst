import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { TourDay } from '@/types/tour';
import { Plus, Trash2 } from 'lucide-react';

interface ItinerarySectionProps {
  itinerary: TourDay[];
  onChange: (itinerary: TourDay[]) => void;
}

export const ItinerarySection = ({ itinerary, onChange }: ItinerarySectionProps) => {
  const addDay = () => {
    const newDay: TourDay = {
      dayTitle: '',
      dayDesc: '',
      tourConclude: false,
      dayOrder: itinerary.length + 1,
    };
    onChange([...itinerary, newDay]);
  };

  const removeDay = (index: number) => {
    const updated = itinerary.filter((_, i) => i !== index).map((day, i) => ({
      ...day,
      dayOrder: i + 1,
    }));
    onChange(updated);
  };

  const updateDay = (index: number, field: keyof TourDay, value: any) => {
    const updated = [...itinerary];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Itinerary</CardTitle>
            <CardDescription>Add daily schedule for the tour</CardDescription>
          </div>
          <Button type="button" onClick={addDay} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Day
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {itinerary.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            No itinerary added yet. Click "Add Day" to get started.
          </p>
        ) : (
          itinerary.map((day, index) => (
            <Card key={index}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Day {day.dayOrder}</CardTitle>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeDay(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor={`dayTitle-${index}`}>Day Title</Label>
                  <Input
                    id={`dayTitle-${index}`}
                    value={day.dayTitle}
                    onChange={(e) => updateDay(index, 'dayTitle', e.target.value)}
                    placeholder="e.g., Arrival and City Tour"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`dayDesc-${index}`}>Day Description</Label>
                  <Textarea
                    id={`dayDesc-${index}`}
                    value={day.dayDesc}
                    onChange={(e) => updateDay(index, 'dayDesc', e.target.value)}
                    rows={3}
                    placeholder="Describe the activities for this day..."
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id={`tourConclude-${index}`}
                    checked={day.tourConclude}
                    onCheckedChange={(checked) => updateDay(index, 'tourConclude', checked)}
                  />
                  <Label htmlFor={`tourConclude-${index}`} className="cursor-pointer">
                    Tour Concludes on this day
                  </Label>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </CardContent>
    </Card>
  );
};
