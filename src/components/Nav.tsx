"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Settings } from "lucide-react";

export default function Nav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-2 py-2">
      <nav className="grid gap-1 px-2">
        <Link href="/">
          <Button
            variant={pathname === "/" ? "secondary" : "ghost"}
            className="w-full justify-start gap-2"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Button>
        </Link>
        <Link href="/settings">
          <Button
            variant={pathname === "/settings" ? "secondary" : "ghost"}
            className="w-full justify-start gap-2"
          >
            <Settings className="h-4 w-4" />
            Settings
          </Button>
        </Link>
      </nav>
    </div>
  );
}