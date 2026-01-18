
const Footer = ({word1,word2,word3}) => {
  return (
    <div className="w-full h-[6%]  border border-[#EFE7D226] rounded-3xl flex justify-center items-center text-[#EFE7D2] font-[Forum] my-5">
      <p>{word1}</p>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-5">
      <rect x="0.707107" y="5.65674" width="7" height="7" transform="rotate(-45 0.707107 5.65674)" stroke="#EFE7D2" stroke-opacity="0.15"/>
      </svg>
      <p>{word2}</p>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-5">
      <rect x="0.707107" y="5.65674" width="7" height="7" transform="rotate(-45 0.707107 5.65674)" stroke="#EFE7D2" stroke-opacity="0.15"/>
      </svg>
      <p>{word3}</p>


    </div>
  )
}

export default Footer
