"use client";

import {
  Globe,
  PenTool,
  Megaphone,
  Camera,
  MapPin,
} from "lucide-react";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";

const timelineData = [
  {
    id: 1,
    title: "Web Development",
    content: "Building responsive websites and web applications using modern technologies.",
    category: "Digital",
    highlight: "SEO-ready and scalable",
    icon: Globe, // 🌐 better for web
    relatedIds: [2],
    link: "/services/web-development",
  },
  {
    id: 2,
    title: "Graphic Designing",
    content: "Creating visual content including logos, banners, and UI/UX designs.",
    category: "Branding",
    highlight: "Visual identity systems",
    icon: PenTool, // ✏️ design-related
    relatedIds: [1, 3],
    link: "/services/graphic-design",
  },
  {
    id: 3,
    title: "Social Media Marketing",
    content: "Managing campaigns, creating posts, and growing audience engagement.",
    category: "Growth",
    highlight: "Content + campaign strategy",
    icon: Megaphone, // 📣 marketing
    relatedIds: [2, 4],
    link: "/services/social-media-marketing",
  },
  {
    id: 4,
    title: "Photography and Videography",
    content: "Capturing and editing photos and videos for branding and promotion.",
    category: "Production",
    highlight: "Studio and on-location shoots",
    icon: Camera, // 📷 perfect fit
    relatedIds: [3, 5],
    link: "/services/photography-videography",
  },
  {
    id: 5,
    title: "Offline Marketing",
    content: "Promoting services through print media, events, and local outreach.",
    category: "Local Reach",
    highlight: "Print, events, and activations",
    icon: MapPin, // 📍 offline/local marketing
    relatedIds: [4],
    link: "/services/offline-marketing",
  },
];
export function ServiceOrbit() {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full py-16">
      <RadialOrbitalTimeline timelineData={timelineData} />
    </div>
  );
}
