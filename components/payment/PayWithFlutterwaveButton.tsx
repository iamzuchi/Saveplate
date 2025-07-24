"use client"

import { FlutterWaveButton } from "flutterwave-react-v3"
import { useRouter } from "next/navigation"

interface PayWithFlutterwaveButtonProps {
  pickup: {
    id: string
    price: number
    requester: {
      name: string
      email: string
      phone?: string
    }
  }
}

export const PayWithFlutterwaveButton = ({ pickup }: PayWithFlutterwaveButtonProps) => {
  const router = useRouter()

  const config = {
    public_key: process.env.NEXT_PUBLIC_FLW_PUBLIC_KEY!,
    tx_ref: `${pickup.id}-${Date.now()}`,
    amount: pickup.price,
    currency: "NGN",
    payment_options: "card,ussd,banktransfer",
    customer: {
      email: pickup.requester.email,
      name: pickup.requester.name,
      phone_number: pickup.requester.phone || "0000000000", // fallback if missing
    },
    customizations: {
      title: "SavePlate Food Rescue Payment",
      description: "Delivery payment to assigned driver",
      logo: "/logo.png",
    },
    callback: async (response: any) => {
      console.log("Payment successful:", response)
      // You can call your backend to confirm payment here
      await fetch(`/api/payments/confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transactionId: response.transaction_id,
          pickupId: pickup.id,
        }),
      })
      router.refresh()
    },
    onClose: () => {
      console.log("Payment popup closed")
    },
  }

  return <FlutterWaveButton {...config} />
}
