"use client"
import Image from "next/image";

const ExploreButton = () => {
  return (
    <button type="button" id="explore-btn" className="mt-7 block border-1 rounded-full px-3 py-2 mx-auto" onClick={()=>console.log("clicked exploreButton")}>
      <a href="#events">
        Explore Events
      </a>
    </button>
  )
}

export default ExploreButton
