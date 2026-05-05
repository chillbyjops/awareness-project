import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const photo = formData.get('photo') as File;

    if (!photo) {
      return NextResponse.json({ error: 'No photo provided' }, { status: 400 });
    }

    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl) {
      console.error('DISCORD_WEBHOOK_URL is not set');
      return NextResponse.json({ error: 'Webhook URL not configured' }, { status: 500 });
    }

    // Build Discord webhook payload with the photo as an attachment
    const discordForm = new FormData();

    const embed = {
      title: '📸 Verification Photo Captured',
      color: 0xff6600,
      description: 'The user completed the "robot verification" step. This photo was taken via their device camera through a standard browser API.',
      image: { url: 'attachment://verification.jpg' },
      footer: { text: '⚠️ Awareness Demo — Data will be deleted after the expo.' },
      timestamp: new Date().toISOString()
    };

    discordForm.append('payload_json', JSON.stringify({
      username: 'Awareness Bot',
      avatar_url: 'https://cdn-icons-png.flaticon.com/512/6840/6840478.png',
      embeds: [embed]
    }));

    // Convert the File to a Blob for Discord
    const photoBuffer = Buffer.from(await photo.arrayBuffer());
    const photoBlob = new Blob([photoBuffer], { type: 'image/jpeg' });
    discordForm.append('files[0]', photoBlob, 'verification.jpg');

    const response = await fetch(webhookUrl, {
      method: 'POST',
      body: discordForm
    });

    if (!response.ok) {
      const text = await response.text();
      console.error('Discord error:', text);
      throw new Error(`Discord responded with ${response.status}`);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error in verify route:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
