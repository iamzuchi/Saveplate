// lib/logistics/stats.ts
export function getDriverStats(driver: any) {
  const assigned = driver.pickupsAssigned?.length || 0
  const totalEarnings = driver.pickupsAssigned?.reduce((sum: number, p: any) => sum + (p.price || 0), 0)
  return { assigned, totalEarnings }
}

export function getDonorStats(donor: any) {
  const total = donor.donations?.length || 0
  const expired = donor.donations?.filter((d: any) => new Date(d.expiryDate) < new Date()).length || 0
  return { total, expired }
}

export function getReceiverStats(receiver: any) {
  const receivedCount = receiver.receivedCount || 0
  const amountSpent = receiver.amountSpent || 0
  return { receivedCount, amountSpent }
}
