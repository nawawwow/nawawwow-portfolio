import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  subject: z.string().trim().min(5),
  message: z.string().trim().min(10),
});

export type ContactMessage = z.infer<typeof contactSchema>;

export function buildMailtoUrl(recipient: string, data: ContactMessage): string {
  const params = new URLSearchParams({
    subject: data.subject,
    body: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
  });

  return `${recipient}?${params.toString()}`;
}
