export interface Container{
    id: number;
    containerNo: string;
    company: string;
    origin: string;
    destination: string;
    status: "Delivered" | "In Transit" | "Delayed" | "Pending";
    eta: string;
    amount: number;
}