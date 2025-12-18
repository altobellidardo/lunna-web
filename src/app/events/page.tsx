import type { Event } from '@/types/events'
import { EventCard } from '@/components/events/event-card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

async function getTrendingEvents (): Promise<Event[]> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'

  try {
    const res = await fetch(`${baseUrl}/api/events/trending`, {
      cache: 'no-store'
    })

    if (!res.ok) {
      console.error('Failed to fetch events', res.status, res.statusText)
      return []
    }

    return res.json()
  } catch (error) {
    console.error('Error fetching events:', error)
    return []
  }
}

export default async function EventsPage () {
  // const events = await getTrendingEvents()
  const events = []

  return (
    <div className='container mx-auto py-8'>
      <h1 className='text-3xl font-bold mb-6'>Eventos Destacados</h1>
      <div>
        <Link href='/events/create'>
          <Button variant='outline'>
            Crear Evento
          </Button>
        </Link>
      </div>

      {events.length === 0
        ? (
          <div className='text-center py-10'>
            <p className='text-muted-foreground'>No hay eventos destacados en este momento.</p>
          </div>
          )
        : (
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          )}
    </div>
  )
}
