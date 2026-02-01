import React from "react"
function Heroslider() {
  const images = ["/pic1.jpg", "/pic2.jpg","/pic4.jpg"];
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="heroSliderWrapper">
      {images.map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt=""
          className={`sliderImage ${idx === current ? "active" : ""}`}
        />
      ))}
    </div>
  );
}
export default Heroslider;