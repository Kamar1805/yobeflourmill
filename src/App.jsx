import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import MissionVision from '@/components/MissionVision';
import Board from '@/components/Board';
import Management from '@/components/Management';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {

  const services = [
    { title: "Flour Production", description: "Premium quality wheat flour processing with state-of-the-art milling technology", icon: "🌾" },
    { title: "Animal Feed Manufacturing", description: "Nutritious livestock and poultry feed formulations for optimal animal health", icon: "🐄" },
    { title: "Grain Trading", description: "Wholesale grain trading and distribution across Nigeria and West Africa", icon: "📦" },
    { title: "Agricultural Consulting", description: "Expert advisory services for farmers and agricultural businesses", icon: "🌱" }
  ];

  const managementTeam = [
    { name: "Dr. Ahmed Yusuf", position: "General Managing Director", image: "https://images.unsplash.com/photo-1595872018818-97555653a011?q=80&w=200", details: "Nigerian Food Corporation" },
    { name: "Engr. Fatima Hassan", position: "Operations Director", image: "https://images.unsplash.com/photo-1581093458791-9a7c3a03d14e?q=80&w=200", details: "Nigerian Food Corporation" },
    { name: "Mr. Ibrahim Musa", position: "Sales & Marketing Director", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=200", details: "Nigerian Food Corporation" },
    { name: "Mrs. Aisha Abdullahi", position: "Finance Director", image: "https://images.unsplash.com/photo-1554224155-8d04421cd6e2?q=80&w=200", details: "Nigerian Food Corporation" },
    { name: "Dr. Usman Bello", position: "Technical Director", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=200", details: "Nigerian Food Corporation" },
    { name: "Mr. Sani Mohammed", position: "Human Resources Director", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=200", details: "Nigerian Food Corporation" }
  ];

  const boardMembers = [
    { name: "Dr. Sa'id Alkali Kori", position: "The Chairman", image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/f99018267284ee951e4b4b5750ec6fd9.jpg", details: "Nguru Oil Mills Company\nNigerian Food Corporation" },
    { name: "Dr. Babagana Mohammed Adam", position: "Managing Director", image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/7d50e4118c1696d0866f845bf25705ee.webp", details: "Nigerian Food Corporation" },
    { name: "Samalla Hassan Yusuf", position: "Executive Director/COO (Business Development and Operations)", image: "https://horizons-cdn.hostinger.com/ff6fa825-a184-45b6-bf3b-b0403978a24c/8f0b9d82900d2b9662559ad09df1c6b4.png", details: "Nigerian Food Corporation" },
    { name: "Hussaini Tela Zimbo", position: "Executive Director/CFO (Finance and Strategy)", image: null, details: "" },
    { name: "Hon. Ali Mustapha Goniri", position: "Non-Executive Director", image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/c51e372a06d513fd9e06b942e4b357a0.jpg", details: "Nigerian Food Corporation" },
    { name: "Dr. Aliyu Isa Chikaji", position: "Non-Executive Director", image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/0ae4073bc826feaa223620cd4a9c2b92.jpg", details: "Nigerian Food Corporation" },
    { name: "Liman Ibrahim Ali", position: "Non-Executive Director", image: "https://horizons-cdn.hostinger.com/ff6fa825-a184-45b6-bf3b-b0403978a24c/bf0f611ae9ac42b2e59d57ed71174fc8.png", details: "Nigerian Food Corporation" },
    { name: "Mohammed Babazau, Esq", position: "Non-Executive Director", image: "https://horizons-cdn.hostinger.com/ff6fa825-a184-45b6-bf3b-b0403978a24c/dc4b6e97190a23b111d31b1220534d3b.png", details: "Nigerian Food Corporation" },
    { name: "Abdullahi Hassan Gana", position: "Non-Executive Director", image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/692337458ead2a85a1ff2f72a5576084.png", details: "Nigerian Food Corporation" },
    { name: "Mohammed Abatcha Gaidam", position: "Non-Executive Director", image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/943244ae2048edd2db3df1da6894a944.png", details: "Nigerian Food Corporation" },
    { name: "Hon. Kaigama Umar Yunusari", position: "Non-Executive Director", image: "https://horizons-cdn.hostinger.com/ff6fa825-a184-45b6-bf3b-b0403978a24c/39b53413b60fb10f62400dd2d343053d.jpg", details: "Nigerian Food Corporation" }
];


  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Helmet>
        <title>Yobe Flour & Feeds Mills Company Limited - Premium Agricultural Products Since 1996</title>
        <meta name="description" content="Leading Nigerian flour and animal feed manufacturer established in 1996. Premium quality wheat flour, livestock feed, and agricultural products across West Africa." />
      </Helmet>

      <div className="min-h-screen">
        <Header scrollToSection={scrollToSection} />
        <main>
          <Hero scrollToSection={scrollToSection} />
          <About />
          <Services services={services} />
          <MissionVision />
          <Board boardMembers={boardMembers} />
          <Management managementTeam={managementTeam} />
          <Contact />
        </main>
        <Footer scrollToSection={scrollToSection} />
        <Toaster />
      </div>
    </>
  );
}

export default App;