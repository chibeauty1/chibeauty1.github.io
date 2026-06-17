'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Church } from '@/lib/db/schema'
import { Plus } from 'lucide-react'
import ChurchModal from '@/components/church/church-modal'
import ChurchCard from '@/components/church/church-card'

interface ChurchOverviewProps {
  churches: Church[]
}

export default function ChurchOverview({ churches }: ChurchOverviewProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const handleChurchAdded = () => {
    setIsModalOpen(false)
    setRefreshKey((k) => k + 1)
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Church Network</h3>
        <Button
          size="sm"
          className="gap-2"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus className="w-4 h-4" />
          Add Church
        </Button>
      </div>

      {churches.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            No churches added yet. Create your first church to get started.
          </p>
          <Button onClick={() => setIsModalOpen(true)}>Add First Church</Button>
        </div>
      ) : (
        <div className="space-y-4">
          {churches.map((church) => (
            <ChurchCard
              key={`${church.id}-${refreshKey}`}
              church={church}
              onUpdated={() => setRefreshKey((k) => k + 1)}
            />
          ))}
        </div>
      )}

      <ChurchModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onChurchAdded={handleChurchAdded}
      />
    </div>
  )
}
