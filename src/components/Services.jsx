import React, { useRef } from "react";

const Services = () => {
  const data = [
    {
      icon: '/images/delivery.svg',
      title: 'Delivery',
      content: 'Your order will arrive within 7–12 business days after confirmation. Please note, during high demand periods, delivery times may vary slightly.'
    },
    {
      icon: '/images/card.svg',
      title: 'Payments',
      content: 'Shop now, pay later! Only pay for what you keep. Your card will be charged automatically 30 days after delivery, with no extra fees.'
    },
    {
      icon: '/images/returns.svg',
      title: 'Returns',
      content: 'Not fully satisfied? Return or exchange your items within 30 days at any of our stores quick, easy, and free of charge.'
    },

  ]

  const Card = ({ icon, title, content }) => {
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
        className='bg-grey-black lg:p-8 md:p-6 p-4 lg:rounded-[32px] md:rounded-[24px] sm:rounded-[18px] rounded-[10px] 
                transition-all duration-300 ease-out cursor-pointer border-[1.5px] border-light-black'
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        <div style={{ transform: 'translateZ(30px)' }}>
          <img src={icon} width={48} height={48} alt={title} />
          <h3 className={`text-bg-beage text-2xl font-semibold mt-4 tracking-[-0.24px] leading-[100%]`} >
            {title}
          </h3>
          <p className={`text-bg-beage text-base font-medium opacity-70 mt-4`}>{content}</p>
        </div>
      </div>
    )
  }
  return (
    <div className="py-[40px] md:py-[120px] xxl:px-20 lg:px-10 md:px-6 px-4 bg-bg-black" id='services'>
      <div className='max-w-[1440px] w-full mx-auto xl:space-y-30 lg:space-y-20 md:space-y-10 space-y-8'>
        <div className='grid xl:grid-cols-3 sm:grid-cols-2 md:gap-6 gap-4'>
          {data.map((item, index) => (
            <Card
              key={index}
              icon={item.icon}
              title={item.title}
              content={item.content}
            />
          ))}
        </div>
      </div>
    </div>

  );
};

export default Services;
