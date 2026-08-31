import type { WeddingConfig } from "@/types/wedding";

export const weddingConfig: WeddingConfig = {
  bride: "Duaa Hashim",
  groom: "Muhammad Hassaan",
  monogram: "H & D",
  tagline: "Request the pleasure of your company",
  weddingDate: "2026-10-23T19:00:00+05:00",
  weddingTimestamp: 1792764000000,
  weddingDateDisplay: "Friday, October 23, 2026 · 7:00 PM",
  weddingDateLine: "Friday, October 23, 2026",
  weddingTimeLine: "7:00 PM",
  venue: {
    name: "Paradise Marquee Wah",
    address: "Tap below for directions",
    city: "",
    mapsUrl: "https://maps.app.goo.gl/HxUpwmcVKifuacPN8",
  },
  timeline: [
    {
      id: "1",
      time: "7:00 PM",
      title: "Guest Arrival",
      description: "Welcome drinks and soft music as guests gather.",
      icon: "photos",
    },
    {
      id: "2",
      time: "8:00 PM",
      title: "Ceremony",
      description: "Exchange of vows as we begin our forever.",
      icon: "ceremony",
    },
    {
      id: "3",
      time: "9:00 PM",
      title: "Dinner",
      description: "A shared feast with family and friends.",
      icon: "dinner",
    },
  ],
  gallery: [
    {
      id: "1",
      src: "https://i.ibb.co/0Rkw85zT/Screenshot-20260831-173000-2.jpg",
      alt: "Muhammad Hassaan and Duaa Hashim — photo 1",
      width: 1008,
      height: 1214,
    },
    {
      id: "2",
      src: "https://i.ibb.co/bjBwGXQs/Screenshot-20260831-173008-2.jpg",
      alt: "Muhammad Hassaan and Duaa Hashim — photo 2",
      width: 999,
      height: 980,
    },
    {
      id: "3",
      src: "https://i.ibb.co/PGyjF300/Screenshot-20260831-173019-2.jpg",
      alt: "Muhammad Hassaan and Duaa Hashim — photo 3",
      width: 1008,
      height: 977,
    },
    {
      id: "4",
      src: "https://i.ibb.co/67p1T06p/Screenshot-20260831-173025-2.jpg",
      alt: "Muhammad Hassaan and Duaa Hashim — photo 4",
      width: 1008,
      height: 1213,
    },
  ],
  contacts: [
    {
      label: "Phone 1",
      value: "03009128025",
      href: "tel:+923009128025",
      type: "phone",
    },
    {
      label: "Phone 2",
      value: "03029873315",
      href: "tel:+923029873315",
      type: "phone",
    },
  ],
  audioSrc: "/audio/background.wav",
};

/** Fallback source; same WAV that ships in /public/audio. Swap audioSrc to an MP3 once one is added. */
export const audioFallbackSrc = "/audio/background.wav";

/** Social share / link-preview thumbnail for this invitation. */
export const shareImage = {
  src: "https://i.ibb.co/qLqRMMNY/ss99.jpg",
  width: 736,
  height: 1084,
  alt: "Muhammad Hassaan and Duaa Hashim — baraat illustration",
};
