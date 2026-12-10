import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import AchievementsShowcase from "@/components/sections/AchievementsShowcase";
import { ImageCurtain } from "@/components/animations/MotionPrimitives";
import { eventsConfig } from "@/config/events";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Achievements",
  description:
    "Celebrating student and faculty achievements at Prakash Public School, Ishwarpur — Youth Ideathon Top 500, Interschool Debate 1st Place, State Sci-Maths Quiz, District Archery, and Ideal Teacher Award.",
  path: "/achievements",
});

export default function AchievementsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Students, Our Pride"
        title="Every Achievement Begins with an Opportunity."
        subtitle="Recognitions earned by Prakash Public School students and educators across innovation, debate, science-mathematics quizzes, and sports."
        breadcrumbs={[{ label: "Achievements", href: "/achievements" }]}
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ImageCurtain className="relative mb-16 aspect-[3/4] max-w-3xl mx-auto border border-brand-border bg-brand-ivory shadow-editorial">
            <Image
              src="/images/achievements/achievements-showcase-hd.jpg"
              alt="Prakash Public School Urun-Islampur — Nurturing Excellence, Celebrating Achievements"
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-contain"
            />
          </ImageCurtain>

          <AchievementsShowcase items={eventsConfig.achievements} />
        </div>
      </section>
    </>
  );
}
