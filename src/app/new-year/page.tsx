import type { Metadata } from "next";
import NewYearCelebration from "@/components/NewYearCelebration";

export const metadata: Metadata = {
  title: "A New Year for Us",
  description: "A little countdown, a few wishes, and a whole new year to share.",
};

export default function NewYearPage() {
  return <NewYearCelebration />;
}
