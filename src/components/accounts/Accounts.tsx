import { AccountDialog } from "./AccountDialog"

const fakeData = [
  { labelName: "Cash", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
  { labelName: "Credit", Amount: 398.24 },
]

function Accounts() {
  return (
    <div className="p-3">
      <h1 className="mb-5 font-bold">List of Accounts</h1>
      <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
        {fakeData.map((data) => (
          <Account
            key={data.labelName}
            labelName={data.labelName}
            amount={data.Amount}
          />
        ))}
      </div>
      <AccountDialog />
    </div>
  )
}

function Account({ labelName, amount }: { labelName: string; amount: number }) {
  return (
    <div className="flex flex-col rounded-full bg-blue-500 p-5 font-bold text-white">
      <span>{labelName}</span>
      <span>{amount}</span>
    </div>
  )
}

export default Accounts
