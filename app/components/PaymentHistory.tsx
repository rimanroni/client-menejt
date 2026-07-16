import Link from "next/link";

export default function PaymentHistory({
  payments,
}: {
  payments: any[];
}) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-2xl font-bold text-white">
        Payment History
      </h2>

      <div className="mt-6 space-y-4">
        {payments.length === 0 ? (
          <p className="text-slate-400">
            No payments found.
          </p>
        ) : (
          payments.map((payment) => (
            <div
              key={payment.id}
              className="rounded-xl border border-slate-800 p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">
                    ৳{payment.amount}
                  </p>

                  <p className="text-sm text-slate-400">
                    {payment.payment_method}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-slate-300">
                    {new Date(
                      payment.created_at
                    ).toLocaleDateString()}
                  </p>

                  <p className="text-xs text-slate-500">
                    {payment.note || "-"}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}