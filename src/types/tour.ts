export interface TourDay {
  dayTitle: string;
  dayDesc: string;
  tourConclude: boolean;
  dayOrder: number;
}

export interface Tour {
  id: string;
  name: string;
  description: string;
  displayPrice: number;
  startTime: string;
  endTime: string;
  startPlace: string;
  endPlace: string;
  tourThumbnailUrl: string;
  numberOfDays: number;
  numberOfNights: number;
  places: string;
  vendorId: number;
  includesFood: boolean;
  includesHotel: boolean;
  includesGuide: boolean;
  includesTrain: boolean;
  includesBus: boolean;
  includesBoat: boolean;
  includesTent: boolean;
  includesFlight: boolean;
  includesHelicopter: boolean;
  youtubeVideoId: string;
  bookingUrl: string;
  itinerary: TourDay[];
  selectedImages: string[];
  createdAt: string;
}
