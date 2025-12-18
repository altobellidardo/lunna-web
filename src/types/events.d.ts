export type EventStatusEnum = 'DRAFT' | 'PUBLISHED' | 'CANCELED'

export interface Event {
  id: string;
  name: string;
  slug: string;
  descripcion: string | null;
  url: string | null;
  image: string | null;
  startDate: string | null; // APIs usually return dates as strings
  endDate: string | null;   // APIs usually return dates as strings
  status: EventStatusEnum;
  producerId: string | null;
  createdAt: string;
  updatedAt: string;
}
