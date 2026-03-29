import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NewsPrototype() {
  const [role, setRole] = useState("investor");
  const [query, setQuery] = useState("");

  const newsData = {
    investor: [
      "RBI policy impacts debt mutual funds",
      "Top 5 stocks driving Nifty growth",
    ],
    founder: [
      "Startup funding drops 20% in Q1",
      "New AI startup raises $50M",
    ],
    student: [
      "What is Inflation? Explained simply",
      "How Budget affects you",
    ],
  };

  return (
    <div className="p-6 grid gap-6">
      <h1 className="text-2xl font-bold">My ET — AI Newsroom</h1>

      {/* Role Selector */}
      <div className="flex gap-2">
        {Object.keys(newsData).map((r) => (
          <Button key={r} onClick={() => setRole(r)}>
            {r}
          </Button>
        ))}
      </div>

      {/* Personalized Feed */}
      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold">Personalized Feed</h2>
          {newsData[role].map((item, i) => (
            <p key={i}>• {item}</p>
          ))}
        </CardContent>
      </Card>

      {/* News Navigator */}
      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold">News Navigator</h2>
          <Input
            placeholder="Ask about any topic (e.g., Budget 2026)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <p className="mt-2 text-sm text-gray-600">
            AI Brief: {query && `Summary for "${query}" will appear here.`}
          </p>
        </CardContent>
      </Card>

      {/* Story Arc Tracker */}
      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold">Story Arc Tracker</h2>
          <p>📈 Timeline: Event 1 → Event 2 → Event 3</p>
          <p>👥 Key Players: Govt, Corporates</p>
          <p>🔮 Prediction: Market volatility expected</p>
        </CardContent>
      </Card>

      {/* AI Video Studio */}
      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold">AI Video Studio</h2>
          <p>🎬 Auto-generated video preview</p>
          <Button>Generate Video</Button>
        </CardContent>
      </Card>

      {/* Vernacular Engine */}
      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold">Vernacular News</h2>
          <p>Translate news into:</p>
          <div className="flex gap-2 mt-2">
            <Button>Hindi</Button>
            <Button>Tamil</Button>
            <Button>Bengali</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
