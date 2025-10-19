export interface BlogPost {
  id: string;
  title: string;
  introduction: string;
  content: string; // Markdown content
  tags: string[];
  createdAt: Date;
  imageUrl?: string;
}
