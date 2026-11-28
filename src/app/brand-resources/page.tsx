import CloudImage from "@/components/CloudImage";
import { cld } from "@/lib/cloudinary";

const logos = [
  { id: "logoBlack", label: "Black logo", background: "bg-aiesec-section" },
  { id: "logoWhite", label: "White logo", background: "bg-aiesec-heading" },
];

export default function BrandResourcesPage() {
  return (
    <section className="mx-auto max-w-[1352px] px-4 py-10 lg:px-20 lg:py-21">
      <h1 className="text-subheading text-aiesec-heading lg:text-adaptive-48 lg:leading-[1.2]">
        Brand Resources
      </h1>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {logos.map(({ id, label, background }) => (
          <div key={id}>
            <div className={`flex h-40 items-center justify-center rounded-20 ${background}`}>
              <CloudImage id={id} alt={`AIESEC in Nigeria — ${label}`} className="h-auto w-48" />
            </div>
            <a href={cld(id, "fl_attachment,f_png")} className="mt-3 inline-block text-body font-bold text-aiesec-blue underline">
              Download {label.toLowerCase()} (PNG)
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
