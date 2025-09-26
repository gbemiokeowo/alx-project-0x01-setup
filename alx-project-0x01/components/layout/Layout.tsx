import React from 'react'
import Header from "./Header";
import Footer from "./Footer";

const Layout: React.FC = ({ children }) => {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      {/* <div>
        <div 
            className="w-[1608px] h-[481px] relative bg-zinc-100 rounded-3xl overflow-hidden">
            <img className="w-[1772.79px] h-[1182px] left-[-55px] top-[-503px] absolute" src="https://placehold.co/1773x1182" />
            <div className="w-[1608px] h-96 left-0 top-0 absolute"></div>
            <div className="w-[867px] left-[371px] top-[82px] absolute text-center justify-start text-white text-8xl font-semibold font-['Source_Sans_Pro'] leading-[99px] [text-shadow:_0px_4px_19px_rgb(0_0_0_/_0.25)]">Find your favorite place here!</div>
            <div className="left-[498px] top-[293px] absolute text-center justify-start text-white text-2xl font-medium font-['Quicksand'] [text-shadow:_0px_4px_7px_rgb(0_0_0_/_0.25)]">The best prices for over 2 million properties worldwide</div>
        </div>

        <div 
            className="inline-flex justify-start items-center gap-3.5">
            <div className="h-12 px-6 py-2.5 bg-teal-50 rounded-[30px] outline outline-[1.50px] outline-offset-[-1.50px] outline-teal-600 flex justify-center items-center gap-2.5 overflow-hidden">
            <div className="justify-start text-teal-600 text-lg font-semibold font-['Quicksand']">All</div>
            </div>

        <div 
            className="h-12 px-6 py-2.5 rounded-[30px] outline outline-[1.50px] outline-offset-[-1.50px] outline-gray-200 flex justify-center items-center gap-2.5 overflow-hidden">
            <div className="justify-start text-neutral-900 text-lg font-semibold font-['Quicksand']">Top Villa</div>
        </div>
        
        <div 
        className="h-12 px-6 py-2.5 rounded-[30px] outline outline-[1.50px] outline-offset-[-1.50px] outline-gray-200 flex justify-center items-center gap-2.5 overflow-hidden">
        <div className="justify-start text-neutral-900 text-lg font-semibold font-['Quicksand']">Free Reschedule</div>
        </div>

        <div 
        className="h-12 px-6 py-2.5 rounded-[30px] outline outline-[1.50px] outline-offset-[-1.50px] outline-gray-200 flex justify-center items-center gap-2.5 overflow-hidden">
            <div className="justify-start text-neutral-900 text-lg font-semibold font-['Quicksand']">Book Now, Pay later</div>
        </div>

        <div className="h-12 px-6 py-2.5 rounded-[30px] outline outline-[1.50px] outline-offset-[-1.50px] outline-gray-200 flex justify-center items-center gap-2.5 overflow-hidden">
             <div className="justify-start text-neutral-900 text-lg font-semibold font-['Quicksand']">Self CheckIn</div>
        </div>

        <div className="h-12 px-6 py-2.5 rounded-[30px] outline outline-[1.50px] outline-offset-[-1.50px] outline-gray-200 flex justify-center items-center gap-2.5 overflow-hidden">
            <div className="justify-start text-neutral-900 text-lg font-semibold font-['Quicksand']">Instant Book</div>
            </div>
        </div>

        <div className="w-[1607.23px] inline-flex justify-start items-start gap-8 flex-wrap content-start">
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl">
                <img className="w-96 h-64 left-[-1px] top-0 absolute rounded-2xl" src="https://placehold.co/380x255" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
                <div className="w-20 h-10 left-[-7px] top-[13px] absolute">
                    <div className="w-20 h-10 left-0 top-0 absolute bg-emerald-700"></div>
                    <div className="left-[25.80px] top-[8px] absolute justify-start text-white text-sm font-medium font-['Quicksand']">60% Off</div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Villa Arrecife Beach House</div>
                <div className="self-stretch justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Sidemen, Bali, Indonesia</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="w-40 h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">4</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">2</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">2-4</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$2,450</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 h-96 inline-flex flex-col justify-between items-start">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-[505.33px] left-[0.44px] top-[-85.67px] absolute" src="https://placehold.co/379x505" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Entire cabin </div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Nova Friburgo, Brazil</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="w-40 h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">1</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">1</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">3</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$62</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-72 left-[-0.12px] top-[-15px] absolute" src="https://placehold.co/379x284" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Earthen home </div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Santa Marta, Colombia</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="w-40 h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">4</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">2</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">6</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$386</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-64 left-[-1.42px] top-0 absolute" src="https://placehold.co/382x255" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Private room </div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Moeda, Brazil</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="w-40 h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">1</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">1</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">2</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$134</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-64 left-[-4px] top-[0.30px] absolute" src="https://placehold.co/383x255" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Gokce Gemile Estate</div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Kayaköy, Turkey</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">6</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">6</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">12</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="w-14 h-6 justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$980</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-72 left-[0.44px] top-[-11.96px] absolute" src="https://placehold.co/379x280" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Luxury 1000 sqm Villa...</div>
                <div className="self-stretch justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Marrakech, Morocco</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">6</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">6</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">12</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$1,430</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-64 left-[-1.17px] top-[0.30px] absolute" src="https://placehold.co/382x255" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Palais Hassoun Marrakech</div>
                <div className="self-stretch justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Marrakech, Morocco</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">13</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">13</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">26</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$3,450</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-64 left-[-2.16px] top-[0.30px] absolute" src="https://placehold.co/383x255" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Villa Lamp</div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Benahavis, Spain</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="w-40 h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">7</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">7</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">12</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$2,041</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-72 left-[-17.25px] top-[-12.40px] absolute" src="https://placehold.co/412x275" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Villa l 'Oui d' Or</div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Marrakech, Morocco</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">8</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">7</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">14</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$1,009</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-64 left-[-10.81px] top-[-6.40px] absolute" src="https://placehold.co/400x267" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Designer villa, pool not ...</div>
                <div className="self-stretch justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Marrakech, Morocco</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="w-40 h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">6</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">6</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">12</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$1,289</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-[516.89px] h-64 left-[-68.56px] top-[-0.40px] absolute" src="https://placehold.co/517x255" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Royal Zephyr - Marrakech</div>
                <div className="self-stretch justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Marrakesh, Morocco</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">6</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">7</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">12</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$1,692</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-64 left-[0.33px] top-[-2.07px] absolute" src="https://placehold.co/389x259" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Rïad Mayo & Bungalows</div>
                <div className="self-stretch justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Sidi Abdallah Ghiat, Morocco</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">21</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">18</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">16+</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$865</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-[673.78px] left-0 top-[-108.10px] absolute" src="https://placehold.co/379x674" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Casa de Carolina</div>
                <div className="self-stretch justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Playas de Vera, Spain</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="w-40 h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">1</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">1</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">4</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$215</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-64 left-[-1.81px] top-[-0.10px] absolute" src="https://placehold.co/382x255" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Happy Valley Villa, Tuni...</div>
                <div className="self-stretch justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Qaroun, Egypt</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="w-40 h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">7</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">3</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">8</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="w-14 h-6 justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$100</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-96 h-64 left-[-1.37px] top-[-0.10px] absolute" src="https://placehold.co/382x255" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Almyros Residence </div>
                <div className="self-stretch justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Lasithi, Greece</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="w-40 h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">6</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">4</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">10</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$747</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
    <div className="w-96 inline-flex flex-col justify-start items-start gap-4">
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="w-96 h-64 relative bg-gray-200 rounded-2xl overflow-hidden">
                <img className="w-[474.42px] h-64 left-[-47.88px] top-[-0.10px] absolute" src="https://placehold.co/474x255" />
                <div className="left-[163px] top-[231px] absolute inline-flex justify-start items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full"></div>
                </div>
            </div>
            <div className="inline-flex justify-start items-center gap-2.5">
                <div className="w-20 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Top Villa</div>
                </div>
                <div className="w-24 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Self CheckIn</div>
                </div>
                <div className="w-32 h-7 px-3.5 py-1.5 bg-stone-50 rounded-3xl flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">Free Reschedule</div>
                </div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-start">
            <div className="inline-flex flex-col justify-start items-start gap-[2.60px]">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">Villa White Stone mode...</div>
                <div className="self-stretch justify-start text-neutral-900 text-base font-medium font-['Quicksand']">Marrakech, Morocco</div>
            </div>
            <div className="flex justify-start items-center gap-1">
                <div className="w-5 h-5 bg-amber-400"></div>
                <div className="justify-start text-neutral-900 text-base font-medium font-['Quicksand']">4.76</div>
            </div>
        </div>
        <div className="self-stretch inline-flex justify-between items-center">
            <div className="w-40 h-9 px-5 py-2 rounded-3xl outline outline-[1.30px] outline-offset-[-1.30px] outline-gray-200 flex justify-center items-center gap-3 overflow-hidden">
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-5 h-5 relative overflow-hidden">
                        <div className="w-4 h-2 left-[1.23px] top-[8.65px] absolute bg-neutral-900"></div>
                        <div className="w-3.5 h-[5.10px] left-[3.09px] top-[3.09px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">7</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-1.5 left-[0.67px] top-[11.50px] absolute bg-neutral-900"></div>
                        <div className="w-4 h-2.5 left-0 top-0 absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">6</div>
                </div>
                <div className="flex justify-start items-center gap-1.5">
                    <div className="w-4 h-4 relative overflow-hidden">
                        <div className="w-4 h-3 left-[0.71px] top-[2.84px] absolute bg-neutral-900"></div>
                    </div>
                    <div className="justify-start text-neutral-900 text-xs font-medium font-['Quicksand']">12</div>
                </div>
            </div>
            <div className="flex justify-start items-end">
                <div className="justify-start text-neutral-900 text-xl font-semibold font-['Quicksand']">$1,798</div>
                <div className="justify-start text-neutral-900 text-sm font-semibold font-['Quicksand']">/n</div>
            </div>
        </div>
    </div>
</div>
    </div> */}
      <Footer />
        
    </>
  );
}

export default Layout;


