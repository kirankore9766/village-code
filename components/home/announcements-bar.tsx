import { Bell } from 'lucide-react'
import { announcements } from '@/lib/data'

export function AnnouncementsBar() {
  return (
    <section className="border-y border-border bg-accent/15">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <span className="flex shrink-0 items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">
          <Bell className="size-4" /> Latest
        </span>
        <div className="group relative flex-1 overflow-hidden">
          <div className="flex animate-[marquee_28s_linear_infinite] gap-10 whitespace-nowrap group-hover:[animation-play-state:paused]">
            {[...announcements, ...announcements].map((a, i) => (
              <span key={`${a.id}-${i}`} className="text-sm text-foreground/80">
                <span className="font-medium text-primary">[{a.tag}]</span> {a.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
