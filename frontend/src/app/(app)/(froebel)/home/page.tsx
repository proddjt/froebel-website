import HeroSection from "@/components/hero/HeroSection";
import InstagramWidget from "@/components/home/instagram/InstagramWidget";
import EventsAndDocumentsSection from "@/components/home/eventsAndDocuments/EventsAndDocumentsSection";

export default async function Page() {
  // i18n-use-comment t("pages.home.title")
  return (
    <>
      <HeroSection />
      <EventsAndDocumentsSection />
      <InstagramWidget />
    </>
  );
}
