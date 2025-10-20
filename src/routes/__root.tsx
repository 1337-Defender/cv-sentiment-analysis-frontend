import {
  Outlet,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { Toaster } from "sonner";

interface MyRouterContext {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  user: any; //Make this any kind of user type
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: RootComponent,
});

function RootComponent() {

  return (
    <>
      <div className="min-h-screen min-y-screen relative">
        <Outlet/>
        <img src="/manipal-logo-white.png" className="absolute bottom-1 right-0" alt="manipal logo"/>
      </div>
      <Toaster richColors />
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
}
