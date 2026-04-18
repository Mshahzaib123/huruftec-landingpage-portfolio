import { useTranslation } from "react-i18next";
import WorkProcessCard from "./work-process-card";
import { CheckCircle, Build, Code, Launch } from '@mui/icons-material';

const workProcessData = [
    {
        title: "Initial Discovery Phase",
        description: "We begin by thoroughly understanding your business needs and objectives. We analyze your target audience to ensure effective solutions.",
        icon: CheckCircle,
    },
    {
        title: "Creative Design Process",
        description: "Our team creates detailed wireframes and design mockups to bring your vision to life. We ensure the designs align with your goals.",
        icon: Build,
    },
    {
        title: "Development and Testing",
        description: "Our developers transform designs into functional products. We focus on responsive, scalable development and rigorous testing for quality.",
        icon: Code,
    },
    {
        title: "Product Launch and Support",
        description: "After extensive testing, we launch your product with full support. We ensure everything runs smoothly and provide post-launch assistance.",
        icon: Launch,
    },
];

const WorkProcess = () => {
    const { t } = useTranslation();
    return (
        <div className="my-10 md:my-28 relative">
            <div className="container">
                <div className="mb-5 sm:mb-8 md:mb-16 flex items-center justify-between">
                    <h2 className="text-2xl sm:text-3xl md:text-6xl md:leading-[72px] font-extrabold max-w-[700px] sm:uppercase">
                        {t("Our Work Process")}
                    </h2>
                </div>
                <WorkProcessCard data={workProcessData} />
            </div>
        </div>
    );
}

export default WorkProcess;
