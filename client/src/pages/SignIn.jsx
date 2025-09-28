import { useContext, useState } from "react";
import { AppContext } from "../context/AppProvider";
import { useNavigate } from "react-router-dom";
import {XIcon} from 'lucide-react'

export default function PopupForm() {
    const {setOpenForm } = useContext(AppContext)
    console.log(setOpenForm);
    
    
    const navigate = useNavigate()

    return (
        <>
            <div className="flex justify-center items-center bg-gray-100">
                    <div className="fixed text-black inset-0 bg-black/50 bg-opacity-50 flex justify-center items-center z-50">
                        <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg relative">
                            <button
                                className="absolute top-3 cursor-pointer right-3 text-gray-600 hover:text-red-500"
                                onClick={() => setOpenForm(false)}
                            >
                                <XIcon/>
                            </button>

                            <h2 className="text-2xl font-semibold mb-4 text-center">
                                 Signup Form
                            </h2>
                            <form className="space-y-4" onClick={(e) => e.stopPropagation()}>
                                    <div>
                                        <label className="block mb-1 font-medium">Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                                            placeholder="Enter your name"
                                            required
                                        />
                                    </div>
                            

                                {/* Email Field */}
                                <div>
                                    <label className="block mb-1 font-medium">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>

                                {/* Password Field */}
                                <div>
                                    <label className="block mb-1 font-medium">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                                        placeholder="Enter your password"
                                        required
                                    />
                                </div>

                                        <div className="flex gap-2">
                                            <div className="w-1/2">
                                                <label className="block mb-1 font-medium">Upload Image</label>
                                                <input
                                                    type="file"
                                                    name="imageUrl"
                                                    accept="image/*"
                                                    className="w-full border rounded-lg px-3 py-2"
                                                />
                                            </div>
                                            <div className="w-1/2">
                                                <label className="block mb-1 font-medium">Admin</label>

                                            </div>
                                            </div>


                                <button
                                    type="submit"
                                    className="w-full bg-blue-500 text-white py-2 cursor-pointer rounded-lg hover:bg-blue-600 transition"
                                >
                                    Register
                                </button>
                                <div className='w-full flex  text-sm mt-[-8px]'>
                                    {/* <p className='cursor-pointer'>Forgot your password?</p>
                                    {
                                        SignIn === "SignIn" ?
                                            <>
                                                <p onClick={() => setSignIn("SignUp")} className="text-blue-400 cursor-pointer">Create account</p>
                                            </>
                                            :
                                            <>
                                                <p onClick={() => setSignIn("SignIn")} className="text-blue-400 cursor-pointer">Login Here</p>
                                            </>
                                    } */}
                                </div>

                            </form>
                        </div>

                    </div>


            </div>
        </>

    );
}
