"use client";

import { useState } from "react";
import { searchPeople, Person } from "@/lib/crustdata";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Person[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    const data = await searchPeople(query);
    setResults(data?.data || []);
    setLoading(false);
  };

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-center">
        HireMind — AI Recruiting Powered by Crustdata
      </h1>

      <div className="flex gap-2 mb-6">
        <Input
          placeholder="e.g. Machine Learning Engineer in Bengaluru startups"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </Button>
      </div>

      <div className="space-y-3">
        {results.map((person) => (
          <Card key={person.id} className="p-4">
            <h2 className="font-semibold text-lg">
              {person.full_name} — {person.title}
            </h2>
            <p className="text-sm text-gray-600">{person.company_name}</p>
            <p className="text-sm">
              {person.location_city}, {person.location_country}
            </p>
            <a
              href={person.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 text-sm"
            >
              View on LinkedIn
            </a>
          </Card>
        ))}
      </div>
    </main>
  );
}
