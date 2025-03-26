import cn from "@core/utils/class-names.ts";
import { toCurrency } from "@core/utils/to-currency.ts";
import SimpleBar from "@core/ui/simplebar.tsx";
import MoneyInHand from "@core/components/icons/money-in-hand.tsx";
import InvoiceIcon from "@core/components/icons/invoice.tsx";
import FinancialStatisticsIcon from "@core/components/icons/financial-statistics.tsx";
import ExpenseIcon from "@core/components/icons/expenses.tsx";
import CrmDashTwoIcon from "@core/components/icons/crm-icon-two.tsx";
import InvoicePrint from "@core/components/icons/invoice-print.tsx";
import TransactionIcon from "@core/components/icons/transactions.tsx";
import Link from "next/link";
import { routes } from "@/config/routes.ts";
import { useState } from "react";
import { Input, Select, Textarea } from "rizzui";
import { useFormContext } from "react-hook-form";
import { Box } from "@/types";

type StatType = {
  id: number;
  count: number | string;
  icon: React.ReactNode;
  label: string;
};

interface IndexProps {
  className?: string;
  boxes: Box[]
}

export default function BoxesOperation({ boxes, className }: IndexProps) {
  return (
    <SimpleBar className="w-full -mx-4 px-4">
      <div className="flex gap-4 min-w-full">
        {boxes.map((item) => (
          <ReportStat key={item.id} box={item} />
        ))}
      </div>
    </SimpleBar>
  );
}

export function ReportStat({ box }: { box: Box }) {
  return (
    <div className="flex items-center rounded-lg border border-gray-200 p-6 dark:border-gray-700 w-[300px] h-32 shrink-0">
      <figure className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gray-100 mr-4">
        <TransactionIcon className="h-8 w-8 text-gray-600" />
      </figure>
      <div className="flex-grow">
        <h3 className="text-sm font-medium text-gray-900 mb-1">{box.name}</h3>
        <p className="text-2xl font-bold text-gray-900">
          {toCurrency(box.balance, box.currency.code)}
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span className={cn(
            'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
            box.isActive 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          )}>
            {box.isActive ? 'Active' : 'Inactive'}
          </span>
          <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
            {box.type}
          </span>
        </div>
      </div>
    </div>
  );
}
