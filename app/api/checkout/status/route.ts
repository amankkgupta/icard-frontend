import { paymentBackend } from "../../../checkout/backend";

export async function GET(request: Request) {
  const paymentId = new URL(request.url).searchParams.get("paymentId");
  if (!paymentId) return new Response(null, { status: 400 });

  try {
    const response = await paymentBackend(
      `/api/v1/payments/phonepe/getpayment${encodeURIComponent(paymentId)}`,
    );
    if (!response.ok) return new Response(null, { status: response.status });

    const payment = await response.json();
    return Response.json({ status: payment.status }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
