import ExploreButton from "@/components/ExploreButton"
import EventCard from "@/components/EventCard"

const eventData = [
    {
      "title": "Mountain Adventure Summit",
      "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      "title": "Ocean Beach Festival",
      "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      "title": "City Music Concert",
      "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&fit=max&fm=jpg"
    },
    {
      "title": "Forest Hiking Retreat",
      "image":"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&fit=max&fm=jpg"
    }
]

const page = () => {
  return (
    <section>
      <h1 className="text-center">The Hub for Every Dev <br />Event You Can't Miss</h1>
      <p className="text-center mt-5">Hackathons, Meetups, and Conferrences, All in one place</p>
      <ExploreButton/>

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events flex flex-wrap gap-10">
          {
            eventData.map((event,index)=>{
              return(
                <EventCard key={index} image={event.image} title={event.title}/>
              )
            })
          }
        </ul>
      </div>
    </section>
  )
}

export default page
