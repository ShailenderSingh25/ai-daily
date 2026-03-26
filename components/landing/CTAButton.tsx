import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function CTAButton() {
  return (
    <Link href="/learning">
      <Button variant="primary" className="mt-6">
        Start Learning
      </Button>
    </Link>
  );
}
