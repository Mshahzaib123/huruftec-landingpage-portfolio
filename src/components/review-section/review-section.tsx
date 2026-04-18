import SliderComponent from "./slider-component";
import FormatQuoteOutlinedIcon from '@mui/icons-material/FormatQuoteOutlined';

import ProfileImage from '../../assets/profile-img.webp'

const Reviews = [
    {
        review: "Over the past several years, #Oridune has always delivered on time and on point with every project I have put forth. I am pleased to write this testimony to give back a little compared to the amount I have received. Thanks for your expertise and professionalism over the years.",
        profile: ProfileImage,
        name: "Christopher Jones",
        designation: "Founder of #The Lets Create"
    },
    {
        review: "Over the past several years, #Oridune has always delivered on time and on point with every project I have put forth. I am pleased to write this testimony to give back a little compared to the amount I have received. Thanks for your expertise and professionalism over the years.",
        profile: ProfileImage,
        name: "Christopher Jones",
        designation: "Founder of #The Lets Create"
    },
    {
        review: "Over the past several years, #Oridune has always delivered on time and on point with every project I have put forth. I am pleased to write this testimony to give back a little compared to the amount I have received. Thanks for your expertise and professionalism over the years.",
        profile: ProfileImage,
        name: "Christopher Jones",
        designation: "Founder of #The Lets Create"
    },
    {
        review: "Over the past several years, #Oridune has always delivered on time and on point with every project I have put forth. I am pleased to write this testimony to give back a little compared to the amount I have received. Thanks for your expertise and professionalism over the years.",
        profile: ProfileImage,
        name: "Christopher Jones",
        designation: "Founder of #The Lets Create"
    },
    {
        review: "Over the past several years, #Oridune has always delivered on time and on point with every project I have put forth. I am pleased to write this testimony to give back a little compared to the amount I have received. Thanks for your expertise and professionalism over the years.",
        profile: ProfileImage,
        name: "Christopher Jones",
        designation: "Founder of #The Lets Create"
    }
]

const ReviewSection = () => {
    return (
        <div
            className="relative py-10 md:py-28"
            style={{background: "linear-gradient(205.78deg, #E96104 13.93%, #833702 100%)"}}
        >
            <div className="container relative z-10">
                <SliderComponent data={Reviews} pagination={true} />
            </div>
            <div className="absolute top-5 sm:top-20 sm:end-20 end-5 rotate-12 opacity-25 flex">
                <FormatQuoteOutlinedIcon className="!w-[100px] !h-[100px] text-white"/>
            </div>
            <div className="absolute bottom-5 sm:bottom-20 sm:start-20 start-5 -rotate-[195deg] opacity-25 flex">
                <FormatQuoteOutlinedIcon className="!w-[100px] !h-[100px] text-white"/>
            </div>
        </div>
    );
}

export default ReviewSection;
