model Event {
  id String @id @default(uuid())

  name       String
  slug         String    @unique
  descripcion  String?
  url          String?
  image       String?
  startDate  DateTime?
  endDate    DateTime?
  status       EventStatusEnum @default(DRAFT)

  producerId String?
  producer   Producer? @relation(fields: [producerId], references: [id])

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([slug])
  @@index([startDate])
}

enum EventStatusEnum {
  DRAFT
  PUBLISHED
  CANCELED
}

import { t } from 'elysia'
import { DateSchema, descriptionSchema, nameSchema, SlugSchema, urlSchema, UuidSchema } from '@/lib/validation'

export abstract class EventModel {
  static EventBase = t.Object({
    id: UuidSchema,
    name: nameSchema,
    slug: SlugSchema,
    descripcion: t.Optional(descriptionSchema),
    url: t.Optional(urlSchema),
    image: t.Optional(urlSchema),
    startDate: t.Optional(DateSchema),
    endDate: t.Optional(DateSchema),
    organizadorId: UuidSchema,
  })

  static FiltersEvent = t.Composite([
    t.Partial(
      t.Pick(this.EventBase, ['name', 'slug', 'organizadorId', 'id'])
    ),
    t.Object({
      startDate: t.Optional(DateSchema),
      endDate: t.Optional(DateSchema),
    })
  ])

  static CreateEvent = t.Composite([
    t.Omit(this.EventBase, ['id', 'organizadorId']),
    t.Object({
      organizadorId: t.Optional(UuidSchema)
    })
  ])
}

export type Event = typeof EventModel.EventBase.static
export type FiltersEvent = typeof EventModel.FiltersEvent.static
export type CreateEvents = typeof EventModel.CreateEvent.static


///

import { z } from 'zod'

export const EventSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  slug: z.string().min(3, 'El slug debe tener al menos 3 caracteres'),
  descripcion: z.string().optional(),
  url: z.string().optional(),
  image: z.string().optional(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  organizadorId: z.string().optional(),
})
