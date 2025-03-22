import Image from 'next/image';
import React from 'react';

const Menubar = ({ selected }: { selected?: number }) => {
  const buttons = [
    { icon: '/events.svg', text: 'Events' },
    { icon: '/map.svg', text: 'Map' },
    { icon: '/profile.svg', text: 'Profile' },
  ]

  return (
    <div className='flex w-full gap-2.5 px-5 py-[5px] bg-[whitesmoke] items-center justify-between'>
      {buttons.map((button, i) => (
        <div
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
