
type NotifyOptions = {
  title: string;
  description?: string;
  color?: number; // Discord color (decimal)
  fields?: { name: string; value: string; inline?: boolean }[];
  footer?: string;
};

export async function sendDiscordNotification(options: NotifyOptions) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) return;

  const {
    title,
    description = "",
    color = 0xff6500, // VideoSnap orange
    fields = [],
    footer = "VideoSnap • videosnap-ebon.vercel.app",
  } = options;

  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        embeds: [
          {
            title,
            description,
            color,
            fields,
            footer: {
              text: footer,
            },
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });
  } catch (error) {
    console.error("Failed to send Discord notification:", error);
  }
}
