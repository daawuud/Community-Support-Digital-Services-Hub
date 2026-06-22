import "./globals.css";

export const metadata = {
  title: "Community Support, Education & Digital Services",
  description:
    "Community support, education, translation, and digital services for individuals, families, newcomers, seniors, students, organizations, and small businesses."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
