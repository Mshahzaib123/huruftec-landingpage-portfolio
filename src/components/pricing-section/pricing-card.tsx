import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import DoneAllOutlinedIcon from '@mui/icons-material/DoneAllOutlined';

interface PricingCardProps {
    data: Array<{
        title: string;
        description: string;
        price: string;
        link: string;
        planInfo: string[];
        icon: React.ElementType;
    }>
}

const PricingCard = ({data}:PricingCardProps) => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl';
    return (
        <>
            {data.map((item, index) => {
                const IconComponent = item.icon;
                return (
                    <div
                        key={index}
                        className="bg-white relative overflow-hidden dark:bg-foreground-dark rounded-3xl shadow-md p-5 md:p-8 border-b-4 border-primary group"
                    >
                        <div className="absolute -top-4 -end-4 ps-5 flex items-center justify-start w-20 sm:w-24 h-20 sm:h-24 bg-primary animate-[borderRadiusAnimation_3s_linear_infinite]">
                            <IconComponent className="text-white !w-[32px] sm:!w-[40px] !h-[32px] sm:!h-[40px]" />
                        </div>
                        <div className="flex flex-col gap-4 sm:gap-6 relative z-10">
                            <div className="flex flex-col gap-2">
                                <h3 className="text-lg sm:text-2xl font-bold">
                                    {t(item.title)}
                                </h3>
                                <p className="text-base font-normal text-muted">
                                    {t(item.description)}
                                </p>
                            </div>
                            <h3 className="text-2xl md:text-5xl font-extrabold">
                                ${item.price}
                            </h3>
                            <ul className="flex flex-col gap-3">
                                {item.planInfo.map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex items-center gap-3"
                                    >
                                        <DoneAllOutlinedIcon className="!w-[24px] !24-[24px] text-primary"/>
                                        <span className="flex-1">{t(item)}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link to={item.link} className="flex">
                                <Button
                                    wrapperStyles="w-full"
                                    className="w-full"
                                    size="lg"
                                >
                                    {t("Choose Plan")}
                                    {isRtl ? (
                                        <ArrowBackOutlinedIcon className='!w-[24px] !h-[24px]' />
                                    ) : (
                                        <ArrowForwardOutlinedIcon className='!w-[24px] !h-[24px]' />
                                    )}
                                </Button>
                            </Link>
                        </div>
                    </div>
                )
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

export default PricingCard;
