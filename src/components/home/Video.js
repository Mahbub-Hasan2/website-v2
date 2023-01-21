import React from 'react';

const Video = () => {
    return (
        <div className='w-full bg-white relative overflow-hidden'>
            <img className='object-cover rounded-2xl' src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="" />

            <div className="w-full h-full absolute top-0 flex justify-center content-center">
                <div className="h-full w-full flex justify-center items-center">
                    <a
                        href="javascript:void(0)"
                        class="absolute z-40 flex h-20 w-20 items-center justify-center rounded-full bg-primary md:h-[100px] md:w-[100px]"
                    >
                        <span
                            class="absolute top-0 right-0 z-[-1] h-full w-full animate-ping rounded-full bg-primary bg-opacity-20 delay-300 duration-1000"
                        ></span>
                        <svg
                            width="23"
                            height="27"
                            viewBox="0 0 23 27"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M22.5 12.634C23.1667 13.0189 23.1667 13.9811 22.5 14.366L2.25 26.0574C1.58333 26.4423 0.750001 25.9611 0.750001 25.1913L0.750002 1.80866C0.750002 1.03886 1.58334 0.557731 2.25 0.942631L22.5 12.634Z"
                                fill="white"
                            />
                        </svg>
                    </a>
                </div>
            </div>
        </div >
    );
};

export default Video;