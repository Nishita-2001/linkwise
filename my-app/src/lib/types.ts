export type Link = {
  id: string;
  shortCode: string;
  originalUrl: string;
  clicks: number;
  lastClicked: Date | null;
  createdAt: Date;
};
