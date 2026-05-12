export const metadata = {
  title: "Aria · AI for Realtors",
  description: "i live in your dms so you don't have to. booking showings while you sleep.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
