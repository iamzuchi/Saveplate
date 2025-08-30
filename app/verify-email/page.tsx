import { Suspense } from "react"
import VerifyEmailPage from "./VerifyEmailClient"

export const dynamic = 'force-dynamic'

export default function Page() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
      <VerifyEmailPage />
    </Suspense>
  )
}
