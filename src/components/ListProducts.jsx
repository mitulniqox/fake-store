import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { truncate } from "../utils/helpers";
import Stars from "./Stars";

const ListProducts = ({ products }) => {
  const Card = ({ id, image, title, price, description, rating }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
      const card = cardRef.current;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const angleX = (y - centerY) / 20;
      const angleY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
    };

    const handleMouseLeave = () => {
      const card = cardRef.current;
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
      card.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    };

    return (

      <div
        ref={cardRef}
        className='bg-bg-black lg:p-8 md:p-6 p-4 lg:rounded-[32px] md:rounded-[24px] sm:rounded-[18px] rounded-[10px] 
                  transition-all duration-300 ease-out cursor-pointer border-[1.5px] border-light-black mb-4'
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        <Link to={`/products/${id}`} style={{ transform: 'translateZ(10px)' }}>
          <div className="flex gap-6 flex-col md:flex-row">
            <img src={image} className="h-50 w-50 object-contain" alt={title} />
            <div>
              <h3 className={`text-bg-beage text-2xl font-bold mt-4 tracking-[-0.24px] leading-[100%]`} >
                {truncate(title, 25)}
              </h3>
              {description &&
                <p className="text-bg-beage text-base font-medium mt-4 leading-[130%]">{description}</p>
              }
              <p className={`text-bg-beage text-2xl font-semibold mt-4`}>${price}</p>
              <Stars stars={rating} />
            </div>
          </div>
        </Link>
      </div>
    )
  }

  return (
    <div>
      {products.map(({ title, id, description, image, price, rating }) => (
        <Card
          key={id}
          id={id}
          description={description}
          image={image}
          title={title}
          price={price}
          rating={rating}
        />

      ))}
    </div>
  );
};

export default ListProducts;
