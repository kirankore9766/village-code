import Link from 'next/link'
import { ArrowRight, Users, Sprout } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/village-hero.png"
          alt="Aerial view of Wazar Village with green farmland and hills"
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <Sprout className="size-4" /> Welcome to our community
          </span>
          <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Wazar Village Portal
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground sm:text-xl">
            One digital home for our people, students, farmers and traditions.
            Stay informed about events, education, weather and everything that
            keeps our village thriving.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button render={<Link href="/people" />} size="lg">
              Explore the Village <ArrowRight className="size-4" />
            </Button>
            <Button
              render={<Link href="/weather" />}
              size="lg"
              variant="outline"
              className="bg-background/60"
            >
              <Users className="size-4" /> Farmer Weather
            </Button>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              { label: 'Residents', value: '2,400+' },
              { label: 'Students', value: '650+' },
              { label: 'Farms', value: '320+' },
            ].map((s) => (
              <div key={s.label}>
                <dt className="text-sm text-muted-foreground">{s.label}</dt>
                <dd className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
