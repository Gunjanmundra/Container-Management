import Table from "@/components/ui/common/table";
import Badge from "@/components/ui/common/badge";
import { Container } from "@/types/container";

const containers: Container[] = [
  {
    id: 1,
    containerNo: "MSCU1234567",
    company: "ABC Logistics",
    origin: "Mumbai",
    destination: "Dubai",
    status: "In Transit",
    eta: "20 Jul 2026",
    amount: 120000,
  },
  {
    id: 2,
    containerNo: "TGHU7654321",
    company: "XYZ Exports",
    origin: "Chennai",
    destination: "Singapore",
    status: "Delivered",
    eta: "12 Jul 2026",
    amount: 98000,
  },
  {
    id: 3,
    containerNo: "HLBU4567890",
    company: "Global Shipping",
    origin: "Delhi",
    destination: "Rotterdam",
    status: "Delayed",
    eta: "25 Jul 2026",
    amount: 150000,
  },
  {
    id: 4,
    containerNo: "CAIU9988776",
    company: "Ocean Cargo",
    origin: "Kolkata",
    destination: "Hamburg",
    status: "Pending",
    eta: "30 Jul 2026",
    amount: 175000,
  },
  {
    id: 5,
    containerNo: "OOLU3344556",
    company: "Ocean Freight Ltd",
    origin: "Mumbai",
    destination: "London",
    status: "In Transit",
    eta: "05 Aug 2026",
    amount: 210000,
  },
];

export default function ContainerTable() {
  return (
    <Table>
      <>
        <thead className="bg-slate-50">
          <tr className="text-sm uppercase tracking-wide text-gray-500">
            <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-gray-500 text-left">Container</th>
            <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-gray-500 text-left">Company</th>
            <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-gray-500 text-left">Origin</th>
            <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-gray-500 text-left">Destination</th>
            <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-gray-500 text-left">Status</th>
            <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-gray-500 text-left">ETA</th>
            <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-gray-500 text-right">Amount</th>
          </tr>
        </thead>

        <tbody>
          {containers.map((container) => (
            <tr
              key={container.id}
              className="border-t border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <td className="px-6 py-4 font-semibold text-gray-900">
                {container.containerNo}
              </td>

              <td className="px-6 py-4 text-gray-500">{container.company}</td>

              <td className="px-6 py-4 text-gray-500">{container.origin}</td>

              <td className="px-6 py-4 text-gray-500">{container.destination}</td>

              <td className="px-6 py-4 text-gray-500">
                <Badge status={container.status} />
              </td>

              <td className="px-6 py-4 text-gray-500">{container.eta}</td>

              <td className="px-6 py-4 text-right font-semibold text-gray-500">
                ₹{container.amount.toLocaleString("en-IN")}
              </td>
            </tr>
          ))}
        </tbody>
      </>
    </Table>
  );
}