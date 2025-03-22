'use client'

import Image from 'next/image';
import '../globals.css';
import Link from 'next/link';
import Menubar from '../components/menubar';
import { useRouter } from 'next/navigation';

const Events = () => {
  const router = useRouter();
  return (
    <div className='flex flex-col items-center justify-end text-2xl min-h-screen bg-[url("/event-1-big.png")] pt-[150px]'>
      <div className='flex w-full px-[20px] mb-5'>
        <div onClick={() => router.push('/events')} className='size-[50px] bg-[whitesmoke] rounded-full flex items-center justify-center shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]'>
          <Image src='/arrow-back.svg' width={30} height={30} alt='search'/>
        </div>
      </div>
      <div className="bg-[whitesmoke] flex-col rounded-[40px_40px_0_0] min-h-[640px] w-full flex items-center py-[30px] px-[35px] gap-[15px] justify-between">
        <div className='flex flex-col gap-[10px] w-full'>
          <div className='flex flex-col gap-[10px] w-full'>
            <div className='flex gap-[20px] justify-between w-full items-center'>
              <h1 className='font-bold text-[28px] text-[var(--blue-primary)]'>Upratatovanie<br/>detského ihriska</h1>
              <div className='flex flex-col gap-[5px] justify-end text-base font-bold'>
                <p className='text-[#1DCC31] text-right'>12/15 volne</p>
                <p className='text-[goldenrod] text-right'>20 bodov</p>
              </div>
            </div>
            <p className='w-full text-left text-sm text-[#8e8e8e]'>20. aprila, 15:00 - 18:30</p>
          </div>
          <div className='flex flex-col w-full gap-[15px]'>
            <p className='text-base'>Pridajte sa k nám a pomôžte skrášliť detské ihrisko! Spoločne vyčistíme priestor, upravíme okolie a vytvoríme bezpečnejšie a krajšie miesto pre deti. Príďte s dobrou náladou — rukavice a náradie zabezpečíme. Spolu dokážeme veľa!</p>
            <div className='flex flex-col w-full gap-[5px]'>
              <h3 className='font-bold text-[20px]'>Pracovne prostriedky:</h3>
              <p className='text-base'>vrecia na odpadky, hrable, rukavice</p>
            </div>
            <div className='flex flex-col w-full gap-[5px]'>
              <h3 className='font-bold text-[20px]'>Spôsob overovania realizácie:</h3>
              <p className='text-base'>Video</p>
            </div>
          </div>
        </div>
        <div className='flex flex-col w-full items-center gap-[20px]'>
          <div className='flex gap-[10px] w-full'>
            <div className='flex justify-center items-center bg-[var(--blue-primary)] rounded-[30px] text-center text-[whitesmoke] text-[20px] cursor-pointer font-bold w-full py-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]'>
              <p>Prihlásiť sa</p>
            </div>
            <div className='flex justify-center items-center bg-[var(--blue-primary)] rounded-[30px] text-center text-[whitesmoke] text-[20px] cursor-pointer font-bold size-[60px] shrink-0 h-[60px] py-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]'>
              <Image src='/top-groups.svg' width={30} height={30} alt='group'/>
            </div>
          </div>
          <p className='text-[12px] text-[#8e8e8e]'>Mate otazky? <Link href="/eventContact" className='text-[var(--blue-primary)] font-bold'>Kontaktovať organizatora</Link></p>
        </div>
      </div>
      <div className='h-[50px] bg-[whitesmoke] w-full'/>
      <div className='fixed bottom-0 w-full'>
        <Menubar selected={0} />
      </div>
    </div>
  );
}

export default Events;