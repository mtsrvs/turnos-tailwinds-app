import Image from "next/image";

export default function EventCard({ 
  image = "/face.jpg", 
  name = "Event Name", 
  date = "Event Date", 
  description = "Event Description", 
  details = "Event Details..."
}) {
  return (
    <div className="max-w-md bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
      <div className="flex items-center p-8 gap-4">

        {/* Imagen */}
        <div className="relative w-24 h-24 flex-shrink-0">
          <Image
            src={image}
            alt={name}
            fill
            className="rounded-lg shadow-md object-cover"
          />
        </div>

        {/* Texto */}
        <div>
          <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
            {name}
          </div>
          <p className="block mt-1 text-lg leading-tight font-medium text-black">
            {date}
          </p>
          <p className="mt-2 text-gray-500">{description}</p>
          <p className="mt-2 text-gray-500">{details}</p>
        </div>

      </div>
    </div>
  );
}
