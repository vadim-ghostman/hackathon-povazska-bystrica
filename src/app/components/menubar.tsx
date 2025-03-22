'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';

const Menubar = ({ selected }: { selected?: number }) => {
  const router = useRouter();
  const buttons = [
    { link: '/events', icon: '/events.svg', text: 'Events' },
    { link: '#', icon: '/map.svg', text: 'Map' },
    { link: '/', icon: '/profile.svg', text: 'Profile' },
  ]

  return (
    <div className='flex w-full gap-2.5 px-5 py-[5px] bg-[whitesmoke] items-center justify-between'>
      {buttons.map((button, i) => (
        <div
          onClick={() => button.link != '#' ? router.push(button.link) : null}
          key={i}
          className={'h-[50px] cursor-pointer flex items-center justify-center w-full ' + (selected === i ? 'rounded-[10px] bg-[#dedede]' : '')}
        >
          <Image className='size-[36px]' src={button.icon} alt={button.text} width={36} height={36}/>
        </div>
      ))}
    </div>
  );
}

export default Menubar;
