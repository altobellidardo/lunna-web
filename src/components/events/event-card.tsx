import { Event } from '@/types/events'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CalendarIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '../ui/button'

interface EventCardProps {
  event: Event;
}

const formatDate = (dateString: string | null) => {
  if (!dateString) return 'TBA'
  return new Date(dateString).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

export function EventCard ({ event }: EventCardProps) {
  return (
    <Card className='overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow duration-300'>
      <div className='relative h-48 w-full bg-muted'>
        {event.image
          ? (
            <Image
              src={event.image}
              alt={event.name}
              fill
              className='object-cover'
            />
            )
          : (
            <div className='flex items-center justify-center h-full text-muted-foreground'>
              No Image
            </div>
            )}
        <div className='absolute top-2 right-2'>
          <Badge variant={event.status === 'PUBLISHED' ? 'default' : 'secondary'}>
            {event.status}
          </Badge>
        </div>
      </div>
      <CardHeader>
        <CardTitle className='line-clamp-1'>{event.name}</CardTitle>
        <CardDescription className='line-clamp-2'>
          {event.descripcion || 'No description available'}
        </CardDescription>
      </CardHeader>
      <CardContent className='flex-grow space-y-2'>
        <div className='flex items-center text-sm text-muted-foreground'>
          <CalendarIcon className='mr-2 h-4 w-4' />
          <span>
            {formatDate(event.startDate)}
            {event.endDate ? ` - ${formatDate(event.endDate)}` : ''}
          </span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className='w-full'>
          <Link href={`/events/${event.slug}`}>Ver detalles</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
