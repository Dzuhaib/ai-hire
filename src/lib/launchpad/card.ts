import { readFile } from "fs/promises";
import path from "path";
import QRCode from "qrcode";
import sharp from "sharp";
import { PDFDocument } from "pdf-lib";
import { LAUNCHPAD } from "@/data/launchpadData";
import { fitText, getCardFonts, measureText, textToPath, truncateText, wrapText } from "@/lib/launchpad/cardText";

export interface ParticipantCardInput {
  fullName: string;
  participantId: string;
  verificationUrl: string;
  photo?: Buffer | null;
  registrationType?: "solo" | "team";
  teamName?: string;
  teamMembers?: string[];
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

function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "AV";
  if (words.length === 1) return Array.from(words[0]).slice(0, 2).join("").toUpperCase();
  return `${Array.from(words[0])[0] ?? ""}${Array.from(words[words.length - 1])[0] ?? ""}`.toUpperCase();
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
  registrationType = "solo",
  teamName = "",
  teamMembers = [],
}: ParticipantCardInput): Promise<GeneratedParticipantCard> {
  const isTeam = registrationType === "team" && Boolean(teamName.trim());
  const memberNames = teamMembers.map((name) => name.trim()).filter(Boolean);
  const teamSize = memberNames.length + 1;

  const [logo, qrDataUrl, processedPhoto, fonts] = await Promise.all([
    getLogoBuffer(),
    QRCode.toDataURL(verificationUrl, {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 440,
      color: { dark: "#112B24", light: "#FFFFFF" },
    }),
    photo ? preparePhoto(photo) : Promise.resolve(null),
    getCardFonts(),
  ]);

  const logoDataUrl = `data:image/png;base64,${logo.toString("base64")}`;
  const nameFontSize = getNameFontSize(fullName);
  const nameLines = wrapText(fonts.display, fullName, nameFontSize, 672, 3);
  const lineHeight = Math.round(nameFontSize * 1.12);
  const nameStartY = 310;
  const nameText = nameLines
    .map((line, index) =>
      textToPath(fonts.display, line, {
        x: 60,
        y: nameStartY + index * lineHeight,
        fontSize: nameFontSize,
        fill: "#F8F3EA",
      }),
    )
    .join("");

  const cardLabel = isTeam ? "TEAM OWNER · PARTICIPANT CARD" : "PARTICIPANT CARD";
  const roleLabel = isTeam ? "TEAM OWNER" : "SOLO PARTICIPANT";
  const rolePillWidth = Math.ceil(measureText(fonts.bold, roleLabel, 12.5, 2.2)) + 38;
  const topPillText = "AI LAUNCHPAD 2027";
  const topPillFontSize = 11.5;
  const topPillTracking = 2.1;
  const topPillWidth = Math.ceil(measureText(fonts.bold, topPillText, topPillFontSize, topPillTracking) + 36);
  const topPillX = 746 - topPillWidth;

  let teamText = "";
  if (isTeam) {
    const lastBaseline = nameStartY + Math.max(0, nameLines.length - 1) * lineHeight;
    const teamBaseline = Math.min(lastBaseline + 56, 446);
    const summary = truncateText(fonts.semibold, `Team: ${teamName} · ${teamSize} members`, 21, 664);
    teamText += textToPath(fonts.semibold, summary, {
      x: 60,
      y: teamBaseline,
      fontSize: 21,
      fill: "#F0B59C",
    });
    if (memberNames.length > 0) {
      const membersLine = truncateText(fonts.regular, `Members: ${memberNames.join(", ")}`, 13, 664);
      teamText += textToPath(fonts.regular, membersLine, {
        x: 60,
        y: teamBaseline + 26,
        fontSize: 13,
        fill: "#C8B8A7",
      });
    }
  }

  const avatar = processedPhoto
    ? `<image x="860" y="56" width="280" height="330" href="data:image/jpeg;base64,${processedPhoto.toString("base64")}" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClip)" />`
    : `<rect x="860" y="56" width="280" height="330" rx="28" fill="#BE5A38" />
       ${textToPath(fonts.bold, getInitials(fullName), {
         x: 1000,
         y: 252,
         fontSize: 92,
         fill: "#F8F3EA",
         anchor: "middle",
       })}`;

  const footerTagline = fitText(fonts.semibold, LAUNCHPAD.tagline, 16, 520);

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

      <rect x="${topPillX}" y="68" width="${topPillWidth}" height="36" rx="18" fill="#BE5A38" />
      ${textToPath(fonts.bold, topPillText, {
        x: topPillX + topPillWidth / 2,
        y: 91.5,
        fontSize: topPillFontSize,
        fill: "#F8F3EA",
        anchor: "middle",
        letterSpacing: topPillTracking,
      })}

      ${textToPath(fonts.bold, cardLabel, {
        x: 60,
        y: 236,
        fontSize: 13,
        fill: "#D9C9B7",
        letterSpacing: 3.6,
      })}
      ${nameText}
      ${teamText}

      <line x1="60" y1="484" x2="736" y2="484" stroke="#F8F3EA" stroke-opacity="0.16" stroke-width="1.5" />
      ${textToPath(fonts.bold, "PARTICIPANT ID", {
        x: 60,
        y: 522,
        fontSize: 12.5,
        fill: "#D9C9B7",
        letterSpacing: 3.2,
      })}
      ${textToPath(fonts.mono, participantId, {
        x: 60,
        y: 562,
        fontSize: 30,
        fill: "#F8F3EA",
        letterSpacing: 1.4,
      })}

      <rect x="60" y="590" width="188" height="44" rx="22" fill="#BE5A38" />
      <circle cx="86" cy="612" r="4.5" fill="#F8F3EA" />
      ${textToPath(fonts.bold, "REGISTERED", {
        x: 104,
        y: 617,
        fontSize: 12.5,
        fill: "#F8F3EA",
        letterSpacing: 2.2,
      })}

      <rect x="260" y="590" width="${rolePillWidth}" height="44" rx="22" fill="#F8F3EA" fill-opacity="0.08" stroke="#F8F3EA" stroke-opacity="0.24" stroke-width="1.3" />
      ${textToPath(fonts.bold, roleLabel, {
        x: 260 + rolePillWidth / 2,
        y: 617,
        fontSize: 12.5,
        fill: "#F8F3EA",
        anchor: "middle",
        letterSpacing: 2.2,
      })}

      <line x1="60" y1="660" x2="736" y2="660" stroke="#F8F3EA" stroke-opacity="0.12" stroke-width="1.5" />
      ${textToPath(fonts.semibold, footerTagline.text, {
        x: 60,
        y: 696,
        fontSize: footerTagline.fontSize,
        fill: "#D9C9B7",
      })}
      ${textToPath(fonts.bold, "www.aivized.com", {
        x: 736,
        y: 696,
        fontSize: 14,
        fill: "#8FB6A0",
        anchor: "end",
        letterSpacing: 0.6,
      })}

      ${avatar}
      <rect x="860" y="56" width="280" height="330" rx="28" fill="none" stroke="#112B24" stroke-opacity="0.14" stroke-width="2" />

      <rect x="888" y="424" width="224" height="224" rx="20" fill="#FFFFFF" stroke="#112B24" stroke-opacity="0.08" stroke-width="1.5" />
      <image x="900" y="436" width="200" height="200" href="${qrDataUrl}" />
      ${textToPath(fonts.bold, "SCAN TO VERIFY", {
        x: 1000,
        y: 680,
        fontSize: 12.5,
        fill: "#112B24",
        anchor: "middle",
        letterSpacing: 2.6,
      })}
      ${textToPath(fonts.regular, LAUNCHPAD.cardTagline, {
        x: 1000,
        y: 706,
        fontSize: 12.5,
        fill: "#5D6F67",
        anchor: "middle",
      })}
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
