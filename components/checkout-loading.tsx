import { Loader2 } from "lucide-react"

interface CheckoutLoadingProps {
  isVisible: boolean
}

export function CheckoutLoading({ isVisible }: CheckoutLoadingProps) {
  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-8 shadow-xl max-w-sm mx-4 text-center">
        <div className="flex justify-center mb-4">
          <Loader2 className="h-8 w-8 animate-spin text-[#0A50D3]" />
        </div>
        <h3 className="text-lg font-semibold mb-2">Almost there!</h3>
        <p className="text-muted-foreground">Sending you to the checkout...</p>
      </div>
    </div>
  )
}
