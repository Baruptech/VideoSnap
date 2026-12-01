
type NotifyOptions = {
  title: string;
  description?: string;
  color?: number;
  fields?: {
    name: string;
    value: string;
    inline?: boolean;
  }[];
  footer?: string;
};

export async function sendDiscordNotification(
  options: NotifyOptions
): Promise<boolean> {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn("Discord webhook URL is not configured.");
    return false;
  }

  const {
    title,
    description = "",
    color = 0xff6500,
    fields = [],
    footer = "VideoSnap • videosnap-ebon.vercel.app",
  } = options;

  try {
    const response = await fetch(webhookUrl, {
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
            footer: { text: footer },
            timestamp: new Date().toISOString(),
          },
        ],
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.error(
        "Discord webhook failed:",
        response.status,
        await response.text()
      );

      return false;
    }

    return true;

  } catch (error) {
    console.error(
      "Failed to send Discord notification:",
      error
    );

    return false;
  }
}
