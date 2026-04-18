import { useTranslation } from "react-i18next";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

import ShapeImage from '../../assets/shape-img.png'

const FaqSection = () => {
    const { t } = useTranslation();
    const faqItems = [
        { 
            question: "What services does your digital agency provide?",
            answer: "Our digital agency specializes in providing a wide range of services including website development, hybrid mobile application development, graphic design, search engine optimization (SEO), social media marketing, content creation, and digital strategy consulting."
        },
        { 
            question: "How much does it cost to develop a website or a mobile application?",
            answer: "The cost of developing a website or a mobile application can vary depending on various factors such as the complexity of the project, the features and functionalities required, design requirements, and the size of the project. We provide customized quotes based on your specific needs and requirements, so it's best to contact us for a detailed estimate."
        },
        { 
            question: "Can you help optimize our website for search engines?",
            answer: "Absolutely! We have a team of experienced SEO specialists who can help optimize your website to improve its visibility in search engine results. Our services include keyword research, on-page optimization, technical SEO, link building, and content optimization. We work closely with our clients to understand their goals and develop an effective SEO strategy tailored to their specific industry and target audience."
        },
        { 
            question: "Do you offer website maintenance and support services?",
            answer: "Yes, we offer website maintenance and support services to ensure that your website remains up-to-date, secure, and performs optimally. Our maintenance services include regular backups, software updates, security monitoring, and content updates as per your requirements. We offer flexible maintenance plans based on your needs, whether it's on an ad-hoc basis or a monthly retainer."
        },
        { 
            question: "How long does it take to develop a website or a mobile application?",
            answer: "The development timeline for a website or a mobile application depends on the scope and complexity of the project. Simple websites with basic functionality can be developed within a few weeks, while more complex projects may take several months. Factors such as the availability of content and resources, feedback and approval processes, and the number of revisions required can also impact the timeline. We work closely with our clients to set realistic project timelines and provide regular updates throughout the development process."
        }
    ];

    return (
        <div className="relative py-10 md:py-28 overflow-hidden">
            <div
                className='absolute -top-[200px] -start-[200px] w-[400px] h-[400px] bg-primary'
                style={{
                    filter: "blur(400px)"
                }}
            ></div>
            <div className="container relative z-10">
                <h2 className="text-2xl sm:text-3xl md:text-6xl md:leading-[72px] font-extrabold max-w-[700px] sm:uppercase mb-5 sm:mb-8 md:mb-16">
                    {t("Need Help? Find Your Answers Here")}
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    {faqItems.map((item, index) => (
                        <AccordionItem value={`item-${index + 1}`} key={index}>
                            <AccordionTrigger className="text-lg sm:text-2xl md:text-4xl capitalize">{t(item.question)}</AccordionTrigger>
                            <AccordionContent className="text-base sm:text-lg md:text-2xl">{t(item.answer)}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
            <img className='absolute md:top-16 -top-16 md:end-20 -end-16 w-[200px] h-[200px] object-contain opacity-40' src={ShapeImage} alt="shape-img" />
            <img className='absolute bottom-0 -start-20 w-[200px] h-[200px] object-contain opacity-40' src={ShapeImage} alt="shape-img" />
        </div>
    );
};

export default FaqSection;
