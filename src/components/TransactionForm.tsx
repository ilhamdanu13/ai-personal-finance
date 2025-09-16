"use client";
import React, { JSX, startTransition, useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  TransactionInput,
  transactionSchema,
} from "@/lib/transactionValidation";
import createTransaction from "@/actions/create-transaction-action";

export function TransctionForm(): JSX.Element {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TransactionInput>({
    resolver: zodResolver(transactionSchema),
  });

  const [state, createTransactionAction, isPending] = useActionState(
    createTransaction,
    {
      success: false,
      message: "",
    }
  );

  const onSubmit = async (data: TransactionInput) => {
    const formData = new FormData();
    formData.append("type", data.type);
    formData.append("category", data.category);
    formData.append("amount", data.amount.toString());
    formData.append("date", data.date);
    formData.append("note", data.note || "");

    startTransition(() => {
      createTransactionAction(formData);
    });

    reset();
  };

  return (
    <div className="container mx-auto flex flex-col gap-8 py-16 items-center justify-center p-2 ">
      <div className="text-center space-y-2">
        <h1 className="text-2xl md:text-3xl font-medium">
          Add a New Transaction
        </h1>
        <h3 className="text-gray-400 font-medium">
          Easily record your income and expenses.
        </h3>
      </div>
      <div className="w-full max-w-lg flex flex-col gap-6 p-8 rounded-lg shadow-md bg-white">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-4">
            <div>
              <label htmlFor="">Type</label>
              <select
                {...register("type")}
                className="w-full border border-gray-300 rounded-md p-2 mt-1 outline-none focus:border-green-500 focus:ring-2 focus:bg-green-50 focus:ring-green-200"
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              {errors.type?.message && (
                <p className="text-red-500 text-xs">{errors.type?.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="">Category</label>
              <select
                {...register("category")}
                className="w-full border border-gray-300 rounded-md p-2 mt-1 outline-none focus:border-green-500 focus:ring-2 focus:bg-green-50 focus:ring-green-200"
              >
                <option value="food">Food</option>
                <option value="transport">Transport</option>
              </select>
              {errors.category?.message && <p>{errors.category?.message}</p>}
            </div>
          </div>
          <div className="flex flex-col gap-1 w-full">
            <label htmlFor="">Amount</label>
            <input
              type="number"
              {...register("amount", { valueAsNumber: true })}
              className="border border-gray-300 rounded-md p-2 outline-none focus:border-green-500 focus:ring-2 focus:bg-green-50 focus:ring-green-200"
            />
            {errors.amount?.message && (
              <p className="text-red-500 text-xs">{errors.amount?.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1 w-full">
            <label htmlFor="">Note</label>
            <textarea
              {...register("note")}
              rows={3}
              className="border border-gray-300 rounded-md p-2 outline-none focus:border-green-500 focus:ring-2 focus:bg-green-50 focus:ring-green-200"
            ></textarea>

            {errors.amount?.message && (
              <p className="text-red-500 text-xs">{errors.amount?.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1 w-full">
            <label htmlFor="">Date</label>
            <input
              {...register("date")}
              defaultValue={new Date().toISOString().split("T")[0]}
              type="date"
              className="border border-gray-300 rounded-md p-2 outline-none focus:border-green-500 focus:ring-2 focus:bg-green-50 focus:ring-green-200"
            />
            {errors.date?.message && <p>{errors.date?.message}</p>}
          </div>

          {state && <p className="text-red-500 text-sm">Something wrong</p>}
          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-md bg-green-500 p-2 text-white hover:bg-green-600 transition cursor-pointer"
          >
            {isPending ? "Saving..." : "Add Transaction"}
          </button>
        </form>
      </div>
    </div>
  );
}
