export interface Note {
  id: number;
  title: string;
  description: string;
  archived: boolean;
  color: string;
  reminder: string | null;
  trashed: boolean;
}