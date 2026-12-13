import { ImageResponse } from "next/og";
import { business, charges, services } from "@/data";
import { BrandMark, brandColors as c } from "@/lib/brand";

export const alt = `${business.name}: ${business.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const service = services.find((s) => s.id === "bill-payment") ?? services[0];
  const chargesText = charges.showRate ? charges.rate : "Told upfront";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: c.navy,
          color: "#ffffff",
          padding: 64,
        }}
      >
        {/* blue circle behind the receipt */}
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -120,
            width: 640,
            height: 640,
            borderRadius: 320,
            background: c.brand,
            display: "flex",
          }}
        />

        {/* left column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 640,
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <BrandMark size={72} />
            <div style={{ display: "flex", marginLeft: 20, fontSize: 36, fontWeight: 700 }}>
              {business.name}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 64, fontWeight: 800, lineHeight: 1.08 }}>
              {business.tagline}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 22,
                fontSize: 30,
                color: "rgba(255,255,255,0.8)",
              }}
            >
              {business.area}
            </div>
          </div>

          <div style={{ display: "flex" }}>
            {charges.acceptedCards.map((card) => (
              <div
                key={card}
                style={{
                  display: "flex",
                  marginRight: 12,
                  padding: "8px 18px",
                  fontSize: 22,
                  borderRadius: 999,
                  border: "2px solid rgba(255,255,255,0.4)",
                }}
              >
                {card}
              </div>
            ))}
          </div>
        </div>

        {/* receipt */}
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "flex-end", zIndex: 1 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 380,
              padding: 32,
              borderRadius: 32,
              background: c.accent,
              color: c.navy,
              transform: "rotate(-3deg)",
            }}
          >
            <div style={{ display: "flex", fontSize: 22, opacity: 0.7 }}>Sample receipt</div>
            <div style={{ display: "flex", marginTop: 6, fontSize: 34, fontWeight: 800, lineHeight: 1.15 }}>
              {service.title}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 22,
                paddingTop: 22,
                borderTop: "3px dashed rgba(13,27,53,0.3)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24 }}>
                <div style={{ display: "flex", opacity: 0.7 }}>Amount</div>
                <div style={{ display: "flex", fontSize: 34, fontWeight: 800 }}>Rs. 45,000</div>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 14,
                  fontSize: 24,
                }}
              >
                <div style={{ display: "flex", opacity: 0.7 }}>Charges</div>
                <div style={{ display: "flex", fontWeight: 700 }}>{chargesText}</div>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 18,
                  fontSize: 24,
                }}
              >
                <div style={{ display: "flex", opacity: 0.7 }}>Status</div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "6px 16px",
                    borderRadius: 12,
                    border: `3px solid ${c.success}`,
                    background: "#ffffff",
                    color: c.success,
                    fontSize: 30,
                    fontWeight: 800,
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" style={{ marginRight: 8 }}>
                    <path d="M5 12 l5 5 l9 -10" stroke={c.success} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div style={{ display: "flex" }}>Paid</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}