import { useTranslation } from "react-i18next";

import ShapeImage from '../../assets/shape-img.png'

interface ServicesCardProps {
    data: Array<{
        title: string;
        description: string;
        icon: React.ElementType;
    }>;
}

const ServicesCard = ({ data }: ServicesCardProps) => {
    const { t } = useTranslation();
    return (
        <>
            {data.map((item, index) => {
                const IconComponent = item.icon;
                return (
                    <div key={index} className="relative overflow-hidden bg-white dark:bg-background-dark rounded-3xl shadow-md flex flex-col gap-4 sm:gap-6 p-5 md:p-8 border-b-4 border-primary group">
                        <div
                            className="flex items-center justify-center w-14 md:w-20 h-14 md:h-20 rounded-md bg-primary animate-none group-hover:animate-[borderRadiusAnimation_3s_linear_infinite]"
                        >
                            <IconComponent className="text-white !w-8 md:!w-[40px] !h-8 md:!h-[40px]" />
                        </div>
                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg sm:text-2xl font-bold sm:uppercase">
                                {t(item.title)}
                            </h3>
                            <p className="text-base md:text-lg font-normal text-muted">
                                {t(item.description)}
                            </p>
                        </div>
                        <img className='absolute -top-full -end-full group-hover:-top-[70px] group-hover:-end-[70px] w-[200px] h-[200px] object-contain opacity-30 duration-500' src={ShapeImage} alt="shape-img" />
                    </div>
                );
            })}
            <style>
                {`
                    @keyframes borderRadiusAnimation {
                        0% {
                            border-radius: 81% 19% 83% 17% / 15% 87% 13% 85%;
                        }
                        25% {
                            border-radius: 26% 74% 75% 25% / 48% 69% 31% 52%;
                        }
                        50% {
                            border-radius: 26% 74% 39% 61% / 60% 36% 64% 40%;
                        }
                        75% {
                            border-radius: 38% 62% 38% 62% / 59% 37% 63% 41%;
                        }
                        100% {
                            border-radius: 81% 19% 83% 17% / 15% 87% 13% 85%;
                        }
                    }
                `}
            </style>
        </>
    );
}

export default ServicesCard;
