import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import { motion } from 'framer-motion';

import LogoImage from '../../assets/logo-white.png'
import HeroImage from '../../assets/hero-img.png'
import ShapeImage from '../../assets/shape-img.png'

const HeroSection = () => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl';
    return (
        <div
            className="relative py-10 md:pt-28 md:pb-32 overflow-hidden"
            style={{background: "linear-gradient(205.78deg, #E96104 13.93%, #833702 100%)"}}
        >
            <div
                className='absolute -bottom-[200px] -start-[200px] w-[500px] h-[500px] bg-white'
                style={{
                    filter: "blur(300px)"
                }}
            ></div>
            <div className='container relative z-10'>
                <div className='flex flex-col lg:flex-row items-center gap-10 lg:gap-0 justify-between'>
                    <div className='lg:w-3/5 xl:w-[55%] relative z-10'>
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.5, type: 'spring', stiffness: 50 }}
                            className="flex mb-5 sm:mb-10"
                        >
                            <Link to="/" className='flex'>
                                <img className='h-[70px] md:h-[100px] object-contain object-center' src={LogoImage} alt="logo-image" />
                            </Link>
                        </motion.div>
                        <motion.h1
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.5, type: 'spring', stiffness: 50 }}
                            className='text-2xl sm:text-4xl md:text-6xl sm:leading-[48px] md:leading-[72px] font-extrabold text-white sm:uppercase'
                        >
                            {t("Creating World Class")} <span className='text-primary-foreground'>{t("Digital Solutions")}</span>
                        </motion.h1>
                        <motion.p
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6, duration: 0.5, type: 'spring', stiffness: 50 }}
                            className='text-base md:text-xl font-normal md:mt-6 mt-2 md:mb-14 mb-8 text-white max-w-[600px]'
                        >
                            {t("Empowering ambitious brands with cutting-edge digital solutions that drive growth and create impactful, memorable experiences in the digital world.")}
                        </motion.p>
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.8, duration: 0.5, type: 'spring', stiffness: 50 }}
                            className="flex"
                        >
                            <Button className='bg-white text-black hover:text-white' size="lg">
                                {t("Explore All Work")}
                                {isRtl ? (
                                    <ArrowBackOutlinedIcon className='!w-[24px] !h-[24px]' />
                                ) : (
                                    <ArrowForwardOutlinedIcon className='!w-[24px] !h-[24px]' />
                                )}
                            </Button>
                        </motion.div>
                    </div>
                    <div className='lg:w-2/5 relative'>
                        <motion.div
                            initial={{ y: '100%', opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 50, damping: 10 }}
                            className="relative z-10"
                        >
                            <img className="w-full h-[400px] sm:h-[650px] object-contain" src={HeroImage} alt="hero-img" />
                        </motion.div>
                        <motion.div
                            initial={{ y: '-100%', opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 50, damping: 10, delay: 0.1 }}
                            className="absolute -top-16 sm:end-20 end-0"
                        >
                            <img className="w-[150px] sm:w-[200px] h-[150px] sm:h-[200px] object-contain opacity-40" src={ShapeImage} alt="shape-img" />
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HeroSection;
