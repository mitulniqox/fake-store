import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { truncate } from "../utils/helpers";
import { Stars } from ".";

const GridProducts = ({ products }) => {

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
    };
    return (

      <div
        ref={cardRef}
        className='bg-bg-black lg:p-8 md:p-6 p-4 lg:rounded-[32px] md:rounded-[24px] sm:rounded-[18px] rounded-[10px] 
                transition-all duration-300 ease-out cursor-pointer border-[1.5px] border-light-black'
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        <Link to={`/products/${id}`} style={{ transform: 'translateZ(30px)' }}>
          <img src={image} className="h-60 w-96 object-contain" alt={title} />
          <h3 className={`text-bg-beage text-xl font-semibold mt-4 tracking-[-0.24px] leading-[100%]`} >
            {truncate(title, 25)}
          </h3>
          {description &&
            <p className="text-bg-beage text-base font-medium mt-4 leading-[130%]">{truncate(description, 125)}</p>
          }
          <div className="flex justify-between items-center mt-3">
            <p className={`text-bg-beage text-2xl font-semibold mt-4`}>${price}</p>
            <Stars stars={rating} />
          </div>
        </Link>
      </div>
    )
  }

  return (
    <div className='grid xl:grid-cols-3 sm:grid-cols-2 md:gap-6 gap-4'>
      {products.map(({ title, id, image, description, price, rating }) => (
        <>
          <Card key={id}
            id={id}
            image={image}
            title={title}
            price={price}
            description={description}
            rating={rating}
          />
        </>
      ))}
    </div>
  );
};

export default GridProducts;
