"use client";
import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "./components/ui/card";

type Section = { id: string; label: string; body?: string[]; bullets?: string[] };
type TimelineItem = { time: string; detail: string };
type Story = { title: string; date?: string; location?: string; sections: Section[]; timeline?: TimelineItem[] };
type StoryIndexItem = { id: string; title: string; url: string };

function renderText(txt: string) {
  const parts = txt.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : <React.Fragment key={i}>{p}</React.Fragment>
  );
}

export default function NewsApp({
  indexUrl = "/stories/index.json",
  pageBgClassName = "bg-blue-50",
}: {
  indexUrl?: string;
  pageBgClassName?: string;
}) {
  const [stories, setStories] = useState<StoryIndexItem[]>([]);
  const [storyUrl, setStoryUrl] = useState<string>("");
  const [story, setStory] = useState<Story | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loadingIndex, setLoadingIndex] = useState(true);
  const [loadingStory, setLoadingStory] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  // Load the story index
  useEffect(() => {
    let cancelled = false;
    setLoadingIndex(true);
    fetch(indexUrl, { cache: "no-store" })
      .then(async (r) => {
        if (!r.ok) throw new Error(`Index HTTP ${r.status}`);
        const items = (await r.json()) as StoryIndexItem[];
        if (!cancelled) {
          setStories(items);
          setStoryUrl(items[0]?.url || "");
          setErr(null);
        }
      })
      .catch((e) => !cancelled && setErr(e.message || "Failed to load index"))
      .finally(() => !cancelled && setLoadingIndex(false));
    return () => {
      cancelled = true;
    };
  }, [indexUrl]);

  // Load selected story
  useEffect(() => {
    if (!storyUrl) return;
    let cancelled = false;
    setLoadingStory(true);
    fetch(storyUrl, { cache: "no-store" })
      .then(async (r) => {
        if (!r.ok) throw new Error(`Story HTTP ${r.status}`);
        const j = (await r.json()) as Story;
        if (!cancelled) {
          setStory(j);
          setActiveId(j.sections?.[0]?.id ?? (j.timeline ? "timeline" : null));
          setErr(null);
        }
      })
      .catch((e) => !cancelled && setErr(e.message || "Failed to load story"))
      .finally(() => !cancelled && setLoadingStory(false));
    return () => {
      cancelled = true;
    };
  }, [storyUrl]);

  const tabs = useMemo(() => story?.sections ?? [], [story]);

  return (
    <div className={`min-h-screen ${pageBgClassName} py-8 px-4`}>
      <div className="mx-auto max-w-3xl">
        {/* Story selector */}
        <Card className="mb-6 rounded-2xl border border-gray-200/70 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Select Story</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row gap-3 md:items-center">
            {loadingIndex ? (
              <div className="text-sm text-muted-foreground">Loading story list…</div>
            ) : err ? (
              <div className="text-sm text-red-600">Error: {err}</div>
            ) : stories.length === 0 ? (
              <div className="text-sm text-muted-foreground">No stories found in index.</div>
            ) : (
              <>
                <select
                  className="w-full md:flex-1 rounded-lg border border-gray-300 bg-white p-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                  value={storyUrl}
                  onChange={(e) => setStoryUrl(e.target.value)}
                >
                  {stories.map((s) => (
                    <option key={s.id} value={s.url}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <Button
                  onClick={() => setStoryUrl(storyUrl)}
                  variant="outline"
                  className="rounded-xl"
                  disabled={!storyUrl || loadingStory}
                >
                  {loadingStory ? "Loading…" : "Load"}
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Story content */}
        {loadingStory && <div className="text-sm text-muted-foreground">Loading story…</div>}
        {err && !loadingStory && <div className="text-sm text-red-600">Error: {err}</div>}

        {story && !loadingStory && (
          <>
            <header className="mb-6 text-center">
              <h1 className="text-3xl font-extrabold tracking-tight">{story.title}</h1>
              {(story.date || story.location) && (
                <p className="mt-2 text-sm text-muted-foreground">
                  {[story.date, story.location].filter(Boolean).join(" • ")}
                </p>
              )}
            </header>

            {/* Tabs */}
            <div className="mb-8 flex flex-wrap justify-center gap-2">
              {tabs.map((t) => (
                <Button
                  key={t.id}
                  onClick={() => setActiveId(t.id)}
                  variant={activeId === t.id ? "default" : "outline"}
                  size="sm"
                  className={`rounded-xl px-4 transition-all ${
                    activeId === t.id
                      ? "shadow-sm ring-1 ring-black/5"
                      : "bg-gradient-to-b from-white to-slate-50"
                  } hover:-translate-y-0.5 hover:shadow-md`}
                >
                  {t.label}
                </Button>
              ))}
              {story.timeline && story.timeline.length > 0 && (
                <Button
                  onClick={() => setActiveId("timeline")}
                  variant={activeId === "timeline" ? "default" : "outline"}
                  size="sm"
                  className={`rounded-xl px-4 transition-all ${
                    activeId === "timeline"
                      ? "shadow-sm ring-1 ring-black/5"
                      : "bg-gradient-to-b from-white to-slate-50"
                  } hover:-translate-y-0.5 hover:shadow-md`}
                >
                  Timeline
                </Button>
              )}
            </div>

            {/* Active panel */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
              {activeId === "timeline" && story.timeline ? (
                <Card className="rounded-2xl border border-gray-200/70 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.09)]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl">Timeline of Events</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <ol className="space-y-3">
                      {story.timeline.map((item, i) => (
                        <li
                          key={`${item.time}-${i}`}
                          className="flex gap-3 rounded-xl border border-gray-200/70 bg-white/70 p-3"
                        >
                          <div className="min-w-[110px] font-semibold">{item.time}</div>
                          <div className="flex-1 text-sm text-muted-foreground">{item.detail}</div>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              ) : (
                (() => {
                  const active = tabs.find((t) => t.id === activeId);
                  if (!active) return <div className="text-sm text-muted-foreground">Select a tab.</div>;
                  return (
                    <Card className="rounded-2xl border border-gray-200/70 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.09)]">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-xl">{active.label}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 pb-6">
                        {active.body?.map((p, i) => <p key={i}>{renderText(p)}</p>)}
                        {active.bullets && active.bullets.length > 0 && (
                          <ul className="list-disc pl-5 text-sm text-muted-foreground">
                            {active.bullets.map((b, i) => <li key={i}>{renderText(b)}</li>)}
                          </ul>
                        )}
                      </CardContent>
                    </Card>
                  );
                })()
              )}
            </motion.div>

            <p className="mt-8 text-center text-xs text-muted-foreground">
              Update <code>/public/stories/*.json</code> and <code>index.json</code> to change content.
            </p>
          </>
        )}
      </div>
    </div>
  );
}