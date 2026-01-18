import Footer from "../components/Footer"
import Image from "../components/Image"
import MenuItems from "../components/MenuItems"

const Menu = () => {
    const maki=[
        {
            img:"/quitchen/images/maki1.jpg",
            name:"Spicy Tuna Maki",
            price:5,
            description:"A tantalizing blend of spicy tuna, cucumber, and avocado, harmoniously rolled in nori and seasoned rice."
        },
        {
            img:"/quitchen/images/maki2.jpg",
            name:"Mango Maki",
            price:5,
            description:"Tempura-fried shrimp, cucumber, and cream cheese embrace a center of fresh avocado, delivering a satisfying contrast of textures."
        },
        {
            img:"/quitchen/images/maki3.jpg",
            name:"Salmon Maki",
            price:5,
            description:"Shiitake mushrooms, avocado, and pickled daikon radish nestle within a roll of seasoned rice, coated with nutty sesame seeds."
        },
        {
            img:"/quitchen/images/maki4.jpg",
            name:"Tuna Maki",
            price:5,
            description:"A vibrant assortment of julienned carrots, bell peppers, and cucumber, tightly encased in a nori-wrapped rice roll."
        },
    ]
    const special=[
        {
            img:"/quitchen/images/sochi1.jpg",
            name:"Sunrise Bliss",
            price:16,
            description:"A delicate combination of fresh salmon, cream cheese, and asparagus, rolled in orange-hued tobiko for a burst of sunrise-inspired flavors."
        },
        {
            img:"/quitchen/images/sochi2.jpg",
            name:"Mango Tango Fusion",
            price:16,
            description:"Tempura shrimp, cucumber, and avocado dance alongside sweet mango slices, drizzled with a tangy mango sauce."
        },
        {
            img:"/quitchen/images/sochi3.jpg",
            name:"Truffle Indulgence",
            price:16,
            description:"Decadent slices of black truffle grace a roll of succulent wagyu beef, cucumber, and microgreens, culminating in an exquisite umami symphony."
        },
        {
            img:"/quitchen/images/sochi4.jpg",
            name:"Pacific Firecracker",
            price:16,
            description:"Spicy crab salad, tempura shrimp, and jalapeño peppers combine in a fiery ensemble, accented with a chili-infused aioli."
        },
        {
            img:"/quitchen/images/sochi5.jpg",
            name:"Eternal Eel Enchantment",
            price:16,
            description:"An enchanting blend of eel tempura, foie gras, and cucumber, elegantly layered with truffle oil and gold leaf for a touch of opulence."
        },
    ]
    const uramaki=[
        {
            img:"/quitchen/images/uramaki1.jpg",
            name:"Volcano Delight",
            price:12,
            description:"Creamy crab salad, avocado, and cucumber rolled inside, topped with spicy tuna and drizzled with fiery sriracha sauce."
        },
        {
            img:"/quitchen/images/uramaki2.jpg",
            name:"Rainbow Fusion",
            price:12,
            description:"A colorful blend of fresh tuna, salmon, yellowtail, and avocado, enveloping a core of cucumber and crab stick."
        },
        {
            img:"/quitchen/images/uramaki3.jpg",
            name:"Dragon Elegance",
            price:12,
            description:"Grilled eel and avocado nestled within the roll, draped with slices of ripe avocado resembling dragon scales."
        },
        {
            img:"/quitchen/images/uramaki4.jpg",
            name:"Sunset Serenity",
            price:12,
            description:"Tempura shrimp, cucumber, and spicy mayo embraced by a roll of soy paper, crowned with slices of creamy mango."
        },
        {
            img:"/quitchen/images/uramaki5.jpg",
            name:"Mystic Garden",
            price:12,
            description:"Shiitake mushrooms, asparagus, and cucumber intermingle with crispy tempura bits, blanketed by a layer of sesame seeds."
        },
        {
            img:"/quitchen/images/uramaki6.jpg",
            name:"Ocean Breeze",
            price:12,
            description:"A medley of fresh shrimp, crab stick, and avocado, laced with a gentle touch of zesty yuzu-infused tobiko."
        },
        {
            img:"/quitchen/images/uramaki7.jpg",
            name:"Tokyo Blossom",
            price:12,
            description:"Delicate pink soy paper envelopes a blend of tuna, crab stick, and cucumber, embellished with edible flower petals."
        },
    ]
  return (
    <div className="flex flex-wrap max-w-screen pt-3 bg-[#0A0B0A] justify-evenly items-start ">
      <Image image="/quitchen/images/menu.jpg" text="Menu"/>
      <div className="w-full md:w-[47%]">
      <div className="w-full  border border-[#EFE7D226] rounded-3xl ">
        <MenuItems title="MAKI" items={maki}/>
        <MenuItems title="URAMAKI" items={uramaki}/>
        <MenuItems title="Special Rolls" items={special}/>
      </div>
      <Footer word1="By Pawel Gola" word2="Licensing" word3="Styleguide"/>
      </div>
    </div>
  )
}

export default Menu
