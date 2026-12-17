import { NextResponse } from "next/server";

const sampleOrders = [
  {
    id: "os-1042",
    number: 1042,
    plate: "ABC-1D23",
    vehicle: "Honda Civic 2020",
    customer: "Carlos Silva",
    status: "APPROVED",
    location: "REALIZANDO SERVIÇO",
    totalAmount: 1850.0,
  },
  {
    id: "os-1041",
    number: 1041,
    plate: "XYZ-9A87",
    vehicle: "VW Gol 2018",
    customer: "Maria Oliveira",
    status: "WAITING",
    location: "AGUARDANDO PEÇAS",
    totalAmount: 920.0,
  },
];

export async function GET() {
  return NextResponse.json({ data: sampleOrders });
}
