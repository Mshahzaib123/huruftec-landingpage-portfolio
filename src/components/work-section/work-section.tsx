import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import CallMadeOutlinedIcon from '@mui/icons-material/CallMadeOutlined';

import WorkImage from '../../assets/work-img1.png';
import WorkImage2 from '../../assets/work-img2.png';
import WorkBg from '../../assets/work-bg.png';

const Projects = [
    {
        title: "Solebase - Email Parser",
        tags: ["UI/UX Design", "Web Design", "Web Development"],
        image: WorkImage,
    },
    {
        title: "Project Alpha",
        tags: ["UI/UX Design", "Mobile App"],
        image: WorkImage2,
    },
    {
        title: "Project Beta",
        tags: ["Web Development", "API Integration"],
        image: WorkImage2,
    },
    {
        title: "Project Gamma",
        tags: ["Web Design", "E-commerce"],
        image: WorkImage,
    },
];

const WorkSection = () => {
    const { t } = useTranslation();
    const getGridSpan = (index: number): string => {
        if (index === 0 || index === 3) {
            return "col-span-1";
        }
        return "col-span-1";
    };
    return (
        <div className="py-10 md:py-28 bg-background dark:bg-transparent">
            <div className="container">
                <div className="mb-5 sm:mb-8 md:mb-16">
                    <h2 className="text-2xl sm:text-3xl md:text-6xl font-extrabold sm:uppercase">
                        {t("Our Latest Projects")}
                    </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    {Projects.map((project, index) => (
                        <div
                            key={index}
                            className={`relative overflow-hidden rounded-3xl h-[250px] sm:h-[300px] xl:h-[330px] 2xl:h-[400px] group px-10 pt-5 shadow-md ${getGridSpan(index)}`}
                            style={{
                                backgroundImage: `url(${WorkBg})`
                            }}
                        >
                            <img className="absolute start-[5%] -bottom-5 md:-bottom-10 w-[90%] h-full object-bottom" src={project.image} alt="work-image" />
                            <div
                                className="absolute w-full h-[70%] z-[2] bottom-0 left-0"
                                style={{
                                    background: "linear-gradient(180deg, rgba(233, 97, 4, 0) 61%, #833702 122.1%)"
                                }}
                            ></div>
                            <div
                                className="absolute flex items-end justify-start w-full h-full top-0 left-0 p-5 lg:p-8 bg-[#00000090] z-10 duration-500 opacity-0 group-hover:opacity-100"
                            >
                                <Link to="/"
                                    className="absolute top-2.5 sm:top-6 end-2.5 sm:end-6 lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 flex items-center justify-center w-9 sm:w-14 h-9 sm:h-14 bg-primary rounded-full"
                                >
                                    <CallMadeOutlinedIcon className="!w-[20px] sm:!w-[28px] !h-[20px] sm:!h-[28px] text-white"/>
                                </Link>
                                <div className="flex flex-col items-start gap-2 sm:gap-3">
                                    <h3 className="text-lg sm:text-2xl font-bold text-white sm:uppercase">
                                        {t(project.title)}
                                    </h3>
                                    <div className="flex items-center flex-wrap gap-2">
                                        {project.tags.map((tag, tagIndex) => (
                                            <p
                                                key={tagIndex}
                                                className="flex items-center justify-center text-xs sm:text-sm h-6 sm:h-8 border-white border-[1px] text-white rounded-3xl py-1 px-3 duration-300 hover:bg-primary hover:border-primary cursor-pointer"
                                            >
                                                {tag}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default WorkSection;
