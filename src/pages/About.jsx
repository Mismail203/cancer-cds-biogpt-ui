import Banner from "../components/About/Banner";
import Mission from "../components/About/Mission";
import Principles from "../components/About/Principles";
import TechStack from "../components/About/TechStack";
import TeamSection from "../components/Home/TeamSection";
import Footer from "../components/Footer";
export default function About() {
    return (
        <>
            <Banner />
            <Mission />
            <Principles />
            <TechStack />
            <TeamSection />
            <Footer />
        </>
    );
}