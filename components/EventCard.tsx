import Link from "next/link"

interface Props{
    title:String,
    image:String,
}
const EventCard = ({title,image}:Props) => {
  return (
    <Link href={`/events`} className="w-[33%]shrink-0">
        <img className="rounded" src={image as string} alt={title as string} width={410} height={300}/>
        <p>{title}</p>
    </Link>
  )
}

export default EventCard
