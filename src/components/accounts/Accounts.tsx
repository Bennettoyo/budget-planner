import { Button } from "../ui/button";

const fakeData = [
  { labelName: "Cash", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
];

function Accounts() {
  return (
    <div className="p-3">
      <h1 className="font-bold mb-5">List of Accounts</h1>
      <div className="flex flex-row gap-4">
        {fakeData.map((data) => (
          <Account
            key={data.labelName}
            labelName={data.labelName}
            amount={data.Amount}
          />
        ))}
      </div>
      <Button className="mt-3">Add Account +</Button>
    </div>
  );
}

function Account({ labelName, amount }: { labelName: string; amount: number }) {
  return (
    <div className="bg-blue-500 flex flex-col rounded-full p-5 text-white font-bold w-50">
      <span>{labelName}</span>
      <span>{amount}</span>
    </div>
  );
}

export default Accounts;
