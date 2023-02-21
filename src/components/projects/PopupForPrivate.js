import React from 'react';
import { BsGithub } from "react-icons/bs";
import { AiOutlineWarning } from "react-icons/ai";


const PopupForPrivate = () => {
    const [showModal, setShowModal] = React.useState(false);

    return (
        <div className='w-full bg-white relative overflow-hidden rounded-2xl'>
            <div onClick={() => setShowModal(true)} className="cursor-pointer">
                <BsGithub className="hover:text-primary  border-r text-4xl bg-white p-1 rounded-full" />

            </div>
            <>
                {showModal ? (
                    <>
                        <div
                            className=" justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none"
                        >
                            <div className="relative w-full my-6 mx-auto max-w-3xl">
                                {/*content*/}
                                <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                                    {/*header*/}
                                    <div className="flex items-start justify-between p-5 border-b border-solid border-slate-200 rounded-t">
                                        <div className="h-full">
                                            <AiOutlineWarning className='p-1 mr-2 rounded-full bg-yellow-400 text-red-600 text-4xl' />
                                        </div>
                                        <div className="">
                                            <p className="text-xs">Respecting Client Confidentiality:</p>
                                            <h3 className="text-base font-semibold">
                                                A Note on Private Project Codes
                                            </h3>
                                        </div>
                                        <button
                                            className="p-1 ml-auto bg-transparent border-0 text-black opacity-100 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
                                            onClick={() => setShowModal(false)}
                                        >
                                            <span className="bg-transparent text-black opacity-100 h-6 w-6 text-2xl block outline-none focus:outline-none">
                                                ×
                                            </span>
                                        </button>
                                    </div>
                                    {/*body*/}
                                    <div onClick={() => setShowModal(true)} className="relative md:p-6 p-1 flex-auto">
                                        <button
                                            title='Close Modal'
                                            className="absolute -top-0 -right-14 bg-white pb-3 px-2 rounded-full border-2 ml-auto text-black opacity-100 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
                                            onClick={() => setShowModal(false)}
                                        >
                                            <span className="  text-black opacity-100 h-6 w-6 text-2xl block outline-none focus:outline-none">
                                                ×
                                            </span>
                                        </button>
                                        <div className="">
                                            <p className="">
                                                Please note that the codes for this project are private and cannot be shared publicly due to my client's agreement. However, I am happy to provide more details about my design process and showcase my design skills in other ways.
                                            </p>
                                        </div>
                                    </div>
                                    {/*footer*/}
                                    {/* <div className="flex items-center justify-end p-6 border-t border-solid border-slate-200 rounded-b">
                                        <button
                                            className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                            type="button"
                                            onClick={() => setShowModal(false)}
                                        >
                                            Close
                                        </button>
                                        <button
                                            className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                            type="button"
                                            onClick={() => setShowModal(false)}
                                        >
                                            Save Changes
                                        </button>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                        <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : null}
            </>
        </div >
    );
};

export default PopupForPrivate;