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
    date: "Jan 2024",
    content: "Building responsive websites and web applications using modern technologies.",
    category: "Planning",
    icon: Globe, // 🌐 better for web
    relatedIds: [2],
    status: "completed" as const,
    link: "/services/web-development",
  },
  {
    id: 2,
    title: "Graphic Designing",
    date: "Feb 2024",
    content: "Creating visual content including logos, banners, and UI/UX designs.",
    category: "Design",
    icon: PenTool, // ✏️ design-related
    relatedIds: [1, 3],
    status: "completed" as const,
    link: "/services/graphic-design",
  },
  {
    id: 3,
    title: "Social Media Marketing",
    date: "Mar 2024",
    content: "Managing campaigns, creating posts, and growing audience engagement.",
    category: "Development",
    icon: Megaphone, // 📣 marketing
    relatedIds: [2, 4],
    status: "in-progress" as const,
    link: "/services/social-media-marketing",
  },
  {
    id: 4,
    title: "Photography and Videography",
    date: "Apr 2024",
    content: "Capturing and editing photos and videos for branding and promotion.",
    category: "Testing",
    icon: Camera, // 📷 perfect fit
    relatedIds: [3, 5],
    status: "pending" as const,
    link: "/services/photography",
  },
  {
    id: 5,
    title: "Offline Marketing",
    date: "May 2024",
    content: "Promoting services through print media, events, and local outreach.",
    category: "Release",
    icon: MapPin, // 📍 offline/local marketing
    relatedIds: [4],
    status: "pending" as const,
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

export default {
  ServiceOrbit,
};
