import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import LogoImage from '../../assets/logo-white.png'
import { Button } from "../ui/button";

const Footer = () => {
    const { t } = useTranslation();
    return (
        <footer className="bg-background-dark pt-10 md:pt-28 pb-[58px] md:pb-0">
            <div className="container">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <h2 className="text-xl sm:text-3xl md:text-5xl md:leading-[60px] text-center md:text-start font-bold sm:font-extrabold text-white sm:uppercase lg:w-3/5">
                        {t("A friendly web design and branding agency in nashville.")}
                    </h2>
                    <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
                        <Link 
                            to="/"
                            className="col-span-2"
                        >
                            <Button
                                className="md:text-xl w-full text-center font-semibold hover:bg-white hover:text-primary"
                                size="lg"
                            >
                                {t("Contact Us")}
                            </Button>
                        </Link>
                        <Link 
                            to="/"
                            className="lg:w-[200px] w-full"
                        >
                            <Button
                                className="md:text-xl w-full text-center font-semibold bg-black text-white hover:bg-white hover:text-primary"
                                size="lg"
                            >
                                {t("Facebook")}
                            </Button>
                        </Link>
                        <Link 
                            to="/"
                            className="lg:w-[200px] w-full"
                        >
                            <Button
                                className="md:text-xl w-full text-center font-semibold bg-black text-white hover:bg-white hover:text-primary"
                                size="lg"
                            >
                                {t("Instagram")}
                            </Button>
                        </Link>
                        <Link 
                            to="/"
                            className="lg:w-[200px] w-full"
                        >
                            <Button
                                className="md:text-xl w-full text-center font-semibold bg-black text-white hover:bg-white hover:text-primary"
                                size="lg"
                            >
                                {t("Twitter")}
                            </Button>
                        </Link>
                        <Link 
                            to="/"
                            className="lg:w-[200px] w-full"
                        >
                            <Button
                                className="md:text-xl w-full text-center font-semibold bg-black text-white hover:bg-white hover:text-primary"
                                size="lg"
                            >
                                {t("LinkedIn")}
                            </Button>
                        </Link>
                    </div>
                </div>
                <Link to="/" className="flex my-10 md:my-20">
                    <img className="w-full sm:h-[250px] object-contain object-center" src={LogoImage} alt="logo-image" />
                </Link>
            </div>
            <div className="mt-10 md:mt-28 py-3 md:py-6 border-t-[1px] border-muted">
                <div className="container">
                    <div className="flex flex-col md:flex-row md:text-start text-center items-center justify-between gap-3">
                        <p className="text-base md:text-lg font-normal text-white">
                            {t("Huruf Copyright © 2023. All right reserved.")}
                        </p>
                        <div className="flex items-center gap-6">
                            <Link to="/" className="text-base md:text-lg font-normal text-white hover:text-primary">{t("Privacy Policy")}</Link>
                            <Link to="/" className="text-base md:text-lg font-normal text-white hover:text-primary">{t("Terms & Conditions")}</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
