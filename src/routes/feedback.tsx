import { createFileRoute } from '@tanstack/react-router'
import FeedbackRoot from "@/components/feedback-root.tsx";

export const Route = createFileRoute('/feedback')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <FeedbackRoot />
    </>
  );
}
