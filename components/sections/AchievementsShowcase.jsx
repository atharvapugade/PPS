import Image from "next/image";
import { StaggerGroup, StaggerItem, DepthFrame3D } from "@/components/animations/MotionPrimitives";

export default function AchievementsShowcase({ items }) {
  return (
    <StaggerGroup className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, idx) => (
        <StaggerItem key={item.id}>
          <DepthFrame3D>
            <article className="group flex h-full flex-col border-b border-brand-border pb-8">
              <div className="relative h-72 w-full overflow-hidden bg-brand-ivory">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-0 top-0 bg-brand-ink px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-amber-bright">
                  0{idx + 1} • {item.category}
                </span>
              </div>
              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-brand-crimson">
                  <span>{item.badge}</span>
                  <span className="text-brand-slate">{item.year}</span>
                </div>
                <h3 className="font-display mt-2 text-xl font-extrabold leading-snug text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-slate">
                  {item.description}
                </p>
              </div>
            </article>
          </DepthFrame3D>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
