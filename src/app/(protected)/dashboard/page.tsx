import Card from "@/components/Card";
import CardInsight from "@/components/CardInsight";
import DashboardHeader from "@/components/DashboardHeader";
import ChartPage from "@/components/LineChart";
import React from "react";
import SpendImg from "@/assets/spend.jpg";

export default async function Dashboard() {
  return (
    <div className="p-4 md:p-8 w-full bg-gray-50 min-h-screen space-y-8">
      <DashboardHeader />

      <div className="flex gap-10">
        <div className="w-3/4 h-[500px]">
          <ChartPage />
        </div>

        <div className="w-1/4 flex flex-col gap-8">
          <Card title="Total Balance" color="text-black" amount={100000} />
          <Card
            title="Income This Month"
            color="text-green-500"
            amount={100000}
          />
          <Card
            title="Expense This Month"
            color="text-red-500"
            amount={100000}
          />
        </div>
      </div>

      <CardInsight img={SpendImg} title="Spending Trends" text={""} />
    </div>
  );
}
