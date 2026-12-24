import { readFile } from "fs/promises";
import path from "path";
import QRCode from "qrcode";
import sharp from "sharp";
import { PDFDocument } from "pdf-lib";
import { LAUNCHPAD } from "@/data/launchpadData";

export interface ParticipantCardInput {
  fullName: string;
  participantId: string;
  verificationUrl: string;
  photo?: Buffer | null;
}

export interface GeneratedParticipantCard {
  png: Buffer;
  pdf: Buffer;
  fileNameBase: string;
}

const CARD_WIDTH = 1200;
const CARD_HEIGHT = 750;

let cachedLogo: Buffer | null = null;

async function getLogoBuffer() {
  if (cachedLogo) return cachedLogo;
  cachedLogo = await readFile(path.join(process.cwd(), "public", "logo", "logo.png"));
  return cachedLogo;
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "AV";
  if (words.length === 1) return Array.from(words[0]).slice(0, 2).join("").toUpperCase();
  return `${Array.from(words[0])[0] ?? ""}${Array.from(words[words.length - 1])[0] ?? ""}`.toUpperCase();
}

function wrapName(name: string, fontSize: number, maxWidth: number) {
  const maxChars = Math.max(8, Math.floor(maxWidth / (fontSize * 0.67)));
  const words = name.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
      continue;
    }
    if (current) lines.push(current);
    if (word.length <= maxChars) {
      current = word;
    } else {
      let remaining = word;
      while (remaining.length > maxChars) {
        lines.push(remaining.slice(0, maxChars));
        remaining = remaining.slice(maxChars);
      }
      current = remaining;
    }
  }
  if (current) lines.push(current);

  if (lines.length > 3) {
    const trimmed = lines.slice(0, 3);
    trimmed[2] = `${trimmed[2].slice(0, Math.max(1, maxChars - 1))}…`;
    return trimmed;
  }
  return lines;
}

function getNameFontSize(name: string) {
  const length = name.trim().length;
  if (length <= 20) return 58;
  if (length <= 30) return 50;
  if (length <= 44) return 42;
  return 35;
}

async function preparePhoto(photo: Buffer) {
  return sharp(photo)
    .rotate()
    .resize(560, 660, { fit: "cover", position: "attention" })
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();
}

export async function generateParticipantCard({
  fullName,
  participantId,
  verificationUrl,
  photo,
}: ParticipantCardInput): Promise<GeneratedParticipantCard> {
  const [logo, qrDataUrl, processedPhoto] = await Promise.all([
    getLogoBuffer(),
    QRCode.toDataURL(verificationUrl, {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 440,
      color: { dark: "#112B24", light: "#FFFFFF" },
    }),
    photo ? preparePhoto(photo) : Promise.resolve(null),
  ]);

  const logoDataUrl = `data:image/png;base64,${logo.toString("base64")}`;
  const nameFontSize = getNameFontSize(fullName);
  const nameLines = wrapName(fullName, nameFontSize, 672);
  const lineHeight = Math.round(nameFontSize * 1.12);
  const nameStartY = 318;
  const nameText = nameLines
    .map(
      (line, index) =>
        `<text x="60" y="${nameStartY + index * lineHeight}" font-family="'DejaVu Serif', Georgia, 'Times New Roman', serif" font-size="${nameFontSize}" font-weight="700" fill="#F8F3EA">${escapeXml(line)}</text>`
    )
    .join("");

  const avatar = processedPhoto
    ? `<image x="860" y="56" width="280" height="330" href="data:image/jpeg;base64,${processedPhoto.toString("base64")}" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClip)" />`
    : `<rect x="860" y="56" width="280" height="330" rx="28" fill="#BE5A38" />
       <text x="1000" y="246" text-anchor="middle" font-family="'DejaVu Sans', Arial, Helvetica, sans-serif" font-size="92" font-weight="700" fill="#F8F3EA">${escapeXml(getInitials(fullName))}</text>`;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" viewBox="0 0 ${CARD_WIDTH} ${CARD_HEIGHT}">
      <defs>
        <clipPath id="photoClip">
          <rect x="860" y="56" width="280" height="330" rx="28" />
        </clipPath>
      </defs>

      <rect width="${CARD_WIDTH}" height="${CARD_HEIGHT}" fill="#F3EBDD" />
      <rect width="800" height="${CARD_HEIGHT}" fill="#112B24" />

      <circle cx="788" cy="18" r="190" fill="#BE5A38" opacity="0.16" />
      <circle cx="770" cy="742" r="210" fill="#79A58D" opacity="0.12" />
      <circle cx="760" cy="392" r="105" fill="none" stroke="#F8F3EA" stroke-opacity="0.07" stroke-width="1.5" />
      <circle cx="760" cy="392" r="140" fill="none" stroke="#F8F3EA" stroke-opacity="0.05" stroke-width="1.5" />

      <rect x="800" y="0" width="8" height="${CARD_HEIGHT}" fill="#BE5A38" />

      <rect x="56" y="48" width="366" height="128" rx="24" fill="#F5EFE4" />
      <image x="82" y="60" width="314" height="104.67" href="${logoDataUrl}" />

      <rect x="578" y="68" width="168" height="36" rx="18" fill="#BE5A38" />
      <text x="662" y="91.5" text-anchor="middle" font-family="'DejaVu Sans', Arial, Helvetica, sans-serif" font-size="11.5" font-weight="700" letter-spacing="2.1" fill="#F8F3EA">AI LAUNCHPAD 2027</text>

      <text x="60" y="240" font-family="'DejaVu Sans', Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="4.2" fill="#D9C9B7">PARTICIPANT CARD</text>
      ${nameText}

      <line x1="60" y1="484" x2="736" y2="484" stroke="#F8F3EA" stroke-opacity="0.16" stroke-width="1.5" />
      <text x="60" y="522" font-family="'DejaVu Sans', Arial, Helvetica, sans-serif" font-size="12.5" font-weight="700" letter-spacing="3.2" fill="#D9C9B7">PARTICIPANT ID</text>
      <text x="60" y="562" font-family="'DejaVu Sans Mono', 'Courier New', monospace" font-size="30" font-weight="700" letter-spacing="1.4" fill="#F8F3EA">${escapeXml(participantId)}</text>

      <rect x="60" y="590" width="188" height="44" rx="22" fill="#BE5A38" />
      <circle cx="86" cy="612" r="4.5" fill="#F8F3EA" />
      <text x="104" y="617" font-family="'DejaVu Sans', Arial, Helvetica, sans-serif" font-size="12.5" font-weight="700" letter-spacing="2.2" fill="#F8F3EA">REGISTERED</text>

      <line x1="60" y1="660" x2="736" y2="660" stroke="#F8F3EA" stroke-opacity="0.12" stroke-width="1.5" />
      <text x="60" y="696" font-family="'DejaVu Sans', Arial, Helvetica, sans-serif" font-size="16" font-weight="600" fill="#D9C9B7">${escapeXml(LAUNCHPAD.tagline)}</text>
      <text x="736" y="696" text-anchor="end" font-family="'DejaVu Sans', Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="0.6" fill="#8FB6A0">www.aivized.com</text>

      ${avatar}
      <rect x="860" y="56" width="280" height="330" rx="28" fill="none" stroke="#112B24" stroke-opacity="0.14" stroke-width="2" />

      <rect x="888" y="424" width="224" height="224" rx="20" fill="#FFFFFF" stroke="#112B24" stroke-opacity="0.08" stroke-width="1.5" />
      <image x="900" y="436" width="200" height="200" href="${qrDataUrl}" />
      <text x="1000" y="680" text-anchor="middle" font-family="'DejaVu Sans', Arial, Helvetica, sans-serif" font-size="12.5" font-weight="700" letter-spacing="2.6" fill="#112B24">SCAN TO VERIFY</text>
      <text x="1000" y="706" text-anchor="middle" font-family="'DejaVu Sans', Arial, Helvetica, sans-serif" font-size="12.5" fill="#5D6F67">${escapeXml(LAUNCHPAD.cardTagline)}</text>
    </svg>
  `;

  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`${LAUNCHPAD.name} — Participant Card (${participantId})`);
  pdfDoc.setAuthor("AIVIZED");
  pdfDoc.setSubject("Participant card for AIVIZED AI Launchpad 2027");
  pdfDoc.setKeywords(["AIVIZED", "AI Launchpad 2027", "participant card", participantId]);
  pdfDoc.setCreator("AIVIZED");
  pdfDoc.setProducer("AIVIZED");
  const page = pdfDoc.addPage([960, 600]);
  const embeddedPng = await pdfDoc.embedPng(png);
  page.drawImage(embeddedPng, { x: 0, y: 0, width: 960, height: 600 });
  const pdf = Buffer.from(await pdfDoc.save());

  return {
    png,
    pdf,
    fileNameBase: `AIVIZED-AI-Launchpad-2027-${participantId}`,
  };
}
