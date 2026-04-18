import { useTranslation } from "react-i18next";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Link } from "react-router-dom";

const ContactSection = () => {
    const { t } = useTranslation();
    return (
        <div className="mt-10 py-10 md:mt-28 md:py-28 bg-background dark:bg-background-dark border-b-[1px] border-b-border-dark">
            <div className="container">
                <div className="mb-5 sm:mb-8 md:mb-16 flex flex-col gap-3 sm:gap-6">
                    <h2 className="text-2xl sm:text-3xl md:text-6xl font-extrabold max-w-[700px] sm:uppercase">
                        {t("Let’s Start Working")}
                    </h2>
                    <p className="text-base md:text-lg font-normal text-muted">
                        {t("Get in touch with us for any inquiries, feedback, or collaboration opportunities.")}
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                    <div
                        className="bg-white relative overflow-hidden p-5 md:p-8 dark:bg-foreground-dark flex flex-col gap-4 sm:gap-6 rounded-3xl shadow-md"
                    >
                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg sm:text-2xl font-bold sm:uppercase">
                                {t("Send Us a Message")}
                            </h3>
                            <p className="text-base font-normal text-muted">
                                {t("Feel free to drop us a message, and we’ll get back to you shortly.")}
                            </p>
                        </div>
                        <form className="flex flex-col gap-6">
                            <Input
                                label="Your Name"
                                labelFor="name"
                                type="name"
                                placeholder="Name"
                            />
                            <Input
                                label="Your Email"
                                labelFor="email"
                                type="email"
                                placeholder="Email"
                            />
                            <Input
                                label="Company Name"
                                labelFor="company"
                                type="company"
                                placeholder="Company Name"
                            />
                            <Textarea
                                label="Your Message"
                                labelFor="message"
                                placeholder="Message"
                            />
                            <div className="flex mt-2">
                                <Button type="submit" wrapperStyles="w-1/2" className="h-[42px] w-full rounded-3xl">
                                    {t("Send Message")}
                                </Button>
                            </div>
                        </form>
                    </div>
                    <div
                        className="bg-white relative overflow-hidden p-5 md:p-8 dark:bg-foreground-dark flex flex-col gap-4 sm:gap-6 rounded-3xl shadow-md"
                    >
                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg sm:text-2xl font-bold sm:uppercase">
                                {t("Get in Touch")}
                            </h3>
                            <p className="text-base font-normal text-muted">
                                {t("Connect with us for any questions, collaborations, or support.")}
                            </p>
                        </div>
                        <div className="flex flex-col gap-6">
                            <Link to="mailto:huruftec@gmail.com" className="bg-background dark:bg-background-dark flex flex-col gap-2 p-5 md:p-8 rounded-3xl group">
                                <p className="text-base md:text-lg font-bold text-muted">
                                    {t("Email")}
                                </p>
                                <h3 className="text-base md:text-xl font-bold duration-300 group-hover:text-primary">
                                    {t("huruftec@gmail.com")}
                                </h3>
                            </Link>
                            <div className="bg-background dark:bg-background-dark flex flex-col gap-2 p-5 md:p-8 rounded-3xl group">
                                <p className="text-base md:text-lg font-bold text-muted">
                                    {t("Address")}
                                </p>
                                <h3 className="text-base md:text-xl font-bold duration-300 group-hover:text-primary">
                                    {t("779 • Cedarstone Drive • USA")}
                                </h3>
                            </div>
                            <Link to="tel:+49 419-510-4215" className="bg-background dark:bg-background-dark flex flex-col gap-2 p-5 md:p-8 rounded-3xl group">
                                <p className="text-base md:text-lg font-bold text-muted">
                                    {t("Phone")}
                                </p>
                                <h3 className="text-base md:text-xl font-bold duration-300 group-hover:text-primary">
                                    +49 419-510-4215
                                </h3>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ContactSection;
