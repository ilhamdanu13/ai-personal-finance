const FilterTable = () => {
  return (
    <div className="w-full flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
      <input
        type="text"
        placeholder="Search transactions by note or category..."
        className="border-2 border-gray-200 p-4 outline-none rounded-lg w-3/4"
      />

      <div className="flex gap-8 w-1/4 justify-center">
        <button className="cursor-pointer font-medium md:text-lg">All</button>
        <button className="cursor-pointer font-medium md:text-lg">
          Income
        </button>
        <button className="cursor-pointer font-medium md:text-lg">
          Expense
        </button>
      </div>
    </div>
  );
};

export default FilterTable;
