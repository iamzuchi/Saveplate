"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MapView from "@/components/MapView";
import ActivePickups from "@/components/logistics/ActivePickups";
import AlertsPanel from "@/components/logistics/AlertsPanel";
import DriverStats from "@/components/logistics/DriverStats";

type Pickup = {
  id: string
  status: string
  donation: {
    title: string
    pickupLat: number
    pickupLng: number
    urgency: string
    destination: string
    foodType: string
    dropOffDate: string
  }
  requester: { name: string }
  driver?: { name: string }
}

export default function LogisticsPage() {
  const { data: session } = useSession();
  const [pickups, setPickups] = useState<Pickup[]>([]);
  const [driverLocation, setDriverLocation] = useState<{ lat: number; lng: number }>({ lat: 6.5244, lng: 3.3792 });

  const fetchPickups = async () => {
    const res = await axios.get("/api/pickups");
    setPickups(res.data);
  };

  useEffect(() => {
    fetchPickups();
  }, []);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setDriverLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => console.error(err)
    );
  }, []);

  const assignPickup = async (pickupId: string): Promise<void> => {
    try {
      await axios.put(`/api/pickups/${pickupId}/assign`);
      toast.success("Pickup assigned");
      fetchPickups();
    } catch {
      toast.error("Failed to assign pickup");
    }
  };

  const pickupMarkers = pickups.map((p) => ({
    id: p.id,
    lat: p.donation.pickupLat,
    lng: p.donation.pickupLng,
    title: p.donation.title
  }));

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Pending": return "outline";
      case "Assigned": return "default";
      case "Picked": return "secondary";
      case "Delivered": return "secondary";
      case "In Progress": return "default";
      case "Delayed": return "destructive";
      default: return "secondary";
    }
  };

  if (session?.user.role === "DRIVER") {
    return (
      <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
        <DriverStats/>
        <AlertsPanel />
        <ActivePickups pickups={pickups} onAssignAction={assignPickup} session={session} />
        <MapView center={driverLocation} pickups={pickupMarkers} />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-orange-500">Total Pickups</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{pickups.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-orange-500">Active Drivers</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">8</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-orange-500">Meals Delivered</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">320</p>
          </CardContent>
        </Card>
      </div>

      {/* Map */}
      <MapView center={driverLocation} pickups={pickupMarkers} />

      {/* Pickup List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-orange-500">Pickup Activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {pickups.map((pickup) => (
            <div key={pickup.id} className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-3">
              <div className="space-y-1">
                <p className="font-medium">{pickup.donation.title}</p>
                <p className="text-sm text-gray-500">Requested by: {pickup.requester.name}</p>
                {pickup.driver && <p className="text-sm text-gray-500">Driver: {pickup.driver.name}</p>}
                <Badge variant={getStatusVariant(pickup.status)}>{pickup.status}</Badge>
              </div>

              {session?.user.role === "DRIVER" && !pickup.driver && (
                <Button onClick={() => assignPickup(pickup.id)} className="mt-2 sm:mt-0 bg-orange-500 hover:bg-orange-600">
                  Accept Pickup
                </Button>
              )}
            </div>
          ))}

          {pickups.length === 0 && <p className="text-sm text-gray-500">No pickups yet.</p>}
        </CardContent>
      </Card>
    </div>
  );
}
