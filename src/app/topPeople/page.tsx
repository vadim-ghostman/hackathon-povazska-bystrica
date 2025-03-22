'use client'

import Image from 'next/image';
import '../globals.css';
import { useRouter } from 'next/navigation';
import Menubar from '../components/menubar';

export default function TopPeople() {
  const router = useRouter();

  const people = [
    'Marek Pavlik',
    'Zuzana Balážová',
    'Andrea Černáková',
    'Janko Hrasko',
    'Adam Čistý',
    'Nina Dobroslavová',
    'Martin Zelený',
    'Tomáš Pracovitý',
    'Katarína Stromová',
    'Ján Veselý'
  ]

  return (
    <div className='flex flex-col items-center justify-end text-2xl min-h-screen bg-[url("/background.png")] pt-[100px]'>
      <div className='flex w-full px-[20px] mb-5'>
        <div onClick={() => router.push('/home')} className='size-[50px] bg-[whitesmoke] rounded-full flex items-center justify-center shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]'>
          <Image src='/arrow-back.svg' width={30} height={30} alt='search'/>
        </div>
      </div>
      <div className="bg-[whitesmoke] flex-col rounded-[40px_40px_0_0] h-[930px] w-full flex items-center justify-start py-[30px] px-[35px] gap-5 relative">
        <h1 className='font-bold text-[32px] text-[var(--blue-primary)] text-center'>Najlepší dobrovoľníci</h1>

        <div className='flex flex-col w-full h-full justify-between z-0'>
          {people.map((person, index) => (
            <div
              key={index}
              className='flex gap-[10px] p-[10px] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] rounded-[20px] items-center'
            >
              <div className='size-10 shrink-0 flex items-center justify-center'>
                <img src={`/${index+1}.png`} alt='profile'/>
              </div>
              <Image src={`/image-${index+1}.png`} width={45} height={45} alt='profile'/>
              <p className='text-24px'>{people[index]}</p>
            </div>
          ))}
        </div>
      </div>
      <div className='h-[50px] bg-[whitesmoke] w-full'/>
      <div className='fixed bottom-0 w-full'>
        <Menubar/>
      </div>
    </div>
  );
}
