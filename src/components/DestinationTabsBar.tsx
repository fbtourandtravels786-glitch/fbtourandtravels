import Link from "next/link";
import { Mountain, Compass, Snowflake, Sparkles } from "lucide-react";

interface DestinationTabsBarProps {
  active: "kashmir" | "leh-ladakh" | "manali" | "vaishno-devi";
}

const destinationTabs = [
  {
    key: "kashmir" as const,
    label: "Kashmir",
    count: "5 Places",
    href: "/destinations/kashmir",
    icon: Mountain,
  },
  {
    key: "leh-ladakh" as const,
    label: "Leh Ladakh",
    count: "4 Places",
    href: "/destinations/leh-ladakh",
    icon: Compass,
  },
  {
    key: "manali" as const,
    label: "Manali",
    count: "5 Places",
    href: "/destinations/manali",
    icon: Snowflake,
  },
  {
    key: "vaishno-devi" as const,
    label: "Vaishno Devi",
    count: "4 Places",
    href: "/destinations/vaishno-devi",
    icon: Sparkles,
  },
];

export function DestinationTabsBar({ active }: DestinationTabsBarProps) {
  return (
    <div className="bg-white border-b border-[#E3EAF6] py-3.5">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div
          aria-label="Explore Destinations"
          className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          {destinationTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = active === tab.key;
            return (
              <Link
                key={tab.key}
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-gradient-to-r from-[#1E40C8] to-[#14287F] text-white shadow-[0_6px_16px_rgba(20,40,127,0.22)]"
                    : "bg-[#F8FAFF] border border-[#1E40C8]/18 text-[#14287F] hover:border-[#1E40C8] hover:bg-[#EAF6FB]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-white" : "text-[#1E40C8]"
                  }`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
                    isActive
                      ? "bg-[#166534] text-white"
                      : "bg-[#166534] text-white"
                  }`}
                >
                  {tab.count}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
