// Define types for driver, donor, and receiver objects

interface Pickup {
  price?: number;
  expiryDate?: string;
}

interface Driver {
  pickupsAssigned?: Pickup[];
}

interface Donor {
  donations?: { expiryDate: string }[];
}

interface Receiver {
  receivedCount: number;
  amountSpent: number;
}

// Function to get driver statistics
export function getDriverStats(driver: Driver) {
  const assigned = driver.pickupsAssigned?.length || 0;
  const totalEarnings = driver.pickupsAssigned?.reduce((sum: number, p: Pickup) => sum + (p.price || 0), 0) || 0;
  return { assigned, totalEarnings };
}

// Function to get donor statistics
export function getDonorStats(donor: Donor) {
  const total = donor.donations?.length || 0;
  const expired = donor.donations?.filter((d: { expiryDate: string }) => new Date(d.expiryDate) < new Date()).length || 0;
  return { total, expired };
}

// Function to get receiver statistics
export function getReceiverStats(receiver: Receiver) {
  const receivedCount = receiver.receivedCount || 0;
  const amountSpent = receiver.amountSpent || 0;
  return { receivedCount, amountSpent };
}
