import Header from "@/components/Header/Index";
import "../styles/global.scss";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Pet Insurance Quotes | MORE THAN",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
