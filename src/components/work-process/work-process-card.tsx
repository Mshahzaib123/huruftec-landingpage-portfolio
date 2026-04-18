import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

interface WorkProcessCardProps {
    data: Array<{
        title: string;
        description: string;
        icon: React.ElementType;
    }>
}

const WorkProcessCard = ({ data }: WorkProcessCardProps) => {
    const { t } = useTranslation();
    return (
        <div className="grid md:grid-cols-2">
            {data.map((item, index) => {
                const IconComponent = item.icon;
                return (
                    <div
                        key={index}
                        className={cn(
                            'p-6 px-0 md:px-6 lg:p-14 flex flex-col gap-4 sm:gap-6 group border-primary dark:border-background-dark',
                            index % 2 === 0 ? 'border-b-4 md:border-b-0 md:border-e-4' : '',
                            index < data.length - 2 ? 'border-b-4 md:border-b-4' : '',
                        )}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center justify-center w-14 sm:w-20 h-14 sm:h-20 bg-primary animate-[borderRadiusAnimation_3s_linear_infinite]">
                                <IconComponent className="text-white !w-[32px] sm:!w-[40px] !h-[32px] sm:!h-[40px]" />
                            </div>
                            <span className="text-black dark:text-background-dark group-hover:text-primary group-hover:opacity-100 opacity-5 dark:opacity-100 text-[40px] sm:text-[80px] leading-[100%] font-extrabold sm:uppercase duration-500">
                                0{index + 1}
                            </span>
                        </div>
                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg sm:text-2xl font-bold sm:uppercase">
                                {t(item.title)}
                            </h3>
                            <p className="text-base md:text-lg font-normal text-muted">
                                {t(item.description)}
                            </p>
                        </div>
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
        </div>
    );
};

export default WorkProcessCard;
