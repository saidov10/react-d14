import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import con from '../../assets/Container (2).svg'
export default function MySwiper() {
  return (
    <Swiper
    style={{ width: "100%", height: "300px", }}
      spaceBetween={20}
     modules={[Navigation]}
     navigation
        loop={true}
      slidesPerView={4}
      breakpoints={{
        0: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 4 },
      }}
    >
      
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className='bg-[#1A1A1A] flex flex-col gap-[10px] pt-[10px] rounded-[12px]'>
          <h1 className='px-[26px] text-[22px] font-medium text-[#F9EFEC]'>
            NexGen turned our business around!
          </h1>
          <p className='px-[26px] text-[16px] text-[#B3B3B2]'>
            Their digital marketing strategies helped us reach new customers and increase our revenue.
          </p>
          <img className='rounded-b-xl' src={con} alt="" />
        </div>
      </SwiperSlide>

    </Swiper>
  );
}