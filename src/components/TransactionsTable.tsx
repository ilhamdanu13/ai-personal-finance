const TransactionsTable = () => {
  return (
    <table className="w-full table-auto mt-8 border-collapse">
      <thead className="">
        <tr>
          <th className="text-left p-4 border-b border-gray-300">Date</th>
          <th className="text-left p-4 border-b border-gray-300">Type</th>
          <th className="text-left p-4 border-b border-gray-300">Category</th>
          <th className="text-left p-4 border-b border-gray-300">Amount</th>
          <th className="text-left p-4 border-b border-gray-300">Note</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="p-4 border-b border-gray-300">2023-10-01</td>
          <td className="p-4 border-b border-gray-300">Income</td>
          <td className="p-4 border-b border-gray-300">Salary</td>
          <td className="p-4 border-b border-gray-300 text-green-500">
            + $5000
          </td>
          <td className="p-4 border-b border-gray-300">October Salary</td>
        </tr>
      </tbody>
    </table>
  );
};

export default TransactionsTable;
