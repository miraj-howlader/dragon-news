import { Poppins } from "next/font/google";
import "./globals.css";



const popins = Poppins({
  variable:'--font-poppins',
  subsets:["latin"],
  weight:['400','500','600','700']
})

export const metadata = {
  title: "Dragaon News",
  description: "Best news Paper in Bangladesh",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${popins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
       
        {children}
       
        </body>
    </html>
  );
}
