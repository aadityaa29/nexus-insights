"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Brain, Rocket, Target, ArrowRight } from "lucide-react";

import { useAnalysisStore } from "@/src/store/analysis-store";

export default function HomePage() {
  const router = useRouter();

  const { setResult } = useAnalysisStore();

  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!idea.trim()) return;

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "/api/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            idea,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Analysis failed"
        );
      }

      setResult(data.data);

      router.push("/dashboard");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* Background Effects */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.25),transparent_40%)]" />

      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[180px]" />

      <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[180px]" />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* HERO */}

        <section className="pt-24 pb-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-sm text-zinc-300">
            <Sparkles size={16} />
            AI Founder Intelligence Platform
          </div>

          <h1 className="mt-8 text-6xl md:text-8xl font-black tracking-tight">
            Build Startups
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              With Intelligence
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-xl text-zinc-400 leading-relaxed">
            Nexus Insights uses AI to discover
            competitors, identify feature gaps,
            validate markets, generate leads and
            reveal growth opportunities before
            you write a single line of code.
          </p>

          {/* Stats */}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14 max-w-5xl mx-auto">
            {[
              "Competitor Discovery",
              "Feature Gap Analysis",
              "Lead Generation",
              "GTM Strategy",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5"
              >
                <p className="text-zinc-300 text-sm">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* MAIN ANALYSIS CARD */}

        <section className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-transparent to-cyan-500/10" />

            <div className="relative p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <Brain className="text-violet-400" />
                <h2 className="text-2xl font-bold">
                  Analyze Startup Idea
                </h2>
              </div>

              <textarea
                value={idea}
                onChange={(e) =>
                  setIdea(e.target.value)
                }
                placeholder={`Describe your startup idea...

Example:
AI-powered platform that helps founders discover competitors, identify feature gaps, generate GTM strategy and validate markets automatically.`}
                className="
                  w-full
                  h-64
                  resize-none
                  rounded-3xl
                  border
                  border-white/10
                  bg-black/40
                  p-6
                  text-lg
                  outline-none
                  focus:border-violet-500
                  transition-all
                "
              />

              <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-8 gap-4">
                <p className="text-zinc-400">
                  AI-powered competitive
                  intelligence in seconds.
                </p>

                <button
                  onClick={
                    handleAnalyze
                  }
                  disabled={
                    loading ||
                    !idea.trim()
                  }
                  className="
                    group
                    flex
                    items-center
                    gap-3
                    px-8
                    py-4
                    rounded-2xl
                    font-semibold
                    bg-gradient-to-r
                    from-violet-600
                    to-fuchsia-600
                    hover:scale-105
                    transition-all
                    disabled:opacity-50
                    disabled:hover:scale-100
                  "
                >
                  {loading
                    ? "Analyzing..."
                    : "Analyze Startup"}

                  {!loading && (
                    <ArrowRight
                      size={18}
                      className="
                      transition-transform
                      group-hover:translate-x-1
                    "
                    />
                  )}
                </button>
              </div>

              {error && (
                <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
                  {error}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* FEATURES */}

        <section className="py-24">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8">
              <Rocket className="text-violet-400 mb-5" />
              <h3 className="text-xl font-bold">
                Market Validation
              </h3>
              <p className="mt-3 text-zinc-400">
                Validate startup ideas using
                AI-powered market analysis and
                competitive research.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8">
              <Target className="text-cyan-400 mb-5" />
              <h3 className="text-xl font-bold">
                Competitor Intelligence
              </h3>
              <p className="mt-3 text-zinc-400">
                Discover direct competitors,
                identify strengths, weaknesses
                and feature opportunities.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8">
              <Brain className="text-fuchsia-400 mb-5" />
              <h3 className="text-xl font-bold">
                AI Recommendations
              </h3>
              <p className="mt-3 text-zinc-400">
                Receive actionable product,
                GTM and growth strategies
                generated by AI.
              </p>
            </div>
          </div>
        </section>

        {/* LOADING STATE */}

        {loading && (
          <section className="pb-24">
            <div className="space-y-5">
              {[...Array(4)].map(
                (_, index) => (
                  <div
                    key={index}
                    className="
                    h-32
                    rounded-3xl
                    bg-white/5
                    border
                    border-white/10
                    animate-pulse
                  "
                  />
                )
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}