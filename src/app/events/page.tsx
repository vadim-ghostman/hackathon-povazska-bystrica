'use client'

import Image from 'next/image';
import '../globals.css';
import Link from 'next/link';
import Menubar from '../components/menubar';
import { useRouter } from 'next/navigation';

interface EventProps {
  title: string;
  date: string;
  location: string;
}

const Event = ({ event, image }: { event: EventProps, image: number }) => {
  const router = useRouter();

  const processEvent = () => {
    if (image != 1) return;

    router.push('/event');
  }
  
  return (
    <div onClick={processEvent} className={(image == 1 ? 'bg-amber-100 ' : '') + 'flex gap-[10px] pr-[10px] overflow-hidden items-stretch rounded-[15px] border border-[rgba(6,0,87,0.5)] h-[130px] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]'} >
      <Image src={`/event-${image}.png`} width={130} height={130} alt='event'/>
      <div className='flex flex-col justify-center gap-[3px]'>
        <h2 className='text-[20px] text-[var(--blue-primary)] font-bold'>{event.title}</h2>
        <p className='text-[12px] text-[#8e8e8e]'>{event.date}</p>
        <p className='text-[12px] text-[#8e8e8e] font-bold'>{event.location}</p>
      </div>
    </div>
  );
};

const Events = () => {
  const events = [
    {
      title: 'Upratovanie ihriska',
      date: '20. aprila, 15:00 - 18:30',
      location: 'Mestský park'
    },
    {
      title: 'Športová súťaž 2025',
      date: '13. aprila, 08:30 - 15:00',
      location: 'Základná Škola SNP 1484'
    },
    {
      title: 'Deň Zeme',
      date: '20. aprila, 15:00 - 17:30',
      location: 'Kino Mier'
    },
    {
      title: 'Výsadba v centre mesta',
      date: '19. aprila, 12:00 - 16:00',
      location: 'Aupark'
    },
    {
      title: 'Repriza vystavy súťažných...',
      date: '10. aprila, 16:00 - 19:00',
      location: 'Kino Mier'
    },
  ]
  return (
    <div className='flex flex-col items-center justify-end text-2xl min-h-screen bg-[url("/bg-dark.png")] pt-[120px]'>
      <div className='flex justify-between px-[35px] mb-[40px] w-full'>
        <div className='flex w-[120px] border-b-[2px] border-[whitesmoke] text-[20px] py-[3px] px-[10px] gap-[5px]'>
          <Image src='/search.svg' width={20} height={20} alt='search'/>
          <input type="text" className='text-[whitesmoke] placeholder:text-[#d1d1d1] outline-0 focus:outline-0 w-full' placeholder='Hľadať'/>
        </div>
        <div className='flex w-[90px] border-b-[2px] border-[whitesmoke] text-[20px] py-[3px] px-[10px] gap-[5px]'>
          <Image src='/filter.svg' width={20} height={20} alt='search'/>
          <p className='text-[whitesmoke] w-full'>Filter</p>
        </div>
      </div>
      <div className="bg-[whitesmoke] flex-col rounded-[40px_40px_0_0] min-h-[713px] w-full flex items-center justify-start py-[30px] px-[35px] gap-[25px]">
        <div className='flex flex-col gap-[20px]'>
          <h1 className='font-bold text-[32px] text-center text-[var(--blue-primary)]'>Podujatia</h1>
          <div className='flex flex-col gap-[30px] w-full'>
            {events.map((event, i) => (
              <div key={i}>
                <Event event={event} image={i + 1}/>
              </div>
            ))}
          </div>
        </div>
        <p className='text-[12px] text-[#8e8e8e] text-center'>Nenasiel si, čo hľadal?<br/><Link href="/" className='text-[var(--blue-primary)] font-bold'>Ponúkni aktivitu</Link></p>
      </div>
      <div className='h-[50px] bg-[whitesmoke] w-full'/>
      <div className='fixed bottom-0 w-full'>
        <Menubar selected={0} />
      </div>
    </div>
  );
}

export default Events;