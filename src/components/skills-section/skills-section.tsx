import { useTranslation } from "react-i18next";

import SkillsIcon1 from '../../assets/skill-img1.svg'
import SkillsIcon2 from '../../assets/skill-img2.svg'
import SkillsIcon3 from '../../assets/skill-img3.svg'
import SkillsIcon4 from '../../assets/skill-img4.svg'
import SkillsIcon5 from '../../assets/skill-img5.svg'
import SkillsIcon6 from '../../assets/skill-img6.svg'
import SkillsIcon7 from '../../assets/skill-img7.svg'
import SkillsIcon8 from '../../assets/skill-img8.svg'
import SkillsIcon9 from '../../assets/skill-img9.svg'
import SkillsIcon10 from '../../assets/skill-img10.svg'
import SkillsIcon11 from '../../assets/skill-img11.svg'
import SkillsIcon12 from '../../assets/skill-img12.svg'
import SkillsIcon13 from '../../assets/skill-img13.svg'
import SkillsIcon14 from '../../assets/skill-img14.svg'
import ShapeImage from '../../assets/shape-img.png'

const SkillData = [
    {
        image: SkillsIcon1,
    },
    {
        image: SkillsIcon2,
    },
    {
        image: SkillsIcon3,
    },
    {
        image: SkillsIcon4,
    },
    {
        image: SkillsIcon5,
    },
    {
        image: SkillsIcon6,
    },
    {
        image: SkillsIcon7,
    },
    {
        image: SkillsIcon8,
    },
    {
        image: SkillsIcon9,
    },
    {
        image: SkillsIcon10,
    },
    {
        image: SkillsIcon11,
    },
    {
        image: SkillsIcon12,
    },
    {
        image: SkillsIcon13,
    },
    {
        image: SkillsIcon14,
    },
]

const SkillsSection = () => {
    const { t } = useTranslation();
    return (
        <div className="relative my-10 md:my-28">
            <div className="container relative z-10">
                <div className="mb-5 sm:mb-8 md:mb-16 flex flex-col gap-3 sm:gap-6 max-w-[700px]">
                    <h2 className="text-2xl sm:text-3xl md:text-6xl font-extrabold sm:uppercase">
                        {t("Our Skills")}
                    </h2>
                    <p className="text-base md:text-lg font-normal text-muted">
                        {t("We work with the top most popular #frameworks and build the most powerful web & hybrid mobile apps. With the power of Rest #API’s our apps are completely upgradeable at a very low cost.")}
                    </p>
                </div>
                <div className="sm:flex grid grid-cols-2 items-center flex-wrap gap-5 sm:gap-6">
                    {SkillData.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-center sm:w-[160px] sm:h-[160px] h-[80px] bg-background dark:bg-background-dark rounded-md cursor-pointer group"
                        >
                            <img className="w-[40px] sm:w-[72px] h-[40px] sm:h-[72px] object-contain object-center duration-300 group-hover:scale-110" src={item.image} alt="skill-icon" />
                        </div>
                    ))}
                </div>
            </div>
            <img className='absolute top-0 md:-top-16 end-0 md:end-20 w-[200px] h-[200px] object-contain opacity-40' src={ShapeImage} alt="shape-img" />
        </div>
    );
}

export default SkillsSection;
