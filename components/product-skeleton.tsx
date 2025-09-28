import { Card, CardContent } from "@/components/ui/card"

export function ProductSkeleton() {
  return (
    <Card className="rounded-2xl border-2">
      <CardContent className="p-4">
        <div className="aspect-square mb-4 bg-muted rounded-xl animate-pulse shadow-sm" />

        <div className="space-y-3">
          <div className="h-4 bg-muted rounded-full animate-pulse w-16" />
          <div className="h-4 bg-muted rounded-full animate-pulse w-full" />
          <div className="h-4 bg-muted rounded-full animate-pulse w-3/4" />
          <div className="h-3 bg-muted rounded-full animate-pulse w-20" />
          <div className="h-5 bg-muted rounded-full animate-pulse w-20" />
        </div>
      </CardContent>
    </Card>
  )
}
