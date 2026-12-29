import poolMorning from "@/assets/images/pool-morning.webp";
import girlPool from "@/assets/images/girl-pool.webp";
import oceanfrontDreams from "@/assets/images/oceanfront-dreams.webp";
import massageBeach1 from "@/assets/images/massage-beach-1.webp";
import massageBeach2 from "@/assets/images/massage-beach-2.webp";
import snorkelingAerial from "@/assets/images/snorkeling-aerial.webp";
import snorkelingGear from "@/assets/images/snorkeling-gear.webp";
import snorkelingBay from "@/assets/images/snorkeling-bay.webp";
import snorkelingGuide from "@/assets/images/snorkeling-guide.webp";
import corporateBeach from "@/assets/images/corporate-beach-activity.webp";
import retreatLawn from "@/assets/images/retreat-lawn.webp";
import mapResort from "@/assets/images/map-resort.webp";
import horizonRestaurant from "@/assets/images/horizon-restaurant.jpg";
import spaRoom from "@/assets/images/activity-spa.jpg";
import wellnessGym from "@/assets/images/activity-wellness.webp";
import cookingClass from "@/assets/images/activity-cooking-class.webp";
import pepperTour from "@/assets/images/activity-pepper-tour.webp";
import beachAerialSunset from "@/assets/images/beach-aerial-sunset.jpg";
import techoAirport from "@/assets/blog/techo-international-airport.webp";
import { photos } from "./stay-photos";

export const images = {
  poolMorning: {
    src: poolMorning,
    alt: "A guest standing at the edge of the resort's pool, with palm trees and the beach behind",
  },
  girlPool: {
    src: girlPool,
    alt: "A guest sitting by the pool with the beach and palm trees in the distance",
  },
  oceanfrontDreams: {
    src: oceanfrontDreams,
    alt: "A smiling guest in a straw hat relaxing on a sun lounger by the pool",
  },
  massageBeach1: {
    src: massageBeach1,
    alt: "A massage on the lawn by the beach, under a palm tree",
  },
  massageBeach2: {
    src: massageBeach2,
    alt: "A therapist giving a massage on a lawn beside a villa",
  },
  snorkelingAerial: {
    src: snorkelingAerial,
    alt: "Aerial view of two snorkelers swimming over coral in deep blue water",
  },
  snorkelingGear: {
    src: snorkelingGear,
    alt: "A snorkel mask and fins resting on the sand",
  },
  snorkelingBay: {
    src: snorkelingBay,
    alt: "Three snorkelers in red life jackets floating in the bay",
  },
  snorkelingGuide: {
    src: snorkelingGuide,
    alt: "Snorkeling guidelines poster: help us protect our reef and marine life. Never stand on or touch coral, avoid disturbing seagrass, do not chase or feed marine animals, keep a respectful distance from turtles, rays and dolphins, do not collect coral or shells, use an experienced local operator for remote sites, and follow safety instructions.",
  },
  corporateBeach: {
    src: corporateBeach,
    alt: "A team playing a relay game on the beach at sunset",
  },
  retreatLawn: {
    src: retreatLawn,
    alt: "Aerial view of a group gathered on the lawn beside the pool during a retreat",
  },
  horizonRestaurant: {
    src: horizonRestaurant,
    alt: "The Horizon Restaurant at dusk: long wooden tables, a row of black pendant lights and open sides looking out to the trees and the sea",
  },
  spaRoom: {
    src: spaRoom,
    alt: "A guest in a robe sitting on a massage bed in a spa treatment room, looking out through sheer curtains",
  },
  wellnessGym: {
    src: wellnessGym,
    alt: "The resort gym, with cross-trainers, a treadmill and exercise balls beside large windows onto the garden",
  },
  cookingClass: {
    src: cookingClass,
    alt: "Guests in chef's hats gathered around a cooking station during a cooking class",
  },
  pepperTour: {
    src: pepperTour,
    alt: "A group of guests in straw hats on a hillside terrace during the visit to a Kampot pepper farm",
  },
  beachAerialSunset: {
    src: beachAerialSunset,
    alt: "Aerial view at sunset of the long sandy beach, the headland and the villas among the trees",
  },
  techoAirport: {
    src: techoAirport,
    alt: "The terminal of Techo International Airport: a sweeping golden roof of curved lotus-petal canopies above tall arched glass walls, with a planted terrace and the drop-off road beneath",
  },
  mapResort: {
    src: mapResort,
    alt: "Aerial view of the island and the bay where the resort sits",
  },
} as const;

/** Photos shown in the gallery, in display order (the gallery fills its columns top to bottom). */
export const gallery = [
  images.poolMorning,
  photos.arrivalPavilion,
  images.oceanfrontDreams,
  photos.beachVilla1Cabana,
  photos.poolBreakfastTray,
  images.massageBeach1,
  photos.nightMainBuildings,
  photos.villaPoolToBeach,
  photos.beachDinnerCanopy,
  images.horizonRestaurant,
  photos.romanticWalk,
  photos.restaurantViewGlassDoors,
  photos.beachVilla2Pool,
  photos.sunsetHammock,
  images.beachAerialSunset,
  photos.islandDuskBeach,
  photos.oceanPavilionRoom,
  photos.poolBreakfastWave,
  images.snorkelingAerial,
  photos.frontEntrance,
  photos.bayAerialDay,
  photos.gardenVillaPool,
  photos.poolBreakfastVillaPool,
  images.girlPool,
  photos.frontPavilionWalk,
  photos.horizonPond,
  photos.villaPoolGarden,
  images.massageBeach2,
  photos.beachVilla1Dusk,
  images.retreatLawn,
  photos.romanticSunset,
  photos.aerialDusk,
  photos.nightBeach,
  photos.villaBathroomTub,
  photos.islandDuskVillas,
  images.spaRoom,
  photos.beachPavilionTerrace,
  images.snorkelingBay,
  photos.frontGong,
  photos.beachDinnerTorches,
  photos.poolBreakfastEdge,
  images.corporateBeach,
  photos.beachShackDusk,
  photos.salmonWithCoconut,
  photos.islandDuskHeadland,
  images.cookingClass,
  photos.oceanPavilionBalcony,
  images.snorkelingGear,
  photos.sunsetSwing,
  photos.gardenPathStoneWall,
  photos.beachVilla4Pool,
  photos.poolBreakfastAerial,
  photos.gardenPavilionTerrace,
  photos.horizonTableView,
  photos.nightVillas,
  photos.romanticPortrait,
  photos.beachVilla2Master,
  photos.gardenVillaBedroom,
  photos.pavilionsAmongTrees,
  photos.villaPoolGlassDoors,
  photos.islandDuskBay,
  photos.gardenPath,
  photos.beachVilla2Night,
  photos.beachShackDay,
];
