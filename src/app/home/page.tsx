'use client';

import React from 'react';
import Menubar from '../components/menubar';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const Button = ({ text, icon, link }: { link?: string, text: string, icon: string }) => {
  const router = useRouter();
  return (
    <div onClick={() => link ? router.push(link) : null} className='flex justify-center gap-[10px] items-center bg-[var(--blue-primary)] rounded-[30px] text-center text-[whitesmoke] text-[24px] cursor-pointer font-bold w-full py-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]'>
      <p>{text}</p>
      <Image src={icon} width={30} height={30} alt={icon}/>
    </div>
  );
};

const Home = () => {
  return (
    <div className='flex min-h-screen flex-col justify-between bg-[url("/back-main.png")] bg-cover pt-[210px]'>
      <h1 className='text-[whitesmoke] text-[32px] font-bold text-center'>Vitajte v<br/><span className='text-red-600'>Považskej Bystrici</span></h1>
      
      <div className='flex flex-col gap-[52px]'>
        <div className='flex flex-col items-center justify-center px-[35px] gap-5'>
          <Button link="/topPeople" text='Najaktívnejší ľudia' icon='/top-people.svg'/>
          <Button link="/topTeams" text='Najlepšie tímy' icon='/top-groups.svg'/>
          <Button text='Čítačka' icon='/scanner.svg'/>
        </div>
        <Menubar />
      </div>
    </div>
  );
}

export default Home;
