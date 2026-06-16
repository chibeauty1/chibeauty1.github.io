'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Church } from '@/lib/db/schema'
import { Users, MapPin, Phone } from 'lucide-react'
import MemberListModal from '@/components/member/member-list-modal'

interface ChurchCardProps {
  church: Church
  onUpdated: () => void
}

export default function ChurchCard({ church, onUpdated }: ChurchCardProps) {
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false)

  return (
    <>
      <div className="bg-background border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="font-semibold text-foreground">{church.name}</h4>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
              <MapPin className="w-4 h-4" />
              {church.location}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-blue-500/5 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">Total Members</p>
            <p className="text-lg font-bold text-foreground">{church.totalMembers}</p>
          </div>
          <div className="bg-orange-500/5 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">First-Timers</p>
            <p className="text-lg font-bold text-orange-600">
              {church.firstTimersCount}
            </p>
          </div>
        </div>

        {(church.phone || church.email) && (
          <div className="space-y-1 text-sm text-muted-foreground mb-4 pb-4 border-b border-border">
            {church.phone && <p>📞 {church.phone}</p>}
            {church.email && <p>✉️ {church.email}</p>}
          </div>
        )}

        <Button
          size="sm"
          className="w-full gap-2"
          variant="default"
          onClick={() => setIsMemberModalOpen(true)}
        >
          <Users className="w-4 h-4" />
          Manage Members
        </Button>
      </div>

      <MemberListModal
        church={church}
        isOpen={isMemberModalOpen}
        onClose={() => setIsMemberModalOpen(false)}
        onUpdated={onUpdated}
      />
    </>
  )
}
