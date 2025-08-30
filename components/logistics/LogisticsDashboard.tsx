
import { DeliveryDetailsTable } from "./sections/DeliveryDetailsTable"
import { DetailsCard } from "./sections/DetailsCard"
import LocationTracker from "./sections/LocationTracker"
import { MapSection } from "./sections/MapSection"
import { StatsCardsSection } from "./sections/StatsCardsSection"

interface LogisticsDashboardProps {
  pickupId: string
  sessionRole: string
  data: any
  roleData: {
    driver?: number
    donor?: number
    receiver?: number
  }
  // data: {
  //   pickup: any
  //   driver: any
  //   requester: any
  //   donor: any
  //   distanceDriverToDonor: number
  //   distanceDonorToRequester: number
  // }
}

export const LogisticsDashboard = ({
  pickupId,
  sessionRole,
  data,
}: LogisticsDashboardProps) => {
    
  return (
    <div className="space-y-4 p-4">
      <h2 className="text-2xl font-bold">Pickup #{pickupId}</h2>
      {/* Render sections here using `data.*` */}

       <StatsCardsSection
        sessionRole={sessionRole.toUpperCase()}
        roleData={{
          driver: data.driver,
          donor: data.donor,
          receiver: data.requester,
        }}
      /> 



      <MapSection /> 
      <LocationTracker />

      <DeliveryDetailsTable pickup={data.pickup} sessionRole={sessionRole.toUpperCase() as "DRIVER" | "DONOR" | "RECEIVER"} />

      <DetailsCard
        sessionRole={sessionRole}
        donor={data.donor}
        requester={data.requester}
        driver={data.driver}
      />
    </div>
  )
}


