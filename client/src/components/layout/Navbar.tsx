import { Link, useLocation } from "wouter";
import { Activity, Heart, Users, Menu, X, Leaf } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Dashboard", icon: Activity },
    { href: "/family-tree", label: "Family Network", icon: Users },
    { href: "/health-plan", label: "Vitality Plan", icon: Heart },
  ];

  return (
    <nav className="border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 font-display font-bold text-2xl text-primary tracking-tight">
            <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Leaf className="size-5 text-primary" />
            </div>
            GenHealth
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <a
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary",
                  location === link.href
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                <link.icon className="size-4" />
                {link.label}
              </a>
            </Link>
          ))}
          <Button variant="default" size="sm" className="ml-4 font-medium">
            My Records
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-10">
                {links.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <a
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-4 text-lg font-medium p-2 rounded-md hover:bg-muted transition-colors",
                        location === link.href
                          ? "text-primary bg-primary/5"
                          : "text-foreground"
                      )}
                    >
                      <link.icon className="size-5" />
                      {link.label}
                    </a>
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
