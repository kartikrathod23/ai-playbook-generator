"use client";

import { useState } from "react";
import axios from "axios";
import PlaybookViewer from "@/components/PlaybookViewer";
import { useRef } from "react";

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const [playbook, setPlaybook] = useState<any>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    problemTitle: "Interview Scheduling System",

    problemStatement:"100 partner companies send 500 interview scheduling requests daily. Candidates have already agreed to interview. The objective is to ensure candidates schedule their interviews using the provided Calendly links.",

    goals:"80% of interview scheduling should happen within 24 hours of receiving the request.",

    constraints:"Only 2 interns are available. Candidates may ignore emails, miss calls, forget scheduling, or delay responses.",

    timeline: "24 Hours",
  });

  const [team, setTeam] = useState([
    {
      name: "Ram",
      role: "Operations Intern",
      strengths: "Calling, Follow Ups, Communication",
    },
    {
      name: "Shyam",
      role: "Operations Intern",
      strengths: "Email, Tracking, Documentation",
    },
  ]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleTeamChange = (
    index: number,
    field: string,
    value: string
  ) => {
    const updated = [...team];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setTeam(updated);
  };

  const addMember = () => {
    setTeam([
      ...team,
      {
        name: "",
        role: "",
        strengths: "",
      },
    ]);
  };

  const removeMember = (index: number) => {
    const updated = team.filter(
      (_, i) => i !== index
    );

    setTeam(updated);
  };

  const generatePlaybook = async () => {
    try {
      setLoading(true);

      const payload = new FormData();

      payload.append(
        "problemTitle",
        formData.problemTitle
      );

      payload.append(
        "problemStatement",
        formData.problemStatement
      );

      payload.append(
        "goals",
        formData.goals
      );

      payload.append(
        "constraints",
        formData.constraints
      );

      payload.append(
        "timeline",
        formData.timeline
      );

      payload.append(
        "team",
        JSON.stringify(team)
      );

      const response = await axios.post(
        "https://ai-playbook-generator.onrender.com/api/playbook/generate",
        payload
      );

      setPlaybook(response.data.playbook);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 200);

    } catch (err) {
      console.error(err);
      alert("Failed to generate playbook");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-6xl mx-auto py-10 px-6">

        <h1 className="text-5xl font-bold mb-3">
          AI Operations Playbook Generator
        </h1>

        <p className="text-gray-600 mb-8">
          Generate SOPs, workflows, escalation
          matrices, ownership plans, KPIs and
          execution playbooks for operational
          problems.
        </p>

        <div className="bg-white rounded-2xl shadow p-6 mb-8">

          <h2 className="text-2xl font-semibold mb-5">
            Problem Details
          </h2>

          <input
            className="border p-3 w-full rounded mb-4"
            name="problemTitle"
            value={formData.problemTitle}
            onChange={handleChange}
          />

          <textarea
            className="border p-3 w-full rounded mb-4"
            rows={6}
            name="problemStatement"
            value={formData.problemStatement}
            onChange={handleChange}
          />

          <textarea
            className="border p-3 w-full rounded mb-4"
            rows={4}
            name="goals"
            value={formData.goals}
            onChange={handleChange}
          />

          <textarea
            className="border p-3 w-full rounded mb-4"
            rows={4}
            name="constraints"
            value={formData.constraints}
            onChange={handleChange}
          />

          <input
            className="border p-3 w-full rounded"
            name="timeline"
            value={formData.timeline}
            onChange={handleChange}
          />

        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-8">

          <div className="flex justify-between items-center mb-5">

            <h2 className="text-2xl font-semibold">
              Team Members
            </h2>

            <button
              onClick={addMember}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Add Member
            </button>

          </div>

          {team.map((member, index) => (
            <div
              key={index}
              className="border rounded-xl p-4 mb-4"
            >
              <input
                className="border p-2 w-full rounded mb-2"
                placeholder="Name"
                value={member.name}
                onChange={(e) =>
                  handleTeamChange(
                    index,
                    "name",
                    e.target.value
                  )
                }
              />

              <input
                className="border p-2 w-full rounded mb-2"
                placeholder="Role"
                value={member.role}
                onChange={(e) =>
                  handleTeamChange(
                    index,
                    "role",
                    e.target.value
                  )
                }
              />

              <input
                className="border p-2 w-full rounded mb-2"
                placeholder="Strengths"
                value={member.strengths}
                onChange={(e) =>
                  handleTeamChange(
                    index,
                    "strengths",
                    e.target.value
                  )
                }
              />

              {team.length > 1 && (
                <button
                  onClick={() =>
                    removeMember(index)
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>
              )}
            </div>
          ))}

        </div>


        <div className="bg-white rounded-2xl shadow p-6 mb-8">

          <h2 className="text-2xl font-semibold mb-2">
            Document Upload
          </h2>

          <p className="text-sm text-gray-500 mb-4">
            Disabled for now to avoid excessive
            token consumption during generation.
          </p>

          <input
            type="file"
            disabled
            className="opacity-50 cursor-not-allowed"
          />

        </div>


        <button
          onClick={generatePlaybook}
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold text-lg"
        >
          {loading
            ? "Generating Playbook..."
            : "Generate Playbook"}
        </button>


        {playbook && (
          <div ref={resultRef}>
            <PlaybookViewer
              playbook={playbook}
            />
          </div>
        )}

      </div>
    </main>
  );
}