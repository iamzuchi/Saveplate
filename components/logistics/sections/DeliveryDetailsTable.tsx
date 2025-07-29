"use client"

interface DeliveryDetailsTableProps {
  pickup: any
}

export const DeliveryDetailsTable = ({ pickup }: DeliveryDetailsTableProps) => {
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h3 className="font-semibold text-lg mb-2">Delivery Details</h3>
      <table className="w-full text-sm">
        <tbody>
          <tr>
            <td className="py-1 font-medium">Pickup Status:</td>
            <td>{pickup.status}</td>
          </tr>
          <tr>
            <td className="py-1 font-medium">Scheduled Time:</td>
            <td>{pickup.scheduledTime || "N/A"}</td>
          </tr>
          <tr>
            <td className="py-1 font-medium">Payment:</td>
            <td>{pickup.payment?.amount ? `$${pickup.payment.amount}` : "Pending"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
