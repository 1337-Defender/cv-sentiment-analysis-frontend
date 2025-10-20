import {createFileRoute, redirect} from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
    beforeLoad: ({ context }) => {
        const { user } = context.user;
        if (!user) {
            throw redirect({ to: "/signin" });
        }
        else {
          throw redirect({ to: "/feedback" })
        }
    },
    component: Index
});

function Index() {
  return (
    <div className="container mx-auto px-4 py-16">
      <p>If you're seeing this, something has gone very wrong. Like really wrong.</p>
      <Button asChild>
        <Link to="/signin">Go to Sign in</Link>
      </Button>
    </div>
  );
}
