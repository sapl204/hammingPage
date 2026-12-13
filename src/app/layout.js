import "@fontsource/stix-two-text/400.css";
import "@fontsource/stix-two-text/700.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import NavigationBar from "@/components/NavigationBar";
import { Providers } from "./providers";

export const metadata = {
  title: "Hamming",
  description: "Generate your Hamming",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className='dark'>    
      <body className="bg-black">
        <Providers>
          <NavigationBar/>
          {children}
        </Providers>
      </body>
    </html>
  );
}
