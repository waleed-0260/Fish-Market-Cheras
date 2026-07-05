import { cn } from "@/lib/utils"
import { Fish } from "lucide-react"

interface PlaceholderImageProps {
  variant?: "dark" | "light"
  className?: string
  label?: string
}

export function PlaceholderImage({
  variant = "light",
  className,
  label,
}: PlaceholderImageProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 overflow-hidden",
        variant === "dark" ? "bg-gray-700" : "bg-gray-200",
        className
      )}
    >
      <Fish
        className={cn(
          "size-8 opacity-40",
          variant === "dark" ? "text-gray-400" : "text-gray-500"
        )}
      />
      {label && (
        <span
          className={cn(
            "px-2 text-center text-xs opacity-50",
            variant === "dark" ? "text-gray-300" : "text-gray-600"
          )}
        >
          {label}
        </span>
      )}
    </div>
  )
}
