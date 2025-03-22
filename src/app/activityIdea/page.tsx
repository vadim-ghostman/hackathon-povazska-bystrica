'use client'

import Image from 'next/image';
import '../globals.css';
import { useRouter } from 'next/navigation';
import Menubar from '../components/menubar';

export default function ActivityIdea() {
  const router = useRouter();

  return (
    <div className='flex flex-col items-center justify-end text-2xl min-h-screen bg-[url("/background.png")]'>
      <div className='flex w-full px-[20px] mb-5'>
        <div onClick={() => router.push('/events')} className='size-[50px] bg-[whitesmoke] rounded-full flex items-center justify-center shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]'>
          <Image src='/arrow-back.svg' width={30} height={30} alt='search'/>
        </div>
      </div>
      <div className="bg-[whitesmoke] flex-col rounded-[40px_40px_0_0] h-[500px] w-full flex items-center justify-start py-[30px] px-[35px] gap-5 relative">
        <h1 className='font-bold text-[32px] text-[var(--blue-primary)] text-center'>Máte nápad na aktivitu?</h1>

        <div className='flex flex-col w-full h-full justify-between z-0'>
          <div className='flex flex-col w-full gap-2'>
            <textarea className='text-[18px] min-h-[200px] w-full outline-0 max-h-[250px] focus:outline-0 shadow-[0_2px_4px_2px_rgba(0,0,0,0.25)] rounded-[10px] p-[15px]' name="comment" id="comment" placeholder='piste sem'></textarea>
            <div className='flex justify-end gap-[10px] items-center'>
              <p className='text-[14px] text-[#818181]'>55/350</p>
              <Image src='/camera.svg' className='cursor-pointer' width={24} height={24} alt='camera'/>
            </div>
          </div>

          <div className='flex flex-col justify-center items-center w-full gap-5'>
            <div onClick={() => router.push('/home')} className='flex justify-center items-center bg-[var(--blue-primary)] rounded-[30px] text-center text-[whitesmoke] text-[20px] cursor-pointer font-bold w-full py-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]'>
              <p>Odoslať</p>
            </div>
          </div>
        </div>
      </div>
      <Menubar selected={0}/>
    </div>
  );
}
