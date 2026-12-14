import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { StaggerGroup, StaggerItem, DepthFrame3D } from "@/components/animations/MotionPrimitives";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Beyond Academics",
  description:
    "Discover sports, yoga, archery, debate, innovation challenges, and cultural celebrations at Prakash Public School, Ishwarpur.",
  path: "/beyond-academics",
});

const ACTIVITIES = [
  {
    title: "Yoga & Physical Wellness",
    category: "Mind & Body",
    description:
      "Regular outdoor yoga and prayer sessions that build flexibility, focus, and calm.",
    image: "/images/activities/yoga-session.jpg",
  },
  {
    title: "District Sports & Roller Skating",
    category: "Athletics",
    description:
      "Students represent the school in district-level tournaments, earning top ranks in roller skating and archery.",
    image: "/images/achievements/roller-skating-arush-shah.jpg",
  },
  {
    title: "Ceremonial Parade & Flag Salutation",
    category: "Leadership & Discipline",
    description:
      "Student prefects and ceremonial squads lead flag hoisting and national day parades with pride.",
    image: "/images/events/independence-day-flag-hoisting.jpg",
  },
  {
    title: "Patriotic & Stage Performances",
    category: "Cultural Expression",
    description:
      "Vibrant stage programmes celebrating national days and Indian heritage.",
    image: "/images/events/independence-day-celebration.jpg",
  },
  {
    title: "Traditional Day & Cultural Unity",
    category: "Community",
    description:
      "Campus celebrations that honour diverse Indian traditions and student camaraderie.",
    image: "/images/events/traditional-day-students.jpg",
  },
  {
    title: "Festival Art & Pookalam",
    category: "Art & Craft",
    description:
      "Collaborative floral rangoli and festival creations showcasing teamwork and creativity.",
    image: "/images/events/onam-pookalam.jpg",
  },
];

export default function BeyondAcademicsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Beyond Academics"
        title="Discover. Participate. Express. Excel."
        subtitle="Holistic student development through sports, yoga, oratory, innovation, and cultural celebrations."
        breadcrumbs={[{ label: "Beyond Academics", href: "/beyond-academics" }]}
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <StaggerGroup className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {ACTIVITIES.map((act, idx) => (
              <StaggerItem key={act.title}>
                <DepthFrame3D>
                  <div className="group flex h-full flex-col border-b border-brand-border pb-7">
                    <div className="relative h-64 w-full overflow-hidden bg-brand-ivory">
                      <Image
                        src={act.image}
                        alt={act.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-5 flex flex-1 flex-col">
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-crimson">
                        0{idx + 1} • {act.category}
                      </span>
                      <h2 className="font-display mt-2 text-xl font-extrabold text-brand-charcoal">
                        {act.title}
                      </h2>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-brand-slate">
                        {act.description}
                      </p>
                    </div>
                  </div>
                </DepthFrame3D>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-14">
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 bg-brand-crimson px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-glow hover:bg-brand-crimson-dark"
            >
              <span>See Student Achievements</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
