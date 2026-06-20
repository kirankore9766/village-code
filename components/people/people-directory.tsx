'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { residents, type Resident } from '@/lib/data'
import { Search, Phone, MapPin, GraduationCap, Briefcase, Users, EyeOff } from 'lucide-react'

const occupations = ['All', ...Array.from(new Set(residents.map((r) => r.occupation)))]

export function PeopleDirectory() {
  const [query, setQuery] = useState('')
  const [occupation, setOccupation] = useState('All')
  const [selected, setSelected] = useState<Resident | null>(null)

  const filtered = useMemo(() => {
    return residents.filter((r) => {
      const matchesQuery =
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.address.toLowerCase().includes(query.toLowerCase()) ||
        r.occupation.toLowerCase().includes(query.toLowerCase())
      const matchesOccupation = occupation === 'All' || r.occupation === occupation
      return matchesQuery && matchesOccupation
    })
  }, [query, occupation])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, occupation, or address..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={occupation} onValueChange={setOccupation}>
          <SelectTrigger className="sm:w-56">
            <SelectValue placeholder="Occupation" />
          </SelectTrigger>
          <SelectContent>
            {occupations.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {residents.length} residents
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((r) => (
          <Card
            key={r.id}
            className="overflow-hidden transition-shadow hover:shadow-lg"
          >
            <div className="relative aspect-[4/3] bg-muted">
              <Image
                src={r.photo || '/placeholder.svg'}
                alt={`Photo of ${r.name}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <CardContent className="space-y-3 p-4">
              <div>
                <h3 className="font-heading text-lg font-semibold">{r.name}</h3>
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Briefcase className="size-3.5" /> {r.occupation}
                </p>
              </div>
              <div className="space-y-1.5 text-sm">
                <p className="flex items-center gap-1.5 text-muted-foreground">
                  <GraduationCap className="size-3.5 shrink-0" /> {r.education}
                </p>
                <p className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0" /> {r.address}
                </p>
                <p className="flex items-center gap-1.5 text-muted-foreground">
                  <Phone className="size-3.5 shrink-0" />
                  {r.phoneVisible ? (
                    r.phone
                  ) : (
                    <span className="inline-flex items-center gap-1 italic">
                      <EyeOff className="size-3.5" /> Hidden by admin
                    </span>
                  )}
                </p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <Badge variant="secondary" className="gap-1">
                  <Users className="size-3" /> {r.family.length} family
                </Badge>
                <Button variant="ghost" size="sm" onClick={() => setSelected(r)}>
                  Family details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-lg border border-dashed py-16 text-center text-muted-foreground">
          No residents match your search.
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4"
          onClick={() => setSelected(null)}
        >
          <Card
            className="w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center gap-3">
                <div className="relative size-14 overflow-hidden rounded-full bg-muted">
                  <Image
                    src={selected.photo || '/placeholder.svg'}
                    alt={selected.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold">{selected.name}</h3>
                  <p className="text-sm text-muted-foreground">{selected.occupation}</p>
                </div>
              </div>
              <div>
                <h4 className="mb-2 text-sm font-semibold">Family Members</h4>
                <ul className="space-y-1.5">
                  {selected.family.map((m, i) => (
                    <li
                      key={i}
                      className="flex items-center justify-between rounded-md bg-muted/60 px-3 py-2 text-sm"
                    >
                      <span>{m.name}</span>
                      <Badge variant="outline">{m.relation}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
              <Button className="w-full" onClick={() => setSelected(null)}>
                Close
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
