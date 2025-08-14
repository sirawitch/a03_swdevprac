import Banner from "../components/Banner";
import Card from "../components/Card";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div>
      {/* Banner */}
      <Banner
        title="where every event finds its venue"
        imageUrl="/banner.jpg"
      />

      {/* Cards Section */}
      <div>
        <Card
          title="Vishva Wedding"
          description="This is the wedding ceremony which event is on beach and Engineering faculty sponsor"
          imageUrl="/wedding.jpg"
        />
      </div>
    </div>
  );
}
