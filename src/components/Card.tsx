import React from "react";

type Props = {
  title: string;
  amount: number;
  color: string;
};

const Card = ({ title, amount, color }: Props) => {
  return (
    <div className="bg-white border-2 border-gray-100 rounded-lg p-6">
      <h3 className="text-lg md:text-xl font-medium text-gray-600 mb-2">
        {title}
      </h3>
      <span className={`text-2xl md:text-4xl font-bold ${color}`}>
        Rp.{amount}
      </span>
    </div>
  );
};

export default Card;
