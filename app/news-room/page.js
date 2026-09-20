import NewsRoomHero from "./sections/NewsRoomHero";
import NewsRoomLinks from "./sections/NewsRoomLinks";

export const metadata = {
  title: "News Room",
  description: "News room and media updates from Sarovar Hotels.",
};

export default function NewsRoomPage() {
  return (
    <>
      <NewsRoomHero />
      <NewsRoomLinks />
    </>
  );
}
