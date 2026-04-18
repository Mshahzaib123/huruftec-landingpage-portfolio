import { useTranslation } from "react-i18next";
import PricingCard from "./pricing-card";
import DoneAllOutlinedIcon from '@mui/icons-material/DoneAllOutlined';

const pricingData = [
    {
        icon: DoneAllOutlinedIcon,
        title: "Basic",
        description: "A simple plan for starting businesses",
        price: "50",
        link: "/",
        planInfo: [
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App"
        ],
    },
    {
        icon: DoneAllOutlinedIcon,
        title: "Advance",
        description: "Nice plan for ongoing businesses",
        price: "50",
        link: "/",
        planInfo: [
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App"
        ],
    },
    {
        icon: DoneAllOutlinedIcon,
        title: "Professional",
        description: "Great plan for enterprise level business",
        price: "50",
        link: "/",
        planInfo: [
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App",
            "Customize Whole App"
        ],
    },
]

const PricingSection = () => {
    const { t } = useTranslation();
    return (
        <div className="my-10 py-10 md:my-28 md:py-28 bg-background dark:bg-background-dark">
            <div className="container">
                <div className="mb-5 sm:mb-8 md:mb-16 flex flex-col gap-3 sm:gap-6 max-w-[700px]">
                    <h2 className="text-2xl sm:text-3xl md:text-6xl md:leading-[72px] font-extrabold sm:uppercase">
                        {t("Affordable Prices for An Amazing App")}
                    </h2>
                </div>
                <div className="grid grid-cols-3 gap-6">
                    <PricingCard data={pricingData} />
                </div>
            </div>
        </div>
    );
}

export default PricingSection;
