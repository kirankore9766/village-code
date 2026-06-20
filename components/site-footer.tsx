import Link from 'next/link'
import { Leaf, Globe, Camera, Send, MessageCircle, Mail, MapPin, Phone } from 'lucide-react'
import { navLinks } from '@/lib/nav'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-sidebar text-sidebar-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Leaf className="size-5" />
            </span>
            <span className="font-heading text-base font-extrabold">Wazar Village</span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">
            The official digital portal of Wazar Village — connecting our community,
            students, and farmers in one place.
          </p>
          <div className="mt-4 flex gap-2">
            {[
              { icon: Globe, label: 'Facebook' },
              { icon: Camera, label: 'Instagram' },
              { icon: MessageCircle, label: 'Twitter' },
              { icon: Send, label: 'WhatsApp' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.slice(1, 7).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted-foreground transition-colors hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold">Resources</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/library" className="text-muted-foreground transition-colors hover:text-primary">Digital Library</Link></li>
            <li><Link href="/education" className="text-muted-foreground transition-colors hover:text-primary">Scholarships</Link></li>
            <li><Link href="/articles" className="text-muted-foreground transition-colors hover:text-primary">Articles</Link></li>
            <li><Link href="/weather" className="text-muted-foreground transition-colors hover:text-primary">Farmer Weather</Link></li>
            <li><Link href="/admin/login" className="text-muted-foreground transition-colors hover:text-primary">Admin Login</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              Gram Panchayat Office, Wazar, Maharashtra 415000
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-primary" /> +91 20 1234 5678
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-primary" /> contact@wazarvillage.in
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Wazar Village Portal. Built for the community.
        </div>
      </div>
    </footer>
  )
}
