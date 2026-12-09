import {
  Mountain,
  Compass,
  Plane,
  Building2,
  Ship,
  Car,
  PlaneLanding,
  Camera,
  Users,
  Heart,
  UsersRound,
  Map,
  UserCheck,
  Briefcase,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

interface ServiceIconProps {
  name: ServiceItem["icon"];
  className?: string;
}

export function ServiceIcon({ name, className = "w-5 h-5" }: ServiceIconProps) {
  switch (name) {
    case "mountain":
      return <Mountain className={className} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
    case "plane":
      return <Plane className={className} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} aria-hidden="true" />;
    case "ship":
      return <Ship className={className} aria-hidden="true" />;
    case "car":
      return <Car className={className} aria-hidden="true" />;
    case "planeLanding":
      return <PlaneLanding className={className} aria-hidden="true" />;
    case "camera":
      return <Camera className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "heart":
      return <Heart className={className} aria-hidden="true" />;
    case "usersRound":
      return <UsersRound className={className} aria-hidden="true" />;
    case "map":
      return <Map className={className} aria-hidden="true" />;
    case "userCheck":
      return <UserCheck className={className} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
  }
}
