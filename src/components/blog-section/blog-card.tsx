import { Link } from "react-router-dom";

interface blogCardProps {
    link: string;
    image: string;
    blogTags: string[];
    title: string;
    description: string;
}

const BlogCard = ({link, image, blogTags, title, description}:blogCardProps) => {
    return (
        <div className="bg-white relative overflow-hidden dark:bg-background-dark rounded-3xl shadow-md border-b-4 border-primary group">
            <Link to={link} className="flex w-full h-[250px] rounded-3xl overflow-hidden">
                <img className="w-full h-full object-cover object-center duration-300 group-hover:scale-110" src={image} alt="blog image" />
            </Link>
            <div className="p-5 md:p-8 flex flex-col gap-3">
                <div className="flex items-center flex-wrap gap-2 mb-2">
                    {blogTags.map((tag, tagIndex) => (
                        <p
                            key={tagIndex}
                            className="flex items-center justify-center text-xs sm:text-sm h-6 sm:h-8 border-primary dark:border-white border-[1px] text-primary dark:text-white rounded-3xl py-1 px-3 duration-300 hover:bg-primary dark:hover:border-primary hover:text-white cursor-pointer"
                        >
                            {tag}
                        </p>
                    ))}
                </div>
                <h3
                    className="text-lg sm:text-2xl font-bold sm:uppercase line-clamp-2 break-all"
                    title={title}
                >
                    {title}
                </h3>
                <p className="text-base font-normal text-muted">
                    {description}
                </p>
            </div>
        </div>
    );
}

export default BlogCard;
