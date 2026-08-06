import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ServiceNavigationProps {
  currentService: {
    title: string;
    category: "water-park" | "mountain-lake";
  };
  services: {
    title: string;
    href: string;
    description: string;
  }[];
}

export function ServiceNavigation({ currentService, services }: ServiceNavigationProps) {
  const categoryColors = {
    "water-park": "blue",
    "mountain-lake": "emerald"
  };

  const color = categoryColors[currentService.category];

  return (
    <div className="bg-white border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Current Service Indicator */}
          <div className="text-center">
            <div className={`inline-flex items-center rounded-full bg-${color}-100 px-4 py-2 text-sm font-semibold text-${color}-800`}>
              <span>Bạn đang xem: {currentService.title}</span>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link
                key={index}
                href={service.href}
                className={`group rounded-xl border border-gray-200 p-4 transition-all hover:border-${color}-300 hover:shadow-md`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-lg font-semibold text-gray-900 group-hover:text-${color}-600 truncate`}>
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{service.description}</p>
                  </div>
                  <ChevronRight className={`h-5 w-5 text-gray-400 group-hover:text-${color}-600 flex-shrink-0 ml-2`} />
                </div>
              </Link>
            ))}
          </div>

          {/* Back to Category */}
          <div className="text-center">
            <Link
              href={currentService.category === "water-park" ? "/cong-vien-nuoc" : "/ho-va-nui"}
              className={`inline-flex items-center text-sm font-medium text-${color}-600 hover:text-${color}-700`}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              <span>
                {currentService.category === "water-park" ? "Về trang Công viên nước" : "Về trang Hồ và Núi"}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}