import Link from 'next/link'
import { ArrowRight, Award, CalendarDays, MapPin } from 'lucide-react'
import { events, toppers } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function Highlights() {
  const featuredToppers = toppers.slice(0, 3)
  const upcoming = [...events]
    .filter((e) => new Date(e.date) >= new Date('2026-06-20'))
    .sort((a, b) => +new Date(a.date) - +new Date(b.date))
    .slice(0, 3)

  return (
    <section className="bg-sidebar">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-heading text-2xl font-extrabold">
              <Award className="size-6 text-primary" /> Star Performers
            </h2>
            <Button render={<Link href="/toppers" />} variant="ghost" size="sm">
              All toppers <ArrowRight className="size-4" />
            </Button>
          </div>
          <div className="space-y-3">
            {featuredToppers.map((t) => (
              <Card key={t.id} className="overflow-hidden py-0">
                <CardContent className="flex items-center gap-4 p-4">
                  <img
                    src={t.photo || '/placeholder.svg'}
                    alt={t.name}
                    className="size-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate font-heading font-bold">{t.name}</h3>
                      <Badge variant="secondary">{t.level}</Badge>
                    </div>
                    <p className="truncate text-sm text-muted-foreground">{t.institution}</p>
                    <p className="truncate text-xs text-muted-foreground">{t.achievement}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-heading text-xl font-extrabold text-primary">{t.percentage}%</p>
                    <p className="text-xs text-muted-foreground">{t.year}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-heading text-2xl font-extrabold">
              <CalendarDays className="size-6 text-primary" /> Upcoming Events
            </h2>
            <Button render={<Link href="/events" />} variant="ghost" size="sm">
              All events <ArrowRight className="size-4" />
            </Button>
          </div>
          <div className="space-y-3">
            {upcoming.map((e) => (
              <Card key={e.id} className="overflow-hidden py-0">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <span className="font-heading text-xl font-extrabold leading-none">
                      {new Date(e.date).getDate()}
                    </span>
                    <span className="text-xs uppercase">
                      {new Date(e.date).toLocaleDateString('en-IN', { month: 'short' })}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate font-heading font-bold">{e.title}</h3>
                      <Badge variant="secondary">{e.category}</Badge>
                    </div>
                    <p className="flex items-center gap-1 truncate text-sm text-muted-foreground">
                      <MapPin className="size-3.5" /> {e.location}
                    </p>
                    <p className="text-xs text-muted-foreground">{formatDate(e.date)}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
