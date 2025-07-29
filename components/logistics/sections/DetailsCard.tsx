"use client"

interface DetailsCardProps {
  sessionRole: string
  donor: any
  requester: any
  driver: any
}

export const DetailsCard = ({ sessionRole, donor, requester, driver }: DetailsCardProps) => {
  const renderDetails = () => {
    switch (sessionRole) {
      case "driver":
        return (
          <>
            <h3 className="text-lg font-bold">Requester Details</h3>
            <p>Name: {requester.name}</p>
            <p>Address: {requester.address}</p>
            <hr className="my-2" />
            <h3 className="text-lg font-bold">Donor Details</h3>
            <p>Name: {donor.name}</p>
            <p>Address: {donor.address}</p>
          </>
        )
      case "donor":
        return (
          <>
            <h3 className="text-lg font-bold">Driver Details</h3>
            <p>Name: {driver?.name || "Not assigned yet"}</p>
            <p>Phone: {driver?.phone || "N/A"}</p>
          </>
        )
      case "receiver":
        return (
          <>
            <h3 className="text-lg font-bold">Driver Details</h3>
            <p>Name: {driver?.name || "Not assigned yet"}</p>
            <p>Phone: {driver?.phone || "N/A"}</p>
          </>
        )
      default:
        return <p>Unsupported role</p>
    }
  }

  return (
    <div className="bg-white shadow rounded-xl p-4 space-y-2">
      {renderDetails()}
    </div>
  )
}
