import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

import { Navigation } from "swiper/modules";
import UserItem from "../UserItem/UserItem";

export default function MySwiper({ users = [], Delete, onEdit }) {
  return (
    <div className="w-full">
      <Swiper
        modules={[Navigation]}
        navigation
        loop={true}
        spaceBetween={20}
        slidesPerView={4}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {users.map((e) => (
          <SwiperSlide key={e.id}>
            <div className="bg-[#1A1A1A] p-4 rounded-2xl flex justify-center">
              <UserItem
                item={e}
                Delete={() => Delete(e.id)}
                onEdit={() => onEdit(e)}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}