import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { ContactSection } from "@/components/sections/ContactSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Selected Maxim Thermal Engineering projects: remote radiators, shell & tube heat exchangers, steam condensing units, AHU coils, oil coolers and more.",
  path: "/projects",
  image: "/images/proj-engro-ahu-coil.webp",
});

export default function ProjectsPage() {
  return (
    <>
      <ProjectsShowcase headingLevel="h1" />
      <ContactSection />
    </>
  );
}
