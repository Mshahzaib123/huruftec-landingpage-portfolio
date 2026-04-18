import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import BlogCard from "./blog-card";

import BlogImage from "../../assets/blog-img1.png"

const blogData = [
    {
        link: "",
        image: BlogImage,
        blogTags: [
            "UI/UX Design",
            "Web Design",
        ],
        title: "Best and Secure Way of Installing Apps",
        description: "We will share with you a few steps to unlock everything.",
    },
    {
        link: "",
        image: BlogImage,
        blogTags: [
            "UI/UX Design",
            "Web Design",
        ],
        title: "Best and Secure Way of Installing Apps",
        description: "We will share with you a few steps to unlock everything.",
    },
    {
        link: "",
        image: BlogImage,
        blogTags: [
            "UI/UX Design",
            "Web Design",
        ],
        title: "Best and Secure Way of Installing Apps",
        description: "We will share with you a few steps to unlock everything.",
    }
]

const BlogSection = () => {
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
        <div className="my-10 md:my-28">
            <div className="container">
                <div className="mb-5 sm:mb-8 md:mb-16 flex lg:flex-row flex-col items-start lg:items-center justify-between gap-5 md:gap-10">
                    <h2 className="text-2xl sm:text-3xl md:text-6xl md:leading-[72px] font-extrabold max-w-[700px] sm:uppercase">
                        {t("We Publish Awesome Content in Blog Posts")}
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
                <div className="grid grid-cols-3 gap-6">
                    {blogData.map((item, index) => (
                        <BlogCard
                            key={index}
                            link={item.link}
                            image={item.image}
                            blogTags={item.blogTags}
                            title={item.title}
                            description={item.description}
                        />
                    ))}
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

export default BlogSection;
