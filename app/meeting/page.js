import BrandsHeroArea from "./sections/BrandsHeroArea";
import MeetingsArea from "./sections/MeetingsArea";
import HotelSec from "./sections/HotelSec";
import BizFriendlySec from "./sections/BizFriendlySec";
import HotelSec2 from "./sections/HotelSec2";

export const metadata = {
  title: "Document",
  description: "Document - Sarovar Hotels",
};

export default function MeetingPage() {
  return (
    <>
      <BrandsHeroArea />
      <MeetingsArea />
      <HotelSec />
      <BizFriendlySec />
      <HotelSec2 />
    </>
  );
}
