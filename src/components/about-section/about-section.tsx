import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';

import logoImg1 from '../../assets/client-logo-1.png';
import logoImg2 from '../../assets/client-logo-2.png';
import logoImg3 from '../../assets/client-logo-4.png';
import logoImg4 from '../../assets/client-logo-6.png';
import AboutImage from '../../assets/about-img.png';
import AboutImage2 from '../../assets/about-img2.png';
import { motion } from "framer-motion";

const logoImages = [
    logoImg1,
    logoImg2,
    logoImg3,
    logoImg4,
    logoImg1,
    logoImg2,
];

const AboutSection = () => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl';
    return (
        <>
            <div className="relative md:py-28 py-10">
                <div className="container xl:px-[150px]">
                    <motion.h2
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5, type: 'spring', stiffness: 50 }}
                        className="text-2xl sm:text-3xl md:text-6xl font-extrabold sm:uppercase mb-5 sm:mb-8 md:mb-16"
                    >
                        {t("Innovative & Secure Solutions")} 
                    </motion.h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="relative pb-10 2xl:pe-40 lg:pe-10 md:pe-40">
                            <motion.img
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.4, duration: 0.5, type: 'spring', stiffness: 50 }}
                                className="w-full max-h-[250px] sm:max-h-full h-full object-cover object-center rounded-md"
                                src={AboutImage}
                                alt="about-image"
                            />
                            <motion.img
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.5, duration: 0.5, type: 'spring', stiffness: 50 }}
                                className="absolute end-0 bottom-0 w-[170px] sm:w-[300px] object-cover object-center z-10 border-[4px] border-white rounded-md"
                                src={AboutImage2}
                                alt="about-image"
                            />
                        </div>
                        <div className="lg:ps-[50px] xl:ps-[100px] flex flex-col justify-between">
                            <motion.span
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 0.05 }}
                                transition={{ delay: 0.4, duration: 0.5, type: 'spring', stiffness: 50 }}
                                className="text-black dark:text-background-dark opacity-5 dark:!opacity-100 text-[50px] sm:text-[70px] md:text-[100px] xl:text-[128px] leading-[100%] font-extrabold uppercase"
                            >
                                {t("Huruf Tech")}
                            </motion.span>
                            <div>
                                <motion.p
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.6, duration: 0.5, type: 'spring', stiffness: 50 }}
                                    className="text-base md:text-lg font-normal text-muted dark:text-white md:mt-6 mt-4 md:mb-10 mb-6"
                                >
                                    {t("HURUF Solutions is a technology company that offers innovative and secure business solutions, including process optimization, data security, and customized IT services.")}
                                </motion.p>
                                <motion.div
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.8, duration: 0.5, type: 'spring', stiffness: 50 }}
                                    className="flex"
                                >
                                    <Button size="lg">
                                        {t("Read More")}
                                        {isRtl ? (
                                            <ArrowBackOutlinedIcon className='!w-[24px] !h-[24px]' />
                                        ) : (
                                            <ArrowForwardOutlinedIcon className='!w-[24px] !h-[24px]' />
                                        )}
                                    </Button>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-background py-10">
                <div className="container">
                    <div className="sm:flex grid grid-cols-2 items-center lg:flex-nowrap flex-wrap justify-center gap-5 sm:gap-10">
                        {logoImages.map((item, index) => (
                            <Link
                                to=""
                                key={index}
                                className="flex items-center justify-center h-[60px] sm:h-[80px] p-3 sm:p-5 group"
                            >
                                <img
                                    className="w-full h-full object-contain object-center scale-100 duration-300 group-hover:scale-110"
                                    src={item}
                                    alt={`Logo-img ${index + 1}`}
                                />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default AboutSection;
