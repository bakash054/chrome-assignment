import Card from "./Card";
import img1a from "../assets/card1a.png";   
import img1b from "../assets/card1b.png";  
import img2a from "../assets/card2a.png";  
import img2b from "../assets/card2b.png";  

const CardsSection = () => {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <Card
        bgColor="#fde293"
        img1={img1a}
        img2={img2a}
        hoverTarget="tab"
        alt="Search card"
      />
      <Card
        bgColor="#ffffff"
        img1={img1b}
        img2={img2b}
        hoverTarget="docs"
        alt="Workspace card"
      />
    </div>
  );
};

export default CardsSection;
