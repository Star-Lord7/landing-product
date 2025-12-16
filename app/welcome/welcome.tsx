import banner from '../images/banner.png';
import Navbar from "~/layout/Navbar";
import Footer from "~/layout/Footer";
import SectionInicio from "~/layout/SectionInicio";

export function Welcome() {
  return (
    <>
      <Navbar />

      <header>
        <h1 className="text-7xl text-center text-white! p-15">Tech Service</h1>
        <img src={banner} alt="" width='100%'/>
      </header>

      <main>
        <SectionInicio />
      </main>

      <Footer />
    </>
  );
}
