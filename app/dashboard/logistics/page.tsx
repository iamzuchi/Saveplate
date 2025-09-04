// "use client"
// // app/dashboard/logistics/page.tsx
// import { getServerSession } from "next-auth"
// import { redirect } from "next/navigation"
// import { authOptions } from "@/lib/auth"
// import prisma from "@/lib/prisma"
// import Link from "next/link"
// import { Donation, Pickup, User } from "@prisma/client"
// import { assignDriverToPickup } from "@/lib/driverActions"
// import AssignPickupButton from "@/components/logistics/AssignPickupButton"

// type FullPickup = Pickup & {
//   donation: Donation | null
// }

// type FullUnassignedPickup = Pickup & {
//   donation: Donation | null
//   requester: User | null
// }

// export default async function LogisticsRoleRouter() {
//   const session = await getServerSession(authOptions)

//   if (!session || !session.user) {
//     redirect("/login")
//   }

//   const userId = session.user.id
//   const role = session.user.role?.toLowerCase?.()

//   if (!["donor", "receiver", "driver"].includes(role)) {
//     return <div className="p-4">Unsupported role: {role}</div>
//   }

//   let pickups: FullPickup[] = []
//   let unassignedPickups: FullUnassignedPickup[] = []

//   if (role === "donor") {
//     pickups = await prisma.pickup.findMany({
//       where: { donation: { donorId: userId } },
//       include: { donation: true },
//     })
//   } else if (role === "receiver") {
//     pickups = await prisma.pickup.findMany({
//       where: { requesterId: userId },
//       include: { donation: true },
//     })
//   } else if (role === "driver") {
//     pickups = await prisma.pickup.findMany({
//       where: { driverId: userId },
//       include: { donation: true },
//     })

//     unassignedPickups = await prisma.pickup.findMany({
//       where: { status: "Pending", driverId: null },
//       include: { donation: true, requester: true },
//     })
//   }

//   if (pickups.length === 1) {
//     redirect(`/dashboard/logistics/${pickups[0].id}`)
//   }


//   return (
//     <div className="p-6 space-y-8">
//       <div>
//         <h1 className="text-2xl font-bold mb-2">Your Logistics Pickups</h1>
//         {pickups.length === 0 ? (
//           <p>No pickups assigned yet.</p>
//         ) : (
//           <ul className="space-y-2">
//             {pickups.map((pickup) => (
//               <li key={pickup.id}>
//                 <Link
//                   href={`/dashboard/logistics/${pickup.id}`}
//                   className="text-blue-500 underline"
//                 >
//                   Pickup #{pickup.id.slice(0, 6)} - {pickup.donation?.title || "No title"}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>

//       {role === "driver" && (
//         <div>
//           <h2 className="text-xl font-semibold mt-6">Available Pickups</h2>
//           {unassignedPickups.length === 0 ? (
//             <p className="text-gray-500">No pending pickups available.</p>
//           ) : (
//             <table className="w-full mt-4 border">
//               <thead>
//                 <tr className="bg-gray-100">
//                   <th className="p-2 border text-left">Title</th>
//                   <th className="p-2 border text-left">Requester</th>
//                   <th className="p-2 border">Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {unassignedPickups.map((pickup) => (
//                   <tr key={pickup.id}>
//                     <td className="p-2 border">{pickup.donation?.title || "Untitled"}</td>
//                     <td className="p-2 border">{pickup.requester?.name || "Unknown"}</td>
//                     <td className="p-2 border text-center">
//                       {/* <form action="/api/drivers/assign" method="POST">
//                         <input type="hidden" name="pickupId" value={pickup.id} />
//                         <button
//                           onClick={async () => {
//                             const res = await fetch("/api/drivers/assign", {
//                               method: "POST",
//                               headers: { "Content-Type": "application/json" },
//                               body: JSON.stringify({ pickupId: pickup.id }),
//                             })
//                             if (res.ok) {
//                               const data = await res.json()
//                               // Redirect to logistics detail page
//                               window.location.href = `/dashboard/logistics/${pickup.id}`
//                             } else {
//                               const error = await res.json()
//                               alert("Failed to assign driver: " + error.message)
//                             }
//                           }}
//                           className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600"
//                         >
//                           Accept
//                         </button>
//                       </form> */}
//                       <AssignPickupButton pickupId={pickup.id} />
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       )}
//     </div>
//   ) 
// }


// app/dashboard/logistics/page.tsx
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"
import Link from "next/link"
import { Donation, Pickup, User } from "@prisma/client"
import AssignPickupButton from "@/components/logistics/AssignPickupButton"
import LogisticsClient from "@/components/logistics/logistics-client"


type FullPickup = Pickup & {
  donation: Donation | null
}

type FullUnassignedPickup = Pickup & {
  donation: Donation | null
  requester: User | null
}

export default async function LogisticsRoleRouter() {
  const session = await getServerSession(authOptions)

  if (!session || !session.user) {
    redirect("/login")
  }

  const userId = session.user.id
  const role = session.user.role?.toLowerCase?.()

  if (!["donor", "receiver", "driver"].includes(role)) {
    return <div className="p-4">Unsupported role: {role}</div>
  }

  let pickups: FullPickup[] = []
  let unassignedPickups: FullUnassignedPickup[] = []

  if (role === "donor") {
    pickups = await prisma.pickup.findMany({
      where: { donation: { donorId: userId } },
      include: { donation: true },
    })
  } else if (role === "receiver") {
    pickups = await prisma.pickup.findMany({
      where: { requesterId: userId },
      include: { donation: true },
    })
  } else if (role === "driver") {
    pickups = await prisma.pickup.findMany({
      where: { driverId: userId },
      include: { donation: true },
    })

    unassignedPickups = await prisma.pickup.findMany({
      where: { status: "Pending", driverId: null },
      include: { donation: true, requester: true },
    })
  }

  if (pickups.length === 1) {
    redirect(`/dashboard/logistics/${pickups[0].id}`)
  }

  // Hand everything off to a client component for skeletons + UI
  return (
    <LogisticsClient
      role={role as "donor" | "receiver" | "driver"}
      pickups={pickups}
      unassignedPickups={unassignedPickups}
    />
  )
}
