import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const companyName = String(formData.get("companyName") ?? "").trim();
    const contactPerson = String(formData.get("contactPerson") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const rawQuoteItems = String(formData.get("quoteItems") ?? "[]");

    if (!companyName || !contactPerson || !email || !phone) {
      return NextResponse.json(
        { error: "Missing required contact fields." },
        { status: 400 }
      );
    }

    let quoteItemsCount = 0;
    try {
      const parsed = JSON.parse(rawQuoteItems);
      if (Array.isArray(parsed)) {
        quoteItemsCount = parsed.length;
      }
    } catch {
      // Ignore malformed optional JSON
    }

    const referenceId = `RFQ-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    // Email transport (e.g. Resend / SMTP) to be wired when client credentials are ready.
    return NextResponse.json({
      ok: true,
      referenceId,
      quoteItemsCount,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process RFQ submission." },
      { status: 500 }
    );
  }
}
