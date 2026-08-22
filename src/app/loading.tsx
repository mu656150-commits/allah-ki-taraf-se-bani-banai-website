import { Skeleton } from '@/components/Skeleton'

export default function Loading() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      <div className="container relative z-10 text-center space-y-6">
        <Skeleton className="h-16 md:h-24 w-4/5 mx-auto rounded" />
        <Skeleton className="h-6 md:h-8 w-3/4 mx-auto rounded" />
        <div className="flex justify-center gap-4 pt-4">
          <Skeleton className="h-12 w-40 rounded-lg" />
          <Skeleton className="h-12 w-40 rounded-lg" />
        </div>
      </div>
    </section>
  )
}
