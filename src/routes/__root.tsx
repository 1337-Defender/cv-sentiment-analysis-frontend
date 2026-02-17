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
        <img src="/manipal-logo-white.png" className="absolute bottom-4 right-0 h-18" alt="manipal logo"/>
        <img src="/Nexora%20Logo.webp" className="absolute bottom-4 left-4 h-18" alt="manipal logo"/>
        {/*<h1 className="absolute bottom-3 tracking-wider text-3xl left-3 font-[Georgia]">NEXORA</h1>*/}
      </div>
      <Toaster richColors />
      {/*<TanStackRouterDevtools position="bottom-right" />*/}
    </>
  );
}
