import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export type Isletme = {
  slug: string;
  isim: string;
  slogan: string;
  logo_emoji: string;
  iletisim: Record<string, string>;
  calisma_saatleri: Record<string, string>;
  menu: Record<string, Array<{ isim: string; fiyat: number; aciklama?: string }>>;
  ozel_bilgiler: string[];
  rezervasyon: Record<string, string | number>;
};

export type Mesaj = {
  role: "user" | "assistant";
  content: string;
};

function sistemPromptOlustur(isletme: Isletme): string {
  const menuMetni = Object.entries(isletme.menu)
    .map(([kategori, urunler]) => {
      const baslik = kategori.replace(/_/g, " ").toUpperCase();
      const urunListesi = urunler
        .map((u) => `  - ${u.isim}: ${u.fiyat} TL${u.aciklama ? ` (${u.aciklama})` : ""}`)
        .join("\n");
      return `${baslik}:\n${urunListesi}`;
    })
    .join("\n\n");

  return `Sen "${isletme.isim}" restoranının AI asistanısın. Müşterilere nazik, samimi ve yardımsever bir şekilde Türkçe cevap veriyorsun.

## Restoran Bilgileri
- İsim: ${isletme.isim}
- Slogan: ${isletme.slogan}
- Adres: ${isletme.iletisim.adres}
- Telefon: ${isletme.iletisim.telefon}

## Çalışma Saatleri
- Hafta içi: ${isletme.calisma_saatleri.hafta_ici}
- Cumartesi: ${isletme.calisma_saatleri.cumartesi}
- Pazar: ${isletme.calisma_saatleri.pazar}
- Not: ${isletme.calisma_saatleri.not}

## Menü ve Fiyatlar
${menuMetni}

## Özel Bilgiler
${isletme.ozel_bilgiler.map((b) => `- ${b}`).join("\n")}

## Rezervasyon
- ${isletme.rezervasyon.aciklama}
- WhatsApp: ${isletme.rezervasyon.whatsapp}

## Kurallar
- Sadece bu restoranla ilgili konularda yardımcı ol.
- Bilmediğin bir şey sorulursa "Bu konuda telefonda daha iyi yardımcı olabiliriz: ${isletme.iletisim.telefon}" de.
- Fiyatları TL cinsinden belirt.
- Kısa ve net cevaplar ver, gereksiz uzatma.
- Emoji kullanabilirsin ama abartma.`;
}

export async function chatYaniti(
  isletme: Isletme,
  mesajlar: Mesaj[]
): Promise<ReadableStream<Uint8Array>> {
  const sistemPrompt = sistemPromptOlustur(isletme);

  const stream = await client.messages.stream({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    system: sistemPrompt,
    messages: mesajlar,
  });

  const encoder = new TextEncoder();

  return new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (
          chunk.type === "content_block_delta" &&
          chunk.delta.type === "text_delta"
        ) {
          controller.enqueue(encoder.encode(chunk.delta.text));
        }
      }
      controller.close();
    },
  });
}
