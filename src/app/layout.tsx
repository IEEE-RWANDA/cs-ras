import localFont from "next/font/local";
import Footer from "@/Footer";
import Header from "@/Header";
import "./globals.css";

const bebas = localFont({
  src: "./fonts/bebas.woff2",
  weight: "400",
  variable: "--display",
});
const montserrat = localFont({
  src: "./fonts/montserrat.woff2",
  weight: "400 700",
  variable: "--body",
});
export const metadata = {
  title: {
    default: "IEEE CS/RAS Rwanda Joint Chapter",
    template: "%s | IEEE CS/RAS Rwanda",
  },
  description:
    "The joint chapter of the IEEE Computer Society and IEEE Robotics and Automation Society under the IEEE Rwanda Subsection.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={[montserrat.variable, bebas.variable].join(" ")}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
