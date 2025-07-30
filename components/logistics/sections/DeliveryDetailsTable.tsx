"use client"

import { format } from "date-fns"

interface DeliveryDetailsTableProps {
  pickup: any
}

export const DeliveryDetailsTable = ({ pickup }: DeliveryDetailsTableProps) => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 space-y-4 w-full">
      <h2 className="text-xl font-semibold text-orange-600 mb-4">Delivery Overview</h2>
      <table className="w-full text-sm table-auto border-collapse">
        <tbody>
          <TableRow label="Pickup Status" value={pickup.status} highlight />
          <TableRow label="Scheduled Time" value={pickup.scheduledTime ? format(new Date(pickup.scheduledTime), "PPpp") : "N/A"} />
          <TableRow label="Picked At" value={pickup.pickedAt ? format(new Date(pickup.pickedAt), "PPpp") : "Not picked yet"} />
          <TableRow label="Delivered At" value={pickup.deliveredAt ? format(new Date(pickup.deliveredAt), "PPpp") : "Not delivered yet"} />
          <TableRow label="Distance (Km)" value={pickup.distanceKm ? `${pickup.distanceKm.toFixed(2)} km` : "N/A"} />
          <TableRow
            label="Payment"
            value={pickup.payment?.[0]?.amount ? `$${pickup.payment[0].amount.toFixed(2)}` : "Pending"}
          />
          <TableRow label="Payment Status" value={pickup.paymentStatus} highlight={pickup.paymentStatus === "Paid"} />
          <TableRow
            label="Created At"
            value={pickup.createdAt ? format(new Date(pickup.createdAt), "PPpp") : "Unknown"}
          />
        </tbody>
      </table>
    </div>
  )
}

const TableRow = ({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) => (
  <tr className="border-b last:border-none">
    <td className="py-2 pr-4 font-medium text-gray-700 w-1/3">{label}:</td>
    <td className={`py-2 text-gray-900 ${highlight ? "font-semibold text-green-600" : ""}`}>{value}</td>
  </tr>
)
