'use client'

import Image from 'next/image';
import '../globals.css';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
// import { useRouter } from 'next/router';

const ActiveBall = ({ isActive, number }: { isActive: boolean, number: number }) => {
  return isActive ? (
    <div className='flex items-center justify-center h-10 min-w-10 rounded-full bg-[#2C87F5]/80 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.25)]'>
      <p className='text-[whitesmoke] text-[20px] font-bold'>{number}</p>
    </div>
  ) : (
    <div className='flex items-center justify-center h-10 min-w-10 rounded-full border-[2px] border-[#d1d1d1]'>
      <p className='text-[#d1d1d1] text-[20px] font-bold'>{number}</p>
    </div>
  );
};

const Line = ({ isActive }: { isActive: boolean }) => {
  return (
    <div
      className="w-full h-[3px]"
      style={{
        borderBottom: '3px solid',
        borderBottomColor: isActive ? 'rgba(44,135,245,0.8)' : '#d1d1d1'
      }}
    />
  );
}

const States = ({ state }: { state: number }) => {
  return (
    <div className='flex items-center px-10 w-full justify-between'>
      <ActiveBall isActive={state >= 1} number={1}/>
      <Line isActive={state >= 2}/>
      <ActiveBall isActive={state >= 2} number={2}/>
      <Line isActive={state >= 3}/>
      <ActiveBall isActive={state >= 3} number={3}/>
    </div>
  );
};

const TextInput = ({ label, type }: { label: string, type: string }) => {
  return (
    <div className='flex flex-col justify-center w-full'>
      <p className='text-[#818181] text-base'>{label}</p>
      <input type={type} className='border-b-[2px] border-[#818181] text-black text-[20px] outline-0 focus:outline-0 focus:border-[var(--blue-primary)] z-0'/>
    </div>
  );
}

const InputState1 = ({ passHidden, setPassHidden }: { passHidden: boolean, setPassHidden: (v: boolean) => void }) => {
  return (
    <div className='flex flex-col gap-10 w-full'>
      <TextInput label='Meno a priezvisko' type='text'/>
      <TextInput label='Email' type='email'/>
      <TextInput label='Telefonne cislo' type='text'/>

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
  );
};

const InputState2 = () => {
  return (
    <div className='flex flex-col gap-10 w-full'>
      <div className='flex flex-col justify-center w-full'>
        <p className='text-[#818181] text-base'>Povolanie</p>
        <select name="humanType" id="humanType" className='border-b-[2px] border-[#818181] text-black text-[20px] focus:outline-0 focus:border-[var(--blue-primary)]'>
          <option value="student">Student</option>
          <option value="teacher">Ucitel</option>
          <option value="senior">Dochodca</option>
          <option value="busy">Zamestnanec</option>
          <option value="no-busy">Nezamestnany</option>
        </select>
      </div>

      <TextInput label='Datum narodenia' type='date'/>
      <TextInput label='Adresa bydliska' type='text'/>
    </div>
  );
};

const InputState3 = () => {
  const [checks, setChecks] = useState({1: false, 2: false, 3: false});
  return (
    <div className='flex flex-col gap-[25px] w-full'>
      <div className='flex flex-col w-full gap-2.5'>
        <p className='text-base text-[#818181] font-bold'>Povinne</p>
        <div className='flex w-full gap-2.5'>
          <input type="checkbox" checked={checks[1]} className="size-5 p-1" onChange={() => setChecks({...checks, 1: !checks[1]})}/>
          <p className={`text-base text-${checks[1] ? 'black' : '[#818181]'}`}>Suhlasim zo vsetkymi <Link className={`underline text-${checks[1] ? '[#2C87F5]' : '[#818181]'} font-bold`} href="https://povazska-bystrica.sk">podmienkami pouzivania</Link></p>
        </div>
      </div>

      <div className='flex flex-col w-full gap-2.5'>
        <p className='text-base text-[#818181] font-bold'>Volitelne</p>
        <div className='flex w-full gap-2.5'>
          <input type="checkbox" checked={checks[2]} className="size-5 p-1" onChange={() => setChecks({...checks, 2: !checks[2]})}/>
          <p className={`text-base text-${checks[2] ? 'black' : '[#818181]'}`}>Povolujem zasielanie notifikácií o pripravovaných výzvach</p>
        </div>
        <div className='flex w-full gap-2.5'>
          <input type="checkbox" checked={checks[3]} className="size-5 p-1" onChange={() => setChecks({...checks, 3: !checks[3]})}/>
          <p className={`text-base text-${checks[3] ? 'black' : '[#818181]'}`}>Udelujem povolenie na telefonické kontaktovanie v prípade ak to bude relevantné pre typ plánovanej výzvy</p>
        </div>
      </div>
    </div>
  );
};

export default function Register() {
  const [passHidden, setPassHidden] = useState(true);
  const [state, setState] = useState(1);
  const router = useRouter();

  const updateState = (newState: number) => {
    if (newState > 0 && newState < 4) {
      setState(newState);
    }
    
    router.push('/home');
  }

  return (
    <div className='flex items-end justify-center text-2xl min-h-screen bg-[url("/background.png")] '>
      <div className="bg-[whitesmoke] flex-col rounded-[40px_40px_0_0] h-[713px] w-full flex items-center justify-start py-[30px] px-[35px] gap-[30px] relative">
        <Image src="/clouds-register.svg" className='absolute top-[56px] w-full select-none z-auto' width={10} height={10} alt='clouds'/>
        <div className='flex flex-col gap-[10px] w-full items-center'>
          <h1 className='font-bold text-[32px] text-[var(--blue-primary)]'>Vytvorte si účet</h1>
          <States state={state}/>
        </div>

        <div className='flex flex-col gap-10 w-full h-full justify-between z-0'>
          {state == 1 && <InputState1 passHidden={passHidden} setPassHidden={setPassHidden}/>}
          {state == 2 && <InputState2/>}
          {state == 3 && <InputState3/>}

          <div className='flex flex-col justify-center items-center w-full gap-5'>
            <div onClick={() => updateState(state + 1)} className='flex justify-center items-center bg-[var(--blue-primary)] rounded-[30px] text-center text-[whitesmoke] text-[20px] cursor-pointer font-bold w-full py-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]'>
              {state < 3 && <p>Dalej</p>}
              {state == 3 && <p>Podtvrdiť</p>}
            </div>
            <p className='text-[12px] text-[#8e8e8e]'>Už máte účet? <Link href="/" className='text-[var(--blue-primary)] font-bold'>Prihláste sa</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
