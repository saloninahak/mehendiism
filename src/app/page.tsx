import { Hero } from "@/components/Hero";
import { Closing } from "@/components/rooms/Closing";
import { Collections } from "@/components/rooms/Collections";
import { DrawAlong } from "@/components/rooms/DrawAlong";
import { Founder } from "@/components/rooms/Founder";
import { FrontDesk } from "@/components/rooms/FrontDesk";
import { GalleryWalk } from "@/components/rooms/GalleryWalk";
import { SalonWall } from "@/components/rooms/SalonWall";
import { Stain } from "@/components/rooms/Stain";
import { Studio } from "@/components/rooms/Studio";
import { VisitorsBook } from "@/components/rooms/VisitorsBook";

/**
 * The floor plan, in the order a visitor walks it. Each room carries one
 * feeling: wonder, waiting, memory, "I made that", devotion, the day itself,
 * trust, nostalgia, momentum, relief, and finally, wanting it.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Stain />
      <GalleryWalk />
      <DrawAlong />
      <Studio />
      <Collections />
      <Founder />
      <VisitorsBook />
      <SalonWall />
      <FrontDesk />
      <Closing />
    </>
  );
}
