import Image from 'next/image';
import React from 'react';

const Menubar = () => {
  return (
    <div className='flex w-full gap-2.5 px-5 py-[5px] bg-[whitesmoke] items-center justify-between'>
      <div className='h-[50px] flex items-center justify-center w-full'>
        <Image className='size-[36px]' src='/events.svg' alt='events' width={36} height={36}/>
      </div>

      <div className='h-[50px] flex items-center justify-center w-full'>
        <Image className='size-[36px]' src='/map.svg' alt='map' width={36} height={36}/>
      </div>

      <div className='h-[50px] flex items-center justify-center w-full'>
        <Image className='size-[36px]' src='/profile.svg' alt='profile' width={36} height={36}/>
      </div>
    </div>
  );
}

export default Menubar;
