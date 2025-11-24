import Image from 'next/image';
import EventCard from '../../components/EventCard';

export default async function ClassesPage() {
  return (
    <>
        <div>CLASSES</div>

        <div className="space-y-4">
            <EventCard 
                name="Clase de React"
                date="Mañana 18:00"
                description="Aprendé componentes, hooks y layouts."
                details="Aprendé componentes, hooks y layouts."
            />
            <EventCard/>
            <EventCard/> 
            <EventCard/>
            <EventCard/>
            <EventCard/>
        </div>
    </>
  );
}