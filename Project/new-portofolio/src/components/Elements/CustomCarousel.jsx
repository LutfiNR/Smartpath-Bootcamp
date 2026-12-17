import { useRef, useState } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";

const CustomCarousel = ({ items, onIndexChange }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const touchMoved = useRef(false);

  // single place that changes the index + notifies the parent
  const goTo = (nextIndex) => {
    setCurrentIndex(nextIndex);
    onIndexChange?.(nextIndex);
  };

  const handlePrev = () => {
    goTo(currentIndex === 0 ? items.length - 1 : currentIndex - 1);
  };

  const handleNext = () => {
    goTo(currentIndex === items.length - 1 ? 0 : currentIndex + 1);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchMoved.current = false;
  };

  const handleTouchMove = (e) => {
    touchMoved.current = true;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchMoved.current) {
      const swipeDistance = touchStartX.current - touchEndX.current;

      if (swipeDistance > 50) {
        handleNext();
      } else if (swipeDistance < -50) {
        handlePrev();
      }
    }
  };

  const handleDotClick = (index) => {
    goTo(index);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -200 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, type: "spring", delay: 0.4 }}
      className="w-full md:w-2/3"
    >
      <div
        className="relative"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="overflow-hidden outline-dashed text-primary shadow-primary-lg relative">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {items.map((item, index) => (
              <div className="w-full flex-shrink-0" key={index}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 w-full h-1/3 bg-slate-950 opacity-75" />
                <div className="absolute bottom-0 w-full h-1/3 text-secondary px-4 py-2 md:px-8 md:py-4 flex flex-col md:gap-2">
                  <h3 className="md:text-2xl font-bold">{item.title}</h3>
                  <p className="hidden md:block">{item.description}</p>
                  <a href={item.link} className="underline">
                    Visit
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:flex gap-6 justify-center mt-8 hidden">
          <motion.div
            className="flex items-center justify-center bg-primary hover:shadow-primary-sm p-4 py-2 text-secondary cursor-pointer"
            whileHover={{ x: -4, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrev}
          >
            Prev
          </motion.div>
          <motion.div
            className="flex items-center justify-center bg-primary hover:shadow-primary-sm px-4 py-2 text-secondary cursor-pointer"
            whileHover={{ x: -4, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
          >
            Next
          </motion.div>
        </div>
      </div>

      <div className="flex space-x-2 justify-center mt-8">
        {items.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? "bg-primary" : "shadow-primary-sm"
            }`}
            onClick={() => handleDotClick(index)}
          ></button>
        ))}
      </div>
    </motion.div>
  );
};

CustomCarousel.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      link: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onIndexChange: PropTypes.func,
};

export default CustomCarousel;
