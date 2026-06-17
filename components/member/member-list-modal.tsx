'use client'

import { useState, useEffect } from 'react'
import { Church, Member } from '@/lib/db/schema'
import { getMembers, addMember, updateMemberStatus, deleteMember } from '@/app/actions/crm'
import { Button } from '@/components/ui/button'
import { Plus, X, Trash2 } from 'lucide-react'

interface MemberListModalProps {
  church: Church
  isOpen: boolean
  onClose: () => void
  onUpdated: () => void
}

export default function MemberListModal({
  church,
  isOpen,
  onClose,
  onUpdated,
}: MemberListModalProps) {
  const [members, setMembers] = useState<Member[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    isFirstTimer: false,
  })

  useEffect(() => {
    if (isOpen) {
      loadMembers()
    }
  }, [isOpen, church.id])

  const loadMembers = async () => {
    try {
      const data = await getMembers(church.id)
      setMembers(data)
    } catch (error) {
      console.error('Error loading members:', error)
    }
  }

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await addMember({
        churchId: church.id,
        ...formData,
      })
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        isFirstTimer: false,
      })
      setShowAddForm(false)
      loadMembers()
      onUpdated()
    } catch (error) {
      console.error('Error adding member:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteMember = async (memberId: number) => {
    if (confirm('Are you sure you want to remove this member?')) {
      try {
        await deleteMember(memberId)
        loadMembers()
        onUpdated()
      } catch (error) {
        console.error('Error deleting member:', error)
      }
    }
  }

  const handleUpdateStatus = async (memberId: number, status: string) => {
    try {
      await updateMemberStatus(memberId, status)
      loadMembers()
      onUpdated()
    } catch (error) {
      console.error('Error updating member:', error)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-background border border-border rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">
            Members - {church.name}
          </h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!showAddForm ? (
            <>
              <Button
                size="sm"
                className="gap-2 mb-4 w-full"
                onClick={() => setShowAddForm(true)}
              >
                <Plus className="w-4 h-4" />
                Add Member
              </Button>

              {members.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No members yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {members.map((member) => (
                    <div
                      key={member.id}
                      className="bg-card border border-border rounded-lg p-4 flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">
                          {member.firstName} {member.lastName}
                          {member.isFirstTimer && (
                            <span className="ml-2 inline-block bg-orange-500/10 text-orange-600 text-xs px-2 py-1 rounded">
                              First-Timer
                            </span>
                          )}
                        </h3>
                        {member.email && (
                          <p className="text-sm text-muted-foreground">
                            {member.email}
                          </p>
                        )}
                        <div className="mt-2 flex gap-2">
                          <select
                            value={member.status}
                            onChange={(e) =>
                              handleUpdateStatus(member.id, e.target.value)
                            }
                            className="text-xs bg-background border border-border rounded px-2 py-1 text-foreground"
                          >
                            <option value="pending">Pending</option>
                            <option value="contacted">Contacted</option>
                            <option value="member">Member</option>
                            <option value="inactive">Inactive</option>
                          </select>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteMember(member.id)}
                        className="text-red-600 hover:bg-red-500/10 p-2 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <form onSubmit={handleAddMember} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        firstName: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="First name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        lastName: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Phone number"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isFirstTimer}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      isFirstTimer: e.target.checked,
                    })
                  }
                  className="w-4 h-4"
                />
                <span className="text-sm font-medium text-foreground">
                  First-Timer
                </span>
              </label>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setShowAddForm(false)
                    setFormData({
                      firstName: '',
                      lastName: '',
                      email: '',
                      phone: '',
                      isFirstTimer: false,
                    })
                  }}
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={isLoading}>
                  {isLoading ? 'Adding...' : 'Add Member'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
