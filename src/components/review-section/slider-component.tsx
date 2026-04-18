import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';

interface SliderProps {
    data: {
        profile: string;
        name: string;
        designation: string;
        review: string;
    }[];
    navigation?: boolean;
    pagination?: boolean;
}

const SliderComponent = ({ data, navigation = false, pagination = false }: SliderProps) => {
    const { t, i18n } = useTranslation();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [touchStartX, setTouchStartX] = useState<number | null>(null);
    const [touchEndX, setTouchEndX] = useState<number | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const sliderRef = useRef<HTMLDivElement | null>(null);

    const direction = i18n.dir();

    const prevSlide = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };
    
    const nextSlide = () => {
        if (currentIndex < data.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };
    
    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        const touchDown = e.touches[0].clientX;
        setTouchStartX(touchDown);
    };
    
    const handleTouchMove = (e: React.TouchEvent) => {
        const currentTouch = e.touches[0].clientX;
        setTouchEndX(currentTouch);
    };
    
    const handleTouchEnd = () => {
        if (touchStartX !== null && touchEndX !== null) {
            const touchDiff = touchStartX - touchEndX;
            if (touchDiff > 50 && currentIndex < data.length - 1) {
                nextSlide();
            } else if (touchDiff < -50 && currentIndex > 0) {
                prevSlide();
            }
        }
        setTouchStartX(null);
        setTouchEndX(null);
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        setTouchStartX(e.clientX);
        setIsDragging(true);
        e.preventDefault();
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        setTouchEndX(e.clientX);
        e.preventDefault();
    };

    const handleMouseUp = () => {
        if (touchStartX !== null && touchEndX !== null) {
            const touchDiff = touchStartX - touchEndX;
            if (touchDiff > 50 && currentIndex < data.length - 1) {
                nextSlide();
            } else if (touchDiff < -50 && currentIndex > 0) {
                prevSlide();
            }
        }
        setTouchStartX(null);
        setTouchEndX(null);
        setIsDragging(false);
    };

    return (
        <div ref={sliderRef} className="relative w-full overflow-hidden">
            <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(${direction === 'rtl' ? currentIndex * 100 : -currentIndex * 100}%)` }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            >
                {data.map((item, index) => (
                    <div key={index} className="min-w-full px-1 sm:px-3">
                        <div className="flex flex-col gap-5 md:gap-10 max-w-[1000px] mx-auto">
                            <div className="flex items-center justify-center">
                                <Link to="/" className="flex items-center gap-3">
                                    <img className="w-12 md:w-16 h-12 md:h-16 rounded-full object-cover" src={item.profile} alt="profile-image" />
                                    <div className="flex flex-col gap-1">
                                        <p className="text-base sm:text-lg md:text-2xl font-semibold text-white">
                                            {t(item.name)}
                                        </p>
                                        <p className="text-sm sm:text-base md:text-lg font-normal text-white">
                                            {t(item.designation)}
                                        </p>
                                    </div>
                                </Link>
                            </div>
                            <div className="bg-white rounded-3xl p-5 md:py-10 md:px-16">
                                <h3 className="text-base sm:text-xl md:text-3xl text-black md:leading-[44px] font-semibold text-center capitalize">
                                    {t(item.review)}
                                </h3>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {pagination && (
                <div className="flex items-center justify-center gap-2.5 mt-5 md:mt-10">
                    {data.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`rounded-full ${index === currentIndex ? "bg-orange-500 w-3 sm:w-4 h-3 sm:h-4" : "bg-[#FFCFAE] w-2 sm:w-2.5 h-2 sm:h-2.5"}`}
                        />
                    ))}
                </div>
            )}
            {navigation && (
                <>
                    <button
                        onClick={prevSlide}
                        className={`absolute ${direction === 'rtl' ? 'left-2' : 'right-2'} top-1/2 transform -translate-y-1/2 bg-background dark:bg-background-dark w-20 h-20 flex items-center justify-center rounded-full hover:bg-gray-200 ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        disabled={currentIndex === 0}
                    >
                        {direction === 'rtl' ? <ArrowBackOutlinedIcon className="!w-[40px] !h-[40px]" /> : <ArrowForwardOutlinedIcon className="!w-[40px] !h-[40px]" />}
                    </button>
                    <button
                        onClick={nextSlide}
                        className={`absolute ${direction === 'rtl' ? 'right-2' : 'left-2'} top-1/2 transform -translate-y-1/2 bg-background dark:bg-background-dark w-20 h-20 flex items-center justify-center rounded-full hover:bg-gray-200 ${currentIndex === data.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        disabled={currentIndex === data.length - 1}
                    >
                        {direction === 'rtl' ? <ArrowForwardOutlinedIcon className="!w-[40px] !h-[40px]" /> : <ArrowBackOutlinedIcon className="!w-[40px] !h-[40px]" />}
                    </button>
                </>
            )}
        </div>
    );
};

export default SliderComponent;
