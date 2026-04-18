import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import ServicesCard from "./services-card";
import WebIcon from '@mui/icons-material/Web';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import BuildIcon from '@mui/icons-material/Build';
import SearchIcon from '@mui/icons-material/Search';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';

const ServicesData = [
    {
        title: "Website Design",
        description: "Creating tailor-made websites that are visually stunning and user-friendly.",
        icon: WebIcon,
    },
    {
        title: "Responsive Layouts",
        description: "Ensuring your website adapts seamlessly to all devices, from mobile phones to desktops.",
        icon: PhoneIphoneIcon,
    },
    {
        title: "E-Commerce Solutions",
        description: "Building secure and efficient online stores to drive sales and business growth.",
        icon: ShoppingCartIcon,
    },
    {
        title: "CMS Development",
        description: "Providing easy-to-use platforms for managing and updating your website content.",
        icon: BuildIcon,
    },
    {
        title: "SEO Optimization",
        description: "Optimizing your website to improve visibility and attract more organic traffic.",
        icon: SearchIcon,
    },
    {
        title: "Digital Marketing",
        description: "Creating data-driven strategies to enhance your online presence and engagement.",
        icon: TrendingUpIcon,
    }
];


const ServicesSection = () => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl';
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth > 768);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);
    return (
        <div className="py-10 md:py-28 dark:border-background-dark border-transparent border-b-[1px]">
            <div className="container">
                <div className="mb-5 sm:mb-8 md:mb-16 flex lg:flex-row flex-col items-start lg:items-center justify-between gap-5 md:gap-10">
                    <h2 className="text-2xl sm:text-3xl md:text-6xl md:leading-[72px] font-extrabold max-w-[700px] sm:uppercase">
                        {t("Transforming Ideas into Results")}
                    </h2>
                    {isDesktop && (
                        <Button size="lg">
                            {t("View All")}
                            {isRtl ? (
                                <ArrowBackOutlinedIcon className='!w-[24px] !h-[24px]' />
                            ) : (
                                <ArrowForwardOutlinedIcon className='!w-[24px] !h-[24px]' />
                            )}
                        </Button>
                    )}
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ServicesCard data={ServicesData} />
                </div>
                {!isDesktop && (
                    <div className="mt-5">
                        <Button size="lg">
                            {t("View All")}
                            {isRtl ? (
                                <ArrowBackOutlinedIcon className='!w-[24px] !h-[24px]' />
                            ) : (
                                <ArrowForwardOutlinedIcon className='!w-[24px] !h-[24px]' />
                            )}
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ServicesSection;
