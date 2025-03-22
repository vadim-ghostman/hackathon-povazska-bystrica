'use client'

import Image from 'next/image';
import '../globals.css';
import { useState } from 'react';
import Link from 'next/link';

export default function Register() {
  const [passHidden, setPassHidden] = useState(true);

  return (
    <div className='flex items-end justify-center text-2xl min-h-screen bg-[url("/background.png")]'>
      <div className="bg-[whitesmoke] flex-col rounded-[40px_40px_0_0] h-[713px] w-full flex items-center justify-start py-[30px] px-[35px] gap-10 relative">
        <Image src="/clouds-register.svg" className='absolute top-[120px] w-full select-none z-auto' width={10} height={10} alt='clouds'/>
        <h1 className='font-bold text-[32px] text-[var(--blue-primary)]'>Vytvorte si účet</h1>

        <div className='flex flex-col gap-10 w-full h-full justify-between z-0'>
          <div className='flex flex-col gap-10 w-full'>
            <div className='flex flex-col justify-center w-full'>
              <p className='text-[#818181] text-base'>Meno a priezvisko</p>
              <input type='email' className='border-b-[2px] border-[#818181] text-black text-[20px] outline-0 focus:outline-0 focus:border-[var(--blue-primary)] z-0'/>
            </div>

            <div className='flex flex-col justify-center w-full'>
              <p className='text-[#818181] text-base'>Email</p>
              <input type='email' className='border-b-[2px] border-[#818181] text-black text-[20px] outline-0 focus:outline-0 focus:border-[var(--blue-primary)] z-0'/>
            </div>

            <div className='flex flex-col justify-center w-full'>
              <p className='text-[#818181] text-base'>Telefonne cislo</p>
              <input type='email' className='border-b-[2px] border-[#818181] text-black text-[20px] outline-0 focus:outline-0 focus:border-[var(--blue-primary)] z-0'/>
            </div>

            <div className='flex flex-col justify-center w-full'>
              <p className='text-[#818181] text-base'>Heslo</p>
              <div className='border-b-[2px] border-[#818181] text-black text-[20px] focus-within:border-[var(--blue-primary)] flex justify-between w-full gap-3'>
                <input type={passHidden ? 'password' : 'text'} className='outline-0 focus:outline-0 w-full'/>
                {passHidden
                  ? <Image src='/eye.svg' width={24} height={24} alt='eye' onClick={() => setPassHidden(false)}/>
                  : <Image src='/eye-off.svg' width={24} height={24} alt='eye-off' onClick={() => setPassHidden(true)}/>}
              </div>
            </div>
          </div>

          <div className='flex flex-col justify-center items-center w-full gap-5'>
            <div className='flex justify-center items-center bg-[var(--blue-primary)] rounded-[30px] text-center text-[whitesmoke] text-[20px] cursor-pointer font-bold w-full py-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]'>
              <p>Dalej</p>
            </div>
            <p className='text-[12px] text-[#8e8e8e]'>Už máte účet? <Link href="/" className='text-[var(--blue-primary)] font-bold'>Prihláste sa</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
