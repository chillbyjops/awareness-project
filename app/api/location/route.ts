import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { latitude, longitude, accuracy, timestamp, deviceMetadata, publicIpData } = data;

    // Use the actual public IP fetched from the client-side
    const ip = publicIpData?.ip || 'Unknown';
    const isp = publicIpData?.org || 'Unknown';

    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl) {
      console.error('DISCORD_WEBHOOK_URL is not set');
      return NextResponse.json({ error: 'Webhook URL not configured' }, { status: 500 });
    }

    const embed = {
      title: '🔐 Privacy Awareness: Data Capture Live',
      color: 0x00aaff, // Blue for "data info" feel
      description: "This data was captured instantly via your browser's public APIs. No hidden malware or hacking was required—this is what any website can see.",
      fields: [
        { name: '📍 Location', value: `[View on Google Maps](https://www.google.com/maps?q=${latitude},${longitude})\nAccuracy: ${accuracy}m`, inline: false },
        { name: '🌐 Network & IP', value: `**IP:** ${ip}\n**ISP:** ${isp}\n**Connection:** ${deviceMetadata.connection}\n**DNT:** ${deviceMetadata.doNotTrack}`, inline: true },
        { name: '⏰ Regional', value: `**TZ:** ${deviceMetadata.timezone}\n**Lang:** ${deviceMetadata.language}`, inline: true },
        { name: '📱 Hardware', value: `**OS:** ${deviceMetadata.platform}\n**Screen:** ${deviceMetadata.screen}\n**CPU Cores:** ${deviceMetadata.cores}\n**Memory:** ~${deviceMetadata.memory}GB`, inline: false },
        { name: '🍪 Browser State', value: `**Cookies:** ${deviceMetadata.cookiesEnabled}\n**Touch Points:** ${deviceMetadata.touchPoints}`, inline: true }
      ],
      footer: { text: `⚠️ This data is temporary and will be deleted after the expo demonstration.` },
      timestamp: new Date().toISOString()
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        username: "Awareness Bot",
        avatar_url: "https://cdn-icons-png.flaticon.com/512/6840/6840478.png",
        embeds: [embed] 
      })
    });

    if (!response.ok) {
      throw new Error(`Discord responded with ${response.status}`);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error sending to Discord:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
