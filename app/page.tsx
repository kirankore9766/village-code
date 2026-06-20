import { Hero } from '@/components/home/hero'
import { AnnouncementsBar } from '@/components/home/announcements-bar'
import { QuickLinks } from '@/components/home/quick-links'
import { Highlights } from '@/components/home/highlights'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AnnouncementsBar />
      <QuickLinks />
      <Highlights />
    </>
  )
}
