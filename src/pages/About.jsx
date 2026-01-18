import Image from "../components/Image"
import Footer from "../components/Footer"
import AboutText from "../components/AboutText"
import AboutExpl from "../components/AboutExpl"

const About = () => {
  const items=[
    {
      title:"Trip Advisor",
      description:"Best Steak House Prague"
    },
    {
      title:"Michelin Guide",
      description:"Best Steak House Prague"
    },
    {
      title:"Star Dining",
      description:"Best Steak House Prague"
    },
  ]
  return (
    <div className="flex flex-wrap h-[230vh] md:h-screen max-w-screen pt-3 bg-[#0A0B0A] justify-evenly items-start ">
      <Image image="/quitchen/images/aboutbackground.jpg" text="About" />
      <div className="w-full md:w-[47%]  h-[130vh] md:h-full">
        <div className="w-full h-[89%] flex flex-col justify-between">
          <AboutText image="/quitchen/images/aboutimg1.jpg" title="Sushi Artistry Redefined" description="Where culinary craftsmanship meets modern elegance. Indulge in the finest sushi, expertly curated to elevate your dining experience."/>
          <AboutExpl items={items}/>
          <AboutText image="/quitchen/images/aboutimg2.jpg" title="OUR STORY" reverse={true} description="Founded with a passion for culinary excellence, Qitchen's journey began in the heart of Prague. Over years, it evolved into a haven for sushi enthusiasts, celebrated for its artful mastery and devotion to redefining gastronomy."/>
        </div>
        <Footer word1="By Pawel Gola" word2="Licensing" word3="Styleguide"/>
      </div>
    </div>
  )
}

export default About
