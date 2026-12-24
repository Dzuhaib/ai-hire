export interface LaunchpadRegistrationResult {
  participantId: string;
  fullName: string;
  email: string;
  status: "Registered";
  registeredAt: string;
  verificationUrl: string;
  shareUrl: string;
  fileNameBase: string;
  cardPngBase64: string;
  cardPdfBase64: string;
  emailStatus: {
    participant: boolean;
    admin: boolean;
  };
}
