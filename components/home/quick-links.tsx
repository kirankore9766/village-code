import Link from 'next/link'
import {
  Users,
  GraduationCap,
  CalendarDays,
  BookOpen,
  CloudSun,
  Newspaper,
  Library,
  School,
} from 'lucide-react'

const links = [
  { href: '/people', label: 'Village People', desc: 'Resident directory', icon: Users },
  { href: '/toppers', label: 'Student Toppers', desc: 'Our achievers', icon: GraduationCap },
  { href: '/events', label: 'Events', desc: 'Festivals & activities', icon: CalendarDays },
  { href: '/education', label: 'Education', desc: 'Schools & scholarships', icon: School },
  { href: '/weather', label: 'Farmer Weather', desc: 'Live forecast', icon: CloudSun },
  { href: '/articles', label: 'Articles', desc: 'Guides & news', icon: Newspaper },
  { href: '/library', label: 'Digital Library', desc: 'Books & notes', icon: Library },
  { href: '/about', label: 'About Village', desc: 'Our story', icon: BookOpen },
]

export function QuickLinks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance">
          Explore the Portal
        </h2>
        <p className="mt-2 text-muted-foreground">
          Quick access to everything happening in Wazar Village.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {links.map(({ href, label, desc, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
          >
            <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="size-5" />
            </span>
            <div>
              <h3 className="font-heading font-bold">{label}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
