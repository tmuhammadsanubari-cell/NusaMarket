import { Badge } from "@/components/ui/badge";
import { ORDER_STATUS_MAP } from "@/lib/utils";
import type { OrderStatus } from "@/types";

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const statusInfo = ORDER_STATUS_MAP[status];

  return (
    <Badge
      variant="secondary"
      className={`${statusInfo.bgColor} ${statusInfo.color} border-0 font-medium text-xs px-2.5 py-1 rounded-lg`}
    >
      {statusInfo.label}
    </Badge>
  );
}
