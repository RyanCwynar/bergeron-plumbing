import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bergeron Plumbing | Free Mockup by Ryan Cwynar",
  description: "A free website redesign mockup for Bergeron Plumbing Inc in Delray Beach, FL. This demo showcases modern web design by Ryan Cwynar.",
  authors: [{ name: "Ryan Cwynar", url: "https://ryancwynar.com" }],
  creator: "Ryan Cwynar",
  publisher: "Byldr",
  robots: "noindex, nofollow",
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect fill='%231e40af' width='100' height='100' rx='15'/><text x='50' y='70' text-anchor='middle' font-size='60' fill='white' font-family='system-ui'>B</text></svg>",
        type: "image/svg+xml",
      },
    ],
  },
  openGraph: {
    title: "Bergeron Plumbing | Free Mockup",
    description: "A free website redesign mockup for Bergeron Plumbing, created by Ryan Cwynar",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* Tracking pixel - only fires when ?ref= parameter is present */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var params = new URLSearchParams(window.location.search);
                var ref = params.get('ref');
                if (ref) {
                  var img = new Image();
                  img.src = 'https://convex-actions.byldr.co/track?ref=' + encodeURIComponent(ref) + '&url=' + encodeURIComponent(window.location.href);
                }
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
