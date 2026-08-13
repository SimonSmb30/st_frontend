"use client";

import { useEffect, useState } from "react";
import { Mail, Info, Settings } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Marquee } from "@/registry/magicui/marquee";

import { ThemeToggle } from "./theme-toggle";
import "./tokens.css";

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t py-10 first:border-t-0 first:pt-0">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold">{title}</h2>
        {description && (
          <p className="text-muted-foreground mt-1 max-w-2xl text-sm">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

function ColorSwatch({
  name,
  varName,
  value,
  className,
}: {
  name: string;
  varName: string;
  value: string;
  className?: string;
}) {
  return (
    <div className="border-border overflow-hidden border">
      <div
        className={`h-16 w-full border-b ${className ?? ""}`}
        style={!className ? { background: `var(${varName})` } : undefined}
      />
      <div className="space-y-0.5 p-3">
        <div className="text-sm font-medium">{name}</div>
        <div className="text-muted-foreground font-mono text-xs">{varName}</div>
        <div className="text-muted-foreground font-mono text-xs">{value}</div>
      </div>
    </div>
  );
}

function SpacingRow({ token, px }: { token: string; px: number }) {
  return (
    <div className="flex items-center gap-4">
      <div className="text-muted-foreground w-24 shrink-0 font-mono text-xs">
        {token}
      </div>
      <div className="bg-primary h-4" style={{ width: `${px}px` }} />
      <div className="text-muted-foreground font-mono text-xs">{px}px</div>
    </div>
  );
}

function ShadowSample({
  name,
  className,
  value,
}: {
  name: string;
  className: string;
  value: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className={`bg-card size-24 border ${className}`} />
      <div className="text-center">
        <div className="text-sm font-medium">{name}</div>
        <div className="text-muted-foreground max-w-40 font-mono text-[10px] break-words">
          {value}
        </div>
      </div>
    </div>
  );
}

const NEUTRAL_COLORS = [
  { name: "Background", varName: "--background", value: "oklch(1 0 0) / oklch(0.145 0 0)" },
  { name: "Foreground", varName: "--foreground", value: "oklch(0.145 0 0) / oklch(0.985 0 0)" },
  { name: "Card", varName: "--card", value: "oklch(1 0 0) / oklch(0.205 0 0)" },
  { name: "Popover", varName: "--popover", value: "oklch(1 0 0) / oklch(0.205 0 0)" },
  { name: "Muted", varName: "--muted", value: "oklch(0.97 0 0) / oklch(0.269 0 0)" },
  { name: "Muted foreground", varName: "--muted-foreground", value: "oklch(0.556 0 0) / oklch(0.708 0 0)" },
  { name: "Accent", varName: "--accent", value: "oklch(0.97 0 0) / oklch(0.269 0 0)" },
  { name: "Border", varName: "--border", value: "oklch(0.922 0 0) / oklch(1 0 0 / 10%)" },
  { name: "Input", varName: "--input", value: "oklch(0.922 0 0) / oklch(1 0 0 / 15%)" },
  { name: "Ring", varName: "--ring", value: "oklch(0.708 0 0) / oklch(0.556 0 0)" },
];

const SPACING = [
  { token: "spacing-1", px: 4 },
  { token: "spacing-2", px: 8 },
  { token: "spacing-3", px: 12 },
  { token: "spacing-4", px: 16 },
  { token: "spacing-5", px: 20 },
  { token: "spacing-6", px: 24 },
  { token: "spacing-8", px: 32 },
  { token: "spacing-10", px: 40 },
  { token: "spacing-12", px: 48 },
  { token: "spacing-16", px: 64 },
];

const TYPE_SCALE = [
  { cls: "text-4xl", label: "text-4xl", meta: "36px / 40px" },
  { cls: "text-3xl", label: "text-3xl", meta: "30px / 36px" },
  { cls: "text-2xl", label: "text-2xl", meta: "24px / 32px" },
  { cls: "text-xl", label: "text-xl", meta: "20px / 28px" },
  { cls: "text-lg", label: "text-lg", meta: "18px / 28px" },
  { cls: "text-base", label: "text-base", meta: "16px / 24px" },
  { cls: "text-sm", label: "text-sm", meta: "14px / 20px" },
  { cls: "text-xs", label: "text-xs", meta: "12px / 16px" },
];

export default function DesignSystemPage() {
  const [isDark, setIsDark] = useState(false);

  // Scoped to <body> (not this div) so Radix portals (Dialog/Sheet/Select/
  // Popover/Tooltip render as direct children of <body>) pick up the same
  // tokens. Cleaned up on unmount so the rest of the app is unaffected.
  useEffect(() => {
    document.body.classList.add("ds-scope");
    return () => document.body.classList.remove("ds-scope");
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark", isDark);
    return () => document.body.classList.remove("dark");
  }, [isDark]);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <div>
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              st_frontend
            </p>
            <h1 className="text-3xl font-semibold">Design System</h1>
            <p className="text-muted-foreground mt-1 text-sm">
              Reine Referenzseite &mdash; kein produktiver Screen. Grundlage für
              alle neuen Seiten und Dashboards. Siehe{" "}
              <code className="bg-muted px-1 py-0.5 font-mono text-xs">
                design-system.md
              </code>{" "}
              für die vollständige Dokumentation.
            </p>
          </div>
          <ThemeToggle onToggle={setIsDark} />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Colors */}
        <Section
          id="colors"
          title="Farbpalette"
          description="Primärfarbe plus neutrale Grautöne. Keine zusätzliche Akzent-/Sekundärfarbe — Secondary wird auf die neutrale Farbe gemappt. Werte: Light / Dark."
        >
          <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            <ColorSwatch
              name="Primary"
              varName="--primary"
              value="rgb(0, 42, 200)"
            />
            <ColorSwatch
              name="Primary foreground"
              varName="--primary-foreground"
              value="oklch(0.985 0 0)"
            />
            <ColorSwatch
              name="Secondary (= neutral)"
              varName="--secondary"
              value="= var(--muted)"
            />
            <ColorSwatch
              name="Destructive"
              varName="--destructive"
              value="oklch(0.577 0.245 27.325)"
            />
          </div>
          <h3 className="mb-3 text-sm font-medium">Neutrale Skala</h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {NEUTRAL_COLORS.map((c) => (
              <ColorSwatch key={c.varName} {...c} />
            ))}
          </div>
          <h3 className="mt-6 mb-3 text-sm font-medium">
            Semantik-/Statusfarben (nur für Badges &amp; Alerts, keine Brand-Accents)
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            <ColorSwatch name="Success" varName="--success" value="oklch(0.6 0.16 145)" />
            <ColorSwatch name="Warning" varName="--warning" value="oklch(0.75 0.17 70)" />
            <ColorSwatch name="Info (= Primary)" varName="--info" value="= var(--primary)" />
            <ColorSwatch name="Error (= Destructive)" varName="--destructive" value="oklch(0.577 0.245 27.325)" />
          </div>
        </Section>

        {/* Typography */}
        <Section
          id="typography"
          title="Typografie"
          description="Schriftfamilie: --font-sans (Geist Sans) / --font-mono (Geist Mono). Skala und Schnitte wie in den bestehenden UI-Komponenten verwendet."
        >
          <div className="divide-y">
            {TYPE_SCALE.map((t) => (
              <div key={t.cls} className="flex items-baseline gap-4 py-3">
                <div className="text-muted-foreground w-24 shrink-0 font-mono text-xs">
                  {t.label}
                </div>
                <div className={`${t.cls} font-semibold`}>Aa Beispieltext</div>
                <div className="text-muted-foreground ml-auto font-mono text-xs">
                  {t.meta}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            <p className="text-base font-normal">font-normal (400) — Fließtext</p>
            <p className="text-base font-medium">font-medium (500) — Buttons, Labels, Tabs</p>
            <p className="text-base font-semibold">font-semibold (600) — Überschriften, Titel</p>
          </div>
        </Section>

        {/* Spacing */}
        <Section
          id="spacing"
          title="Abstände / Spacing"
          description="Tailwind-Standardskala (4px-Schritte, --spacing: 0.25rem). Balken zeigen die tatsächliche Breite in px."
        >
          <div className="space-y-3">
            {SPACING.map((s) => (
              <SpacingRow key={s.token} {...s} />
            ))}
          </div>
        </Section>

        {/* Shadows */}
        <Section
          id="shadows"
          title="Schatten"
          description="In UI-Komponenten verwendete Schattentiefen (Tailwind-Standardwerte, unverändert)."
        >
          <div className="flex flex-wrap gap-8">
            <ShadowSample name="shadow-xs" className="shadow-xs" value="0 1px 2px 0 rgb(0 0 0 / 0.05)" />
            <ShadowSample name="shadow-sm" className="shadow-sm" value="0 1px 3px rgb(0 0 0/.1), 0 1px 2px -1px rgb(0 0 0/.1)" />
            <ShadowSample name="shadow-md" className="shadow-md" value="0 4px 6px -1px rgb(0 0 0/.1), 0 2px 4px -2px rgb(0 0 0/.1)" />
            <ShadowSample name="shadow-lg" className="shadow-lg" value="0 10px 15px -3px rgb(0 0 0/.1), 0 4px 6px -4px rgb(0 0 0/.1)" />
          </div>
        </Section>

        {/* Radius */}
        <Section
          id="radius"
          title="Radius"
          description="Regel: border-radius = 0 überall, auch bei Elementen, die im Original rounded-full waren (Switch, Avatar, Badge, Checkbox)."
        >
          <div className="flex flex-wrap items-end gap-6">
            <div className="flex flex-col items-center gap-2">
              <div className="bg-primary size-16" />
              <span className="text-muted-foreground font-mono text-xs">rounded-none (0px)</span>
            </div>
            <div className="flex flex-col items-center gap-2 opacity-40">
              <div className="bg-primary size-16 rounded-xl" />
              <span className="text-muted-foreground font-mono text-xs line-through">
                rounded-xl (Original-Repo)
              </span>
            </div>
          </div>
        </Section>

        {/* Animations */}
        <Section
          id="animations"
          title="Animationen &amp; Übergänge"
          description="Transition-Utilities aus den UI-Komponenten sowie die vorhandenen marquee-Keyframes."
        >
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-medium">Hover-Transition (150ms)</h3>
              <Button className="transition-colors">Hover mich</Button>
              <p className="text-muted-foreground mt-2 text-xs">
                transition-all / transition-colors, genutzt in Button, Badge, Input
              </p>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-medium">Spinner (animate-spin)</h3>
              <Spinner className="size-6" />
            </div>
            <div>
              <h3 className="mb-3 text-sm font-medium">Skeleton (animate-pulse)</h3>
              <Skeleton className="h-6 w-40" />
            </div>
            <div>
              <h3 className="mb-3 text-sm font-medium">
                Dialog/Sheet fade + zoom (200&ndash;500ms)
              </h3>
              <p className="text-muted-foreground text-xs">
                data-[state=open]:animate-in data-[state=closed]:animate-out mit
                fade-in/zoom-in bzw. slide-in-from-*. Siehe Abschnitt
                &bdquo;Popups &amp; Dialoge&rdquo; unten.
              </p>
            </div>
          </div>
          <div className="mt-8">
            <h3 className="mb-3 text-sm font-medium">Marquee (--duration, --gap Keyframes)</h3>
            <div className="border">
              <Marquee pauseOnHover className="[--duration:20s]">
                {["Design", "System", "st_frontend", "Marquee", "Animation"].map(
                  (item) => (
                    <Badge key={item} variant="outline" className="rounded-none">
                      {item}
                    </Badge>
                  )
                )}
              </Marquee>
            </div>
          </div>
        </Section>

        {/* Buttons */}
        <Section id="buttons" title="Buttons" description="Varianten × Größen × Zustände.">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="default">Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon" aria-label="Einstellungen">
              <Settings />
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button>
              <Mail /> Mit Icon
            </Button>
            <Button disabled>Disabled</Button>
            <Button variant="outline" disabled>
              Disabled Outline
            </Button>
            <Button className="focus-visible:ring-[3px]">Focus (Tab drücken)</Button>
          </div>
        </Section>

        {/* Badges */}
        <Section
          id="badges"
          title="Badges"
          description="Für Status-Anzeigen: Default/Secondary/Outline = neutral, Destructive/Success/Warning/Info = Semantikfarben."
        >
          <div className="flex flex-wrap gap-2">
            <Badge className="rounded-none">Default</Badge>
            <Badge variant="secondary" className="rounded-none">Secondary</Badge>
            <Badge variant="outline" className="rounded-none">Outline</Badge>
            <Badge variant="destructive" className="rounded-none">Destructive</Badge>
            <Badge
              className="rounded-none border-transparent"
              style={{ background: "var(--success)", color: "var(--success-foreground)" }}
            >
              Success
            </Badge>
            <Badge
              className="rounded-none border-transparent"
              style={{ background: "var(--warning)", color: "var(--warning-foreground)" }}
            >
              Warning
            </Badge>
            <Badge
              className="rounded-none border-transparent"
              style={{ background: "var(--info)", color: "var(--info-foreground)" }}
            >
              Info
            </Badge>
          </div>
        </Section>

        {/* Cards */}
        <Section id="cards" title="Cards">
          <div className="grid gap-6 sm:grid-cols-2">
            <Card className="rounded-none">
              <CardHeader>
                <CardTitle>Kurs-Übersicht</CardTitle>
                <CardDescription>Beispielhafte Card mit Action.</CardDescription>
                <CardAction>
                  <Badge className="rounded-none">Aktiv</Badge>
                </CardAction>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Inhaltsbereich einer Card mit Fließtext, z.B. für
                  Dashboard-Kacheln oder Übersichtslisten.
                </p>
              </CardContent>
              <CardFooter className="gap-2">
                <Button size="sm">Öffnen</Button>
                <Button size="sm" variant="outline">
                  Details
                </Button>
              </CardFooter>
            </Card>
            <Card className="rounded-none">
              <CardHeader>
                <CardTitle>Nutzer</CardTitle>
                <CardDescription>Card mit Avatar &amp; Separator.</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center gap-3">
                <Avatar className="rounded-none">
                  <AvatarFallback className="rounded-none">MM</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">Max Mustermann</p>
                  <p className="text-muted-foreground text-xs">max@example.com</p>
                </div>
              </CardContent>
              <Separator />
              <CardFooter className="pt-6">
                <p className="text-muted-foreground text-xs">Zuletzt aktiv: heute</p>
              </CardFooter>
            </Card>
          </div>
        </Section>

        {/* Forms */}
        <Section id="forms" title="Formularfelder">
          <div className="grid max-w-xl gap-5">
            <div className="grid gap-1.5">
              <Label htmlFor="ds-input">Input</Label>
              <Input id="ds-input" placeholder="max@example.com" className="rounded-none" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="ds-input-disabled">Input (disabled)</Label>
              <Input id="ds-input-disabled" placeholder="Deaktiviert" disabled className="rounded-none" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="ds-select">Select</Label>
              <Select>
                <SelectTrigger id="ds-select" className="w-full rounded-none">
                  <SelectValue placeholder="Bitte wählen" />
                </SelectTrigger>
                <SelectContent className="rounded-none">
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="teacher">Teacher</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="ds-textarea">Textarea</Label>
              <Textarea id="ds-textarea" placeholder="Nachricht…" className="rounded-none" />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="ds-checkbox" className="rounded-none" />
              <Label htmlFor="ds-checkbox">Checkbox-Label</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch id="ds-switch" className="rounded-none" />
              <Label htmlFor="ds-switch">Switch-Label</Label>
              <span className="text-muted-foreground text-xs">
                (Thumb bleibt rund &mdash; funktionale Ausnahme, siehe design-system.md)
              </span>
            </div>
          </div>
        </Section>

        {/* Overlays */}
        <Section id="overlays" title="Popups, Dialoge &amp; Tooltips">
          <div className="flex flex-wrap gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Dialog öffnen</Button>
              </DialogTrigger>
              <DialogContent className="rounded-none">
                <DialogHeader>
                  <DialogTitle>Beispiel-Dialog</DialogTitle>
                  <DialogDescription>
                    Fade + Zoom-Animation, eckige Ecken, Overlay bg-black/50.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Abbrechen</Button>
                  </DialogClose>
                  <Button>Bestätigen</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">Sheet öffnen</Button>
              </SheetTrigger>
              <SheetContent className="rounded-none">
                <SheetHeader>
                  <SheetTitle>Beispiel-Sheet</SheetTitle>
                  <SheetDescription>
                    Slide-in von rechts, 500ms beim Öffnen, 300ms beim Schließen.
                  </SheetDescription>
                </SheetHeader>
                <SheetFooter>
                  <SheetClose asChild>
                    <Button variant="outline">Schließen</Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Popover öffnen</Button>
              </PopoverTrigger>
              <PopoverContent className="rounded-none">
                <p className="text-sm">Kurzer Kontext-Inhalt im Popover.</p>
              </PopoverContent>
            </Popover>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Info">
                  <Info />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="rounded-none">Tooltip-Inhalt</TooltipContent>
            </Tooltip>
          </div>
        </Section>

        {/* Tabs */}
        <Section id="tabs" title="Tabs">
          <Tabs defaultValue="overview" className="max-w-md">
            <TabsList className="rounded-none">
              <TabsTrigger value="overview" className="rounded-none">
                Übersicht
              </TabsTrigger>
              <TabsTrigger value="details" className="rounded-none">
                Details
              </TabsTrigger>
              <TabsTrigger value="settings" className="rounded-none">
                Einstellungen
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="text-muted-foreground text-sm">
              Übersichts-Inhalt.
            </TabsContent>
            <TabsContent value="details" className="text-muted-foreground text-sm">
              Detail-Inhalt.
            </TabsContent>
            <TabsContent value="settings" className="text-muted-foreground text-sm">
              Einstellungs-Inhalt.
            </TabsContent>
          </Tabs>
        </Section>

        {/* Alerts */}
        <Section id="alerts" title="Alerts">
          <div className="grid gap-4">
            <Alert className="rounded-none">
              <Info />
              <AlertTitle>Hinweis</AlertTitle>
              <AlertDescription>Neutraler Informations-Alert.</AlertDescription>
            </Alert>
            <Alert variant="destructive" className="rounded-none">
              <Info />
              <AlertTitle>Fehler</AlertTitle>
              <AlertDescription>Etwas ist schiefgelaufen.</AlertDescription>
            </Alert>
          </div>
        </Section>
      </main>
    </div>
  );
}
