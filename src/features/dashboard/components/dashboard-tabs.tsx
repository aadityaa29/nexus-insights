"use client";

import { ReactNode } from "react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import {
  LayoutDashboard,
  Trophy,
  Lightbulb,
  GitCompare,
  Users,
} from "lucide-react";

interface Props {
  overview: ReactNode;
  competitors: ReactNode;
  recommendations: ReactNode;
  gaps: ReactNode;
  leads: ReactNode;
}

export default function DashboardTabs({
  overview,
  competitors,
  recommendations,
  gaps,
  leads,
}: Props) {
  return (
    <Tabs
      defaultValue="competitors"
      className="w-full"
    >
      {/* Navigation */}

      <div className="sticky top-4 z-50 mb-10">
        <div
          className="
          rounded-3xl
          border
          border-white/10
          bg-black/60
          backdrop-blur-2xl
          p-2
          shadow-[0_0_40px_rgba(139,92,246,0.15)]
          "
        >
          <TabsList
  className="
  flex
  w-full
  gap-2
  bg-transparent
  h-auto
  p-0
  "
>
  <TabsTrigger
    value="competitors"
    className="
    flex-1 h-14 rounded-2xl
    flex items-center justify-center gap-2
    text-zinc-400
    hover:text-white hover:bg-white/5
    data-[state=active]:bg-gradient-to-r
    data-[state=active]:from-violet-600
    data-[state=active]:to-fuchsia-600
    data-[state=active]:text-white
    data-[state=active]:shadow-lg
    data-[state=active]:shadow-violet-500/30
    transition-all duration-300
    "
  >
    <Trophy size={18} />
    <span className="hidden md:inline">
      Competitors
    </span>
  </TabsTrigger>

  <TabsTrigger
    value="recommendations"
    className="
    flex-1 h-14 rounded-2xl
    flex items-center justify-center gap-2
    text-zinc-400
    hover:text-white hover:bg-white/5
    data-[state=active]:bg-gradient-to-r
    data-[state=active]:from-violet-600
    data-[state=active]:to-fuchsia-600
    data-[state=active]:text-white
    data-[state=active]:shadow-lg
    data-[state=active]:shadow-violet-500/30
    transition-all duration-300
    "
  >
    <Lightbulb size={18} />
    <span className="hidden md:inline">
      Strategy
    </span>
  </TabsTrigger>

  <TabsTrigger
    value="gaps"
    className="
    flex-1 h-14 rounded-2xl
    flex items-center justify-center gap-2
    text-zinc-400
    hover:text-white hover:bg-white/5
    data-[state=active]:bg-gradient-to-r
    data-[state=active]:from-violet-600
    data-[state=active]:to-fuchsia-600
    data-[state=active]:text-white
    data-[state=active]:shadow-lg
    data-[state=active]:shadow-violet-500/30
    transition-all duration-300
    "
  >
    <GitCompare size={18} />
    <span className="hidden md:inline">
      Feature Gaps
    </span>
  </TabsTrigger>

  <TabsTrigger
    value="leads"
    className="
    flex-1 h-14 rounded-2xl
    flex items-center justify-center gap-2
    text-zinc-400
    hover:text-white hover:bg-white/5
    data-[state=active]:bg-gradient-to-r
    data-[state=active]:from-violet-600
    data-[state=active]:to-fuchsia-600
    data-[state=active]:text-white
    data-[state=active]:shadow-lg
    data-[state=active]:shadow-violet-500/30
    transition-all duration-300
    "
  >
    <Users size={18} />
    <span className="hidden md:inline">
      Leads
    </span>
  </TabsTrigger>

  <TabsTrigger
    value="overview"
    className="
    flex-1 h-14 rounded-2xl
    flex items-center justify-center gap-2
    text-zinc-400
    hover:text-white hover:bg-white/5
    data-[state=active]:bg-gradient-to-r
    data-[state=active]:from-violet-600
    data-[state=active]:to-fuchsia-600
    data-[state=active]:text-white
    data-[state=active]:shadow-lg
    data-[state=active]:shadow-violet-500/30
    transition-all duration-300
    "
  >
    <LayoutDashboard size={18} />
    <span className="hidden md:inline">
      Overview
    </span>
  </TabsTrigger>
</TabsList>
        </div>
      </div>

      {/* Content */}

      <TabsContent
        value="overview"
        className="mt-0"
      >
        {overview}
      </TabsContent>

      <TabsContent
        value="competitors"
        className="mt-0"
      >
        {competitors}
      </TabsContent>

      <TabsContent
        value="recommendations"
        className="mt-0"
      >
        {recommendations}
      </TabsContent>

      <TabsContent
        value="gaps"
        className="mt-0"
      >
        {gaps}
      </TabsContent>

      <TabsContent
        value="leads"
        className="mt-0"
      >
        {leads}
      </TabsContent>
    </Tabs>
  );
}