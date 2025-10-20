import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { signIn } from "@/helpers/auth";
import { toast } from "sonner";

export function SigninAccount() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate({ from: "/signin" });

  const handleSignin = async () => {
    try {
      if (!email || !password) {
        toast.warning("Please enter a Email and a Password.");
        return;
      }
      const test = await signIn(email, password);
      if (!test) {
        toast.error("Sign in failed, please try again.");
        return;
      }
      return navigate({ to: "/" });
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <Card className="w-full h-full max-w-sm mx-auto">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Sign in</CardTitle>
        <CardDescription>
          Enter kiosk credentials to login
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 bg-">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEmail(e.target.value)
            }
            id="email"
            type="email"
            placeholder="m@example.com"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPassword(e.target.value)
            }
            id="password"
            type="password"
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleSignin} className="w-full bg-[#FF7119] hover:bg-[#ff811b] text-white">
          Sign in
        </Button>
      </CardFooter>
    </Card>
  );
}
