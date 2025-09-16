"use client";
import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";

type Props = {
  title: string;
  text: string;
  img: StaticImageData;
};

const CardInsight = ({ title, img }: Props) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const generateInsight = async () => {
    setLoading(true);
    setInsight(null);

    try {
      const res = await fetch("/api/insights", {
        method: "GET",
      });

      const data = await res.json();
      setInsight(data.reply.content || "No insight available.");
    } catch (error) {
      console.error("Error fetching insight:", error);
      setInsight("Failed to fetch insight.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-medium text-lg md:text-3xl">AI Insight</h2>
        <button
          onClick={generateInsight}
          disabled={loading}
          className="bg-green-300 border-2 rounded-lg border-green-500 py-2 px-4 cursor-pointer hover:bg-green-500  transition-all"
        >
          {loading ? "Generating..." : "Generate Insight"}
        </button>
      </div>

      <div className="bg-white border-2 border-gray-100 rounded-lg p-6">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-1/4 h-full">
            <Image
              src={img}
              alt="insight"
              className=" object-contain rounded-lg mb-4"
            />
          </div>
          <div className="w-3/4 h-full">
            <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-4">
              {title}
            </h3>
            {insight ? (
              <p className=" text-black/70">{insight}</p>
            ) : (
              <p className="text-black/70">
                No insight yet. Click &quot;Generate Insight&quot; to get
                started.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardInsight;
