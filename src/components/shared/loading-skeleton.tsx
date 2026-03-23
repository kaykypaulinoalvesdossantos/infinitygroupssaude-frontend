import * as React from 'react'
import { Skeleton } from '@/components/atoms/feedback/skeleton'

export function PatientListSkeleton() {
  return (
    <div className="flex flex-col gap-4 w-full">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-black/5 bg-white shadow-sm">
          <Skeleton className="w-12 h-12 rounded-full shrink-0" />
          <div className="flex flex-col gap-2 flex-1">
            <Skeleton className="h-5 w-48 rounded" />
            <Skeleton className="h-4 w-32 rounded" />
          </div>
          <Skeleton className="w-8 h-8 rounded-full shrink-0 ml-auto" />
        </div>
      ))}
    </div>
  )
}

export function AppointmentListSkeleton() {
  return (
    <div className="flex flex-col gap-3 w-full">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-3 p-5 rounded-2xl border border-black/5 bg-white shadow-sm">
          <div className="flex justify-between items-start">
            <Skeleton className="h-6 w-32 rounded" />
            <Skeleton className="h-5 w-16 rounded-full" />
          </div>
          <div className="flex flex-col gap-2 mt-2">
            <Skeleton className="h-4 w-48 rounded" />
            <Skeleton className="h-4 w-40 rounded" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function StatCardsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-4 p-6 rounded-2xl border border-black/5 bg-white shadow-sm">
          <Skeleton className="h-5 w-24 rounded" />
          <Skeleton className="h-10 w-20 rounded" />
          <Skeleton className="h-3 w-32 rounded mt-2" />
        </div>
      ))}
    </div>
  )
}

export function RecordFormSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-start">
      <div className="lg:col-span-3 flex flex-col gap-4">
        <Skeleton className="h-64 rounded-[24px]" />
        <Skeleton className="h-40 rounded-[24px]" />
      </div>
      <div className="lg:col-span-6 flex flex-col gap-6 bg-white p-6 rounded-[32px] border border-black/5">
        <Skeleton className="h-8 w-40 rounded mb-4" />
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-32 rounded-xl" />
      </div>
      <div className="lg:col-span-3 flex flex-col gap-4">
        <Skeleton className="h-48 rounded-[24px]" />
      </div>
    </div>
  )
}
