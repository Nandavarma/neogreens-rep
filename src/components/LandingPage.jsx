import Header from "./Header";
import NewYouPage from "./NewYouPage";
import UsesTag from "./UsesTag";
import ProductNature from "./ProductNature";
import UsefulFactors from "./UsefulFactors";
import NutrientsInformation from "./NutreintsInformation";
import OurStory from "./OurStory";
import Testimonials from "./Testimonials";
import Footer from "./Footer";

export default function LandingPage() {
  return (
    <div>
      <Header />
      <NewYouPage />
      <UsesTag />
      <ProductNature />
      <UsefulFactors />
      <NutrientsInformation />
      <OurStory />
      <Testimonials />
      <Footer />
    </div>
  );
}
