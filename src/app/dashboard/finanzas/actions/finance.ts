"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getFinanceCategories(businessId: string) {
  return prisma.financeCategory.findMany({
    where: { businessId },
    orderBy: { name: "asc" },
  });
}

export async function getFinanceRecords(
  businessId: string,
  options?: {
    type?: "INCOME" | "EXPENSE";
    startDate?: Date;
    endDate?: Date;
  }
) {
  const where: any = { businessId };
  
  if (options?.type) {
    where.type = options.type;
  }
  
  if (options?.startDate || options?.endDate) {
    where.date = {};
    if (options.startDate) where.date.gte = options.startDate;
    if (options.endDate) where.date.lte = options.endDate;
  }

  return prisma.financeRecord.findMany({
    where,
    include: { category: true },
    orderBy: { date: "desc" },
  });
}

export async function createFinanceRecord(
  businessId: string,
  data: {
    type: "INCOME" | "EXPENSE";
    concept: string;
    categoryId?: string;
    amount: number;
    status: "PENDING" | "COMPLETED" | "CANCELLED";
    date: Date;
    notes?: string;
    isRecurring?: boolean;
    recurrenceRule?: string;
  }
) {
  const record = await prisma.financeRecord.create({
    data: {
      businessId,
      type: data.type,
      concept: data.concept,
      categoryId: data.categoryId || null,
      amount: data.amount,
      status: data.status,
      date: data.date,
      notes: data.notes || null,
      isRecurring: data.isRecurring || false,
      recurrenceRule: data.recurrenceRule || null,
    },
  });
  
  revalidatePath("/dashboard/finanzas");
  return record;
}

export async function getFinanceSummary(
  businessId: string,
  startDate: Date,
  endDate: Date
) {
  const records = await prisma.financeRecord.findMany({
    where: {
      businessId,
      date: { gte: startDate, lte: endDate },
      status: "COMPLETED",
    },
    include: { category: true },
  });

  const incomes = records.filter((r) => r.type === "INCOME");
  const expenses = records.filter((r) => r.type === "EXPENSE");

  const totalIncome = incomes.reduce((sum, r) => sum + Number(r.amount), 0);
  const totalExpense = expenses.reduce((sum, r) => sum + Number(r.amount), 0);
  const netProfit = totalIncome - totalExpense;
  const margin = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;

  return {
    totalIncome,
    totalExpense,
    netProfit,
    margin: margin.toFixed(1),
    incomeCount: incomes.length,
    expenseCount: expenses.length,
  };
}

export async function getPLByPeriod(
  businessId: string,
  startDate: Date,
  endDate: Date,
  groupBy: "day" | "week" | "month" = "month"
) {
  const records = await prisma.financeRecord.findMany({
    where: {
      businessId,
      date: { gte: startDate, lte: endDate },
      status: "COMPLETED",
    },
    orderBy: { date: "asc" },
  });

  const periodMap = new Map<string, { income: number; expense: number }>();

  for (const record of records) {
    let key: string;
    const date = new Date(record.date);
    
    switch (groupBy) {
      case "day":
        key = date.toISOString().split("T")[0];
        break;
      case "week":
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - date.getDay());
        key = weekStart.toISOString().split("T")[0];
        break;
      case "month":
      default:
        key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        break;
    }

    const current = periodMap.get(key) || { income: 0, expense: 0 };
    if (record.type === "INCOME") {
      current.income += Number(record.amount);
    } else {
      current.expense += Number(record.amount);
    }
    periodMap.set(key, current);
  }

  return Array.from(periodMap.entries()).map(([period, data]) => ({
    period,
    income: data.income,
    expense: data.expense,
    profit: data.income - data.expense,
  }));
}

export async function getExpensesByCategory(
  businessId: string,
  startDate: Date,
  endDate: Date
) {
  const records = await prisma.financeRecord.findMany({
    where: {
      businessId,
      type: "EXPENSE",
      date: { gte: startDate, lte: endDate },
      status: "COMPLETED",
    },
    include: { category: true },
  });

  const categoryMap = new Map<string, number>();

  for (const record of records) {
    const categoryName = record.category?.name || "Sin categoría";
    const current = categoryMap.get(categoryName) || 0;
    categoryMap.set(categoryName, current + Number(record.amount));
  }

  const total = Array.from(categoryMap.values()).reduce((sum, v) => sum + v, 0);

  return Array.from(categoryMap.entries()).map(([name, amount]) => ({
    name,
    amount,
    percentage: total > 0 ? ((amount / total) * 100).toFixed(1) : "0",
  })).sort((a, b) => b.amount - a.amount);
}

export async function getIncomeByService(
  businessId: string,
  startDate: Date,
  endDate: Date
) {
  const bookings = await prisma.booking.findMany({
    where: {
      businessId,
      status: "COMPLETED",
      startTime: { gte: startDate, lte: endDate },
    },
    include: {
      bookingServices: {
        include: { service: true },
      },
      payments: {
        where: { status: "COMPLETED" },
      },
    },
  });

  const serviceMap = new Map<string, { revenue: number; count: number }>();

  for (const booking of bookings) {
    for (const bs of booking.bookingServices) {
      const serviceName = bs.service.name;
      const current = serviceMap.get(serviceName) || { revenue: 0, count: 0 };
      current.revenue += Number(bs.price);
      current.count += 1;
      serviceMap.set(serviceName, current);
    }
  }

  return Array.from(serviceMap.entries())
    .map(([name, data]) => ({
      name,
      revenue: data.revenue,
      count: data.count,
    }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);
}