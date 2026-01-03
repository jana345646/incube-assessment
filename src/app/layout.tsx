"use client"; // in next.js app router the components could be run on server() or client() but when we use redux the component must be run on the client as redux depends on the states that changes during the runtime so this line of code makes the component run on the client
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import { Provider } from "react-redux"; // da component gwa redux brbot gwah el mashroo3 bta3y y3ny ay 7aga gwah t3rf twsl l el states
import { store } from "@/store/store"; //da el store ely 3mlnah

export default function RootLayout({
children}:
{children: React.ReactNode;}) //da component 2smo rootlayout bia5od props el children de el sofa7 e el copmonetnts ely httrun w b3deen b2ool l typescript 2n children momken tob2a ay datatype gwa reactnode
{
  return (
    <html lang="en">
      <body>

        <Provider store={store}> 
          <Navbar/>
          
          <main className="w-full flex flex-col items-center">
               {children}
          </main>

        </Provider>

      </body>
    </html>
  );
}
// 2wl store da 2sm el prop , tany store da el store nfso ely bn3mlo import
