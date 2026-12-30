import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="section-y grid-texture bg-light lg:!pt-[150px]">
      <div className="container-x">
        <p className="display mb-3 text-[80px] text-red">404</p>
        <h1 className="display mb-4 text-[clamp(28px,4vw,48px)]">Page not found</h1>
        <p className="mb-8 max-w-[50ch] text-muted">The page you were looking for doesn’t exist or has moved.</p>
        <div className="flex flex-wrap gap-3.5">
          <Button href="/" arrow>Back to Home</Button>
          <Button href="/solutions" variant="outline">View Solutions</Button>
        </div>
      </div>
    </section>
  );
}
