import { CalendarDays, CircleCheck, ClipboardCheck, Clock, UserRound } from "lucide-react";

export type ActivityCardProps = {
  type: "received" | "completed";
  userName?: string | null;
  dateTime?: string | Date | null;
};

export function TroubleshooterActivityCard({
  type,
  userName,
  dateTime,
}: ActivityCardProps) {
  const isReceived = type === "received";
  const hasActivity = Boolean(dateTime);

  const Icon = isReceived
    ? ClipboardCheck
    : CircleCheck;

  const formattedDate = dateTime
    ? new Date(dateTime).toLocaleDateString("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Manila",
      })
    : "—";

  const formattedTime = dateTime
    ? new Date(dateTime).toLocaleTimeString("en-PH", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Manila",
      })
    : "—";

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
      {/* CARD HEADER */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
              !hasActivity
                ? "bg-slate-200 text-slate-500"
                : isReceived
                  ? "bg-indigo-100 text-indigo-600"
                  : "bg-emerald-100 text-emerald-600"
            }`}
          >
            <Icon size={21} strokeWidth={1.8} />
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-800">
              {isReceived
                ? "Permit Received"
                : "Permit Completed"}
            </h3>

            <p className="mt-0.5 text-xs text-slate-500">
              {isReceived
                ? "Work acknowledgment"
                : "Work accomplishment"}
            </p>
          </div>
        </div>

        {/* STATUS BADGE */}
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
            !hasActivity
              ? "border-slate-200 bg-slate-100 text-slate-500"
              : isReceived
                ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />

          {hasActivity
            ? isReceived
              ? "Received"
              : "Completed"
            : "Pending"}
        </span>
      </div>

      {/* DIVIDER */}
      <div className="my-4 border-t border-slate-200" />

      {/* ACTIVITY DETAILS */}
      <div className="space-y-4">
        {/* USER */}
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {isReceived ? "Received By" : "Completed By"}
          </p>

          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500">
              <UserRound size={15} />
            </div>

            <p className="wrap-break text-sm font-semibold text-slate-700">
              {userName ||
                (hasActivity
                  ? "Unknown user"
                  : isReceived
                    ? "Not yet received"
                    : "Not yet completed")}
            </p>
          </div>
        </div>

        {/* DATE AND TIME */}
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Date & Time
          </p>

          <div className="space-y-2 rounded-lg border border-slate-200 bg-white px-3 py-3">
            <div className="flex items-center gap-2">
              <CalendarDays
                size={15}
                className="shrink-0 text-slate-400"
              />

              <span className="text-sm font-medium text-slate-700">
                {formattedDate}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Clock
                size={15}
                className="shrink-0 text-slate-400"
              />

              <span className="text-xs font-medium text-slate-500">
                {formattedTime}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}







export function getProcessingDuration(
  receivedAt?: string | Date | null,
  completedAt?: string | Date | null
): string {
  if (!receivedAt || !completedAt) {
    return "—";
  }

  const start = new Date(receivedAt).getTime();
  const end = new Date(completedAt).getTime();

  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    end < start
  ) {
    return "—";
  }

  const totalMinutes = Math.floor((end - start) / 60_000);

  const weeks = Math.floor(totalMinutes / 10080);
  const days = Math.floor((totalMinutes % 10080) / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  const parts: string[] = [];

  if (weeks > 0) parts.push(`${weeks}w`);
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);

  return parts.length > 0
    ? parts.join(" ")
    : "<1m";
}