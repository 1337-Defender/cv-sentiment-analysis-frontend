import {
  createLazyFileRoute,
  redirect,
  useNavigate,
} from "@tanstack/react-router";
import { SigninAccount } from "@/components/loginAccount";
import { useAuthContext } from "@/helpers/authContext";
import { useEffect } from "react";

export const Route = createLazyFileRoute("/signin")({
  // @ts-expect-error beforeLoad is valid but TS doesn't recognize it due to version mismatch
  beforeLoad: ({ context, location }) => {
    if (!context.user) {
      throw redirect({ to: "/", search: { redirect: location.href } });
    }
  },
  component: Index,
});

function Index() {
  const navigate = useNavigate({ from: "/signin" });
  const { user } = useAuthContext();

  useEffect(() => {
    if (user !== null) navigate({ to: "/" });
  }, [navigate, user]);
  return (
    <div className="flex min-h-screen p-4 justify-center items-center">
      <SigninAccount />
    </div>
  );
}
