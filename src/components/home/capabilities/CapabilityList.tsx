"use client";

import { useEffect, useState } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import type { FeaturedService } from "@/types/home/featured-service";

import CapabilityItem from "./CapabilityItem";

interface CapabilityListProps {
  services: FeaturedService[];
}

export default function CapabilityList({ services }: CapabilityListProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    const updateState = () => {
      setSnapCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap());
    };

    const frameId = window.requestAnimationFrame(updateState);
    api.on("reInit", updateState);
    api.on("select", updateState);

    return () => {
      window.cancelAnimationFrame(frameId);
      api.off("reInit", updateState);
      api.off("select", updateState);
    };
  }, [api]);

  return (
    <>
      {/* Desktop & Tablet Responsive Grid */}
      <div className="hidden md:grid md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
        {services.map((service, index) => (
          <CapabilityItem key={service.id} service={service} index={index} />
        ))}
      </div>

      {/* Mobile Carousel */}
      <div className="md:hidden">
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: false,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-3.5 py-1.5">
            {services.map((service, index) => (
              <CarouselItem
                key={service.id}
                className={
                  services.length > 1
                    ? "basis-[88%] pl-3.5 sm:basis-1/2"
                    : "basis-full pl-3.5"
                }
              >
                <CapabilityItem service={service} index={index} />
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Bottom Controls: Pagination Indicators + Prev/Next Buttons */}
          {snapCount > 1 && (
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-navy-200 pt-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-navy-700">
                  <span className="text-navy-950">
                    {String(current + 1).padStart(2, "0")}
                  </span>{" "}
                  / {String(Math.max(snapCount, 1)).padStart(2, "0")}
                </span>

                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Service slides"
                >
                  {Array.from({ length: snapCount }).map((_, idx) => {
                    const isSelected = idx === current;
                    return (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={`Go to slide ${idx + 1}`}
                        onClick={() => api?.scrollTo(idx)}
                        className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-950 ${
                          isSelected
                            ? "w-7 bg-navy-950"
                            : "w-2 bg-navy-300 hover:bg-navy-400"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <CarouselPrevious className="static translate-x-0 translate-y-0" />
                <CarouselNext className="static translate-x-0 translate-y-0" />
              </div>
            </div>
          )}
        </Carousel>
      </div>
    </>
  );
}
