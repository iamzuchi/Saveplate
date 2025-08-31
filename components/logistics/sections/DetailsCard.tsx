"use client";

import Image from "next/image";
import { BadgeInfoIcon, CarIcon, MailIcon, MapPinCheck, PhoneIcon, StoreIcon, UserIcon } from "lucide-react";

interface DetailsCardProps {
  sessionRole: string;
  donor: any;
  requester: any;
  driver: any;
}

export const DetailsCard = ({ sessionRole, donor, requester, driver }: DetailsCardProps) => {
  const renderDetails = () => {
    if (!driver) {
      // If driver data is null, show a loading or pending state
      return (
        <div className="flex items-center justify-center space-y-2">
          <div className="text-lg font-semibold text-orange-600">Looking for driver...</div>
          <div className="w-16 h-16 border-4 border-t-4 border-orange-600 rounded-full animate-spin"></div>
        </div>
      );
    }

    switch (sessionRole) {
      case "driver":
        return (
          <div className="space-y-2 text-sm text-gray-700">
            <p className="text-lg font-semibold text-orange-600 flex items-center gap-2">
              <UserIcon className="w-4 h-4" /> {requester.name}
            </p>
            <p className="flex items-center gap-2">
              <PhoneIcon className="w-4 h-4" /> Phone: {requester.phoneNumber}
            </p>
            <p className="flex items-center gap-2">
              <MailIcon className="w-4 h-4" /> Email: {requester.email}
            </p>
            <p className="text-lg font-semibold text-orange-600 flex items-center gap-2">
              <UserIcon className="w-4 h-4" /> {donor.name}
            </p>
            <p className="flex items-center gap-2">
              <PhoneIcon className="w-4 h-4" /> Phone: {donor.phoneNumber}
            </p>
            <p className="flex items-center gap-2">
              <MailIcon className="w-4 h-4" /> Email: {donor.email}
            </p>
            <p className="flex items-center gap-2">
              <StoreIcon className="w-4 h-4" /> Restaurant Name: {donor.restaurantName}
            </p>
            <p className="flex items-center gap-2">
              <MapPinCheck className="w-4 h-4" /> Pickup Location: {donor.location}
            </p>
          </div>
        );
      case "donor":
      case "receiver":
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full overflow-hidden border shadow">
                {/* Safeguard: Use default avatar if imageUrl is null or undefined */}
                <Image
                  src={driver?.imageUrl || "/default-avatar.png"} 
                  alt={driver?.name || "Driver"}
                  width={80} 
                  height={80} 
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-lg font-semibold">{driver?.name || "Driver"}</p>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <MailIcon className="w-4 h-4" /> {driver?.email || "N/A"}
                </p>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <PhoneIcon className="w-4 h-4" /> {driver?.phoneNumber || "N/A"}
                </p>
              </div>
            </div>
            <div className="text-sm text-gray-700 space-y-1">
              <p className="flex items-center gap-2">
                <CarIcon className="w-4 h-4" /> Vehicle: {driver?.vehicleName || "N/A"}
              </p>
              <p className="flex items-center gap-2">
                <BadgeInfoIcon className="w-4 h-4" /> License Plate: {driver?.licensePlate || "N/A"}
              </p>
            </div>
          </div>
        );
      default:
        return <p>Unsupported role</p>;
    }
  };

  return (
    <div className="bg-white shadow rounded-xl p-4 space-y-2">
      {renderDetails()}
    </div>
  );
};
