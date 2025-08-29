// ShootingOverview.js
import React, { useState } from "react";
import { motion } from "framer-motion";

// shadcn/ui components (added via `shadcn add button card`)
import { Button } from "./components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "./components/ui/card";


export default function ShootingOverview() {
  const [view, setView] = useState("overview");

  // Simple timeline dataset (edit times/entries as needed)
  const timeline = [
    { time: "8:30 a.m.", detail: "Shooter opened fire during back-to-school Mass." },
    { time: "8:35 a.m.", detail: "911 calls surge; police dispatched immediately." },
    { time: "8:45 a.m.", detail: "First responders arrive; evacuations begin." },
    { time: "9:00 a.m.", detail: "Shooter confirmed deceased." },
    { time: "9:15 a.m.", detail: "Victims transported to local hospitals." },
    { time: "10:00 a.m.", detail: "FBI/ATF assume investigation; evidence recovered." },
    { time: "Afternoon", detail: "Press conferences; flags ordered at half-staff." },
    { time: "Evening", detail: "Community vigils across Minneapolis." },
  ];

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "victims", label: "Victims" },
    { id: "shooter", label: "Shooter" },
    { id: "response", label: "Response" },
    { id: "timeline", label: "Timeline" },
  ];

  const SectionWrapper = ({ children }) => (
    <motion.div
      key={view}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-4 text-center text-2xl font-bold">
        Minneapolis Catholic School Shooting — August 27, 2025
      </h1>

      {/* Tab buttons */}
      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {tabs.map((t) => (
          <Button
            key={t.id}
            variant={view === t.id ? "default" : "outline"}
            className="rounded-xl"
            onClick={() => setView(t.id)}
          >
            {t.label}
          </Button>
        ))}
      </div>

      {/* Sections */}
      {view === "overview" && (
        <SectionWrapper>
          <Card className="rounded-2xl shadow-xl">
            <CardHeader>
              <CardTitle>Incident Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>
                On <b>August 27, 2025</b>, a mass shooting occurred around <b>8:30 a.m.</b> at
                <b> Annunciation Catholic School</b> in Minneapolis during a back-to-school Mass.
              </p>
              <ul className="list-disc pl-5">
                <li>Location: Church/School of the Annunciation, South Minneapolis</li>
                <li>Event context: First week of school; all-school Mass</li>
              </ul>
            </CardContent>
          </Card>
        </SectionWrapper>
      )}

      {view === "victims" && (
        <SectionWrapper>
          <Card className="rounded-2xl shadow-xl">
            <CardHeader>
              <CardTitle>Victims & Casualties</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <ul className="list-disc pl-5">
                <li>2 children killed (ages 8 and 10)</li>
                <li>17 injured — 14 children and 3 elderly parishioners</li>
                <li>Reports indicated injured individuals were expected to survive post-surgery</li>
              </ul>
            </CardContent>
          </Card>
        </SectionWrapper>
      )}

      {view === "shooter" && (
        <SectionWrapper>
          <Card className="rounded-2xl shadow-xl">
            <CardHeader>
              <CardTitle>Shooter Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>
                The shooter was identified as <b>Robin M. Westman</b>, 23, who died of a self-inflicted
                gunshot wound at the scene.
              </p>
              <p>
                Multiple legally purchased firearms (rifle, shotgun, pistol) were reportedly used. The
                investigation has been described as exploring potential <b>domestic terrorism</b> and an{" "}
                <b>anti-Catholic hate crime</b>.
              </p>
            </CardContent>
          </Card>
        </SectionWrapper>
      )}

      {view === "response" && (
        <SectionWrapper>
          <Card className="rounded-2xl shadow-xl">
            <CardHeader>
              <CardTitle>Community & Official Response</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <ul className="list-disc pl-5">
                <li>Local, state, and federal leaders issued statements and condolences.</li>
                <li>Flags ordered at half-staff through August 31.</li>
                <li>Family reunification and community support resources were organized.</li>
                <li>Vigils held across Minneapolis.</li>
              </ul>
            </CardContent>
          </Card>
        </SectionWrapper>
      )}

      {view === "timeline" && (
        <SectionWrapper>
          <Card className="rounded-2xl shadow-xl">
            <CardHeader>
              <CardTitle>Timeline of Events</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3">
                {timeline.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="min-w-[110px] font-semibold">{item.time}</div>
                    <div className="flex-1">{item.detail}</div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </SectionWrapper>
      )}

      {/* Optional: small footer note */}
      <p className="mt-6 text-center text-xs text-muted-foreground">
        This artifact is for informational/educational use and may be updated as verified details emerge.
      </p>
    </div>
  );
}