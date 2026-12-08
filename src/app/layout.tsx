import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/auth/auth-provider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "VocabApp - Master English with High Velocity",
  description: "Nền tảng học tiếng Anh Spaced Repetition (SRS Leitner / FSRS) kết hợp 6 chế độ Game phản xạ, YouTube Dictation và IELTS Writing AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className="h-full"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                document.cookie = "ngrok-skip-browser-warning=true; path=/; max-age=31536000; SameSite=None; Secure";
                if (typeof window !== "undefined") {
                  const _origFetch = window.fetch;
                  window.fetch = function(url, options) {
                    try {
                      const reqUrl = typeof url === "string" ? url : (url && url.url) ? url.url : String(url);
                      const isSameOrigin = reqUrl.startsWith("/") || reqUrl.startsWith(window.location.origin);
                      if (isSameOrigin) {
                        options = options || {};
                        options.headers = options.headers || {};
                        if (options.headers instanceof Headers) {
                          options.headers.set('ngrok-skip-browser-warning', 'true');
                        } else if (Array.isArray(options.headers)) {
                          options.headers.push(['ngrok-skip-browser-warning', 'true']);
                        } else {
                          options.headers['ngrok-skip-browser-warning'] = 'true';
                        }
                      }
                    } catch(e) {}
                    return _origFetch(url, options);
                  };
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body className="bg-surface-canvas font-body-md text-on-surface min-h-full flex flex-col antialiased selection:bg-primary-container selection:text-accent-forest">
        <AuthProvider>
          <Header />
          <main className="w-full flex-1 pt-20 bg-surface-canvas">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
