import type { SharePayload } from '../types';

export const SUPPORT_WHATSAPP_NUMBER = '+2348146292289';
export const SUPPORT_WHATSAPP_DIGITS = '2348146292289';

export function getAppShareUrl(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'https://studentcompanion.ng';
}

export function buildSupportWhatsAppUrl(prefillMessage?: string): string {
  const defaultMsg =
    'Hello Student Companion Support, I would like to share feedback or ask about the Foundation Reset programme.';
  const text = encodeURIComponent(prefillMessage?.trim() || defaultMsg);
  return `https://wa.me/${SUPPORT_WHATSAPP_DIGITS}?text=${text}`;
}

export function buildAppInviteShareText(appUrl: string = getAppShareUrl()): string {
  return [
    'Have you tried Student Companion? It helps Primary, JSS1-SS3, and WAEC/JAMB learners study smarter!',
    '',
    '- New Foundation Reset (Catch-Up) in Reading & Basic Maths with clear weekly milestones',
    '- Free 7-day starter preview with NERDC lesson notes & quizzes',
    '- Vetted Catch-Up Coaches & local tutors online or nearby',
    '',
    `Tap here to join Student Companion: ${appUrl}`
  ].join('\n');
}

export function buildShareMessageText(payload: SharePayload, appUrl: string = getAppShareUrl()): string {
  if (payload.mode === 'app') {
    return payload.customMessage?.trim()
      ? `${payload.customMessage.trim()}\n\nJoin Student Companion here: ${appUrl}`
      : buildAppInviteShareText(appUrl);
  }

  const parts = [
    payload.headline,
    payload.subtitle ? payload.subtitle : '',
    payload.highlightStat ? `Milestone Win: ${payload.highlightStat}` : '',
    '',
    `Helping learners catch up and grow step by step on Student Companion. Join here: ${appUrl}`
  ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

  return parts.join('\n');
}

export function buildWhatsAppShareUrl(payload: SharePayload): string {
  const text = encodeURIComponent(buildShareMessageText(payload));
  return `https://wa.me/?text=${text}`;
}

export function buildXShareUrl(payload: SharePayload): string {
  const appUrl = getAppShareUrl();
  const shortLine =
    payload.mode === 'app'
      ? 'Join Student Companion for Foundation Reset catch-up milestones, NERDC notes, CBT practice & local tutors!'
      : `${payload.headline}${payload.highlightStat ? ` — ${payload.highlightStat}` : ''} on Student Companion!`;
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(shortLine)}&url=${encodeURIComponent(appUrl)}`;
}

export function buildFacebookShareUrl(payload: SharePayload): string {
  const appUrl = getAppShareUrl();
  const quote = buildShareMessageText(payload, appUrl);
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(appUrl)}&quote=${encodeURIComponent(quote)}`;
}

/**
 * Generates a bright, high-contrast 1080x1080 share card image (PNG data URL)
 * ready for TikTok, Instagram Stories/Posts, or WhatsApp Status.
 */
export function generateVibrantShareCardDataUrl(payload: SharePayload): string | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Deep Navy gradient background
  const bg = ctx.createLinearGradient(0, 0, 1080, 1080);
  bg.addColorStop(0, '#081020');
  bg.addColorStop(0.55, '#0E1A33');
  bg.addColorStop(1, '#081020');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1080);

  // Ambient orange & lime corner glows
  const glowOrange = ctx.createRadialGradient(140, 140, 20, 140, 140, 420);
  glowOrange.addColorStop(0, 'rgba(255, 91, 0, 0.42)');
  glowOrange.addColorStop(1, 'rgba(255, 91, 0, 0)');
  ctx.fillStyle = glowOrange;
  ctx.fillRect(0, 0, 1080, 1080);

  const glowLime = ctx.createRadialGradient(940, 920, 20, 940, 920, 460);
  glowLime.addColorStop(0, 'rgba(132, 224, 0, 0.34)');
  glowLime.addColorStop(1, 'rgba(132, 224, 0, 0)');
  ctx.fillStyle = glowLime;
  ctx.fillRect(0, 0, 1080, 1080);

  // Outer glowing border card
  ctx.strokeStyle = '#84E000';
  ctx.lineWidth = 6;
  roundRectPath(ctx, 56, 56, 968, 968, 48);
  ctx.stroke();

  // Brand top label
  ctx.fillStyle = '#84E000';
  ctx.font = 'bold 34px system-ui, -apple-system, sans-serif';
  ctx.fillText('STUDENT COMPANION', 110, 148);

  ctx.fillStyle = '#FF5B00';
  ctx.font = 'bold 28px system-ui, -apple-system, sans-serif';
  ctx.fillText(
    payload.mode === 'app' ? 'LEARN · CATCH UP · GROW' : 'FOUNDATION & LEARNING WIN',
    110,
    194
  );

  // Highlight stat banner
  if (payload.highlightStat) {
    ctx.fillStyle = '#FF5B00';
    roundRectPath(ctx, 110, 250, 860, 118, 28);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 44px system-ui, -apple-system, sans-serif';
    ctx.fillText(payload.highlightStat.slice(0, 34), 148, 324);
  }

  // Main headline
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 56px system-ui, -apple-system, sans-serif';
  const startY = payload.highlightStat ? 445 : 320;
  const endY = drawWrappedText(ctx, payload.headline, 110, startY, 860, 72, 4);

  // Subtitle
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 34px system-ui, -apple-system, sans-serif';
  drawWrappedText(ctx, payload.subtitle, 110, endY + 46, 860, 48, 4);

  // Bottom invite bar
  ctx.fillStyle = '#84E000';
  roundRectPath(ctx, 110, 845, 860, 112, 26);
  ctx.fill();
  ctx.fillStyle = '#081020';
  ctx.font = '900 30px system-ui, -apple-system, sans-serif';
  ctx.fillText('Join on Student Companion — Free 7-Day Preview', 148, 895);
  ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
  ctx.fillText(getAppShareUrl().replace(/^https?:\/\//, '').slice(0, 56), 148, 934);

  return canvas.toDataURL('image/png');
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
): number {
  const words = String(text || '').split(/\s+/);
  let line = '';
  let currY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currY);
      lineCount += 1;
      if (lineCount >= maxLines) return currY;
      line = words[i];
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line && lineCount < maxLines) {
    ctx.fillText(line, x, currY);
  }
  return currY;
}
