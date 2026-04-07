import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const MyAppointments = () => {

    const { backendUrl, token } = useContext(AppContext)
    const navigate = useNavigate()

    const [appointments, setAppointments] = useState([])
    const [payment, setPayment] = useState('')

    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]

    const slotDateFormat = (slotDate)=>{
        const dateArray = slotDate.split('_')
        return dateArray[0]+" "+months[Number(dateArray[1])-1]+" "+dateArray[2]
    }

    // GET USER APPOINTMENTS
    const getUserAppointments = async () => {
        try {
            const { data } = await axios.get(
                backendUrl + '/api/user/appointments',
                { headers:{token} }
            )

            if(data.success){
                setAppointments(data.appointments.reverse())
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    // CANCEL APPOINTMENT
    const cancelAppointment = async (appointmentId)=>{
        try {
            const {data} = await axios.post(
                backendUrl+'/api/user/cancel-appointment',
                {appointmentId},
                {headers:{token}}
            )

            if(data.success){
                toast.success(data.message)
                getUserAppointments()
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    // RAZORPAY INIT
    const initPay = (order)=>{

        if(!window.Razorpay){
            toast.error("Razorpay SDK not loaded")
            return
        }

        const options = {
            key: "rzp_test_qUmhUFElBiSNIs",
            amount: order.amount,
            currency: order.currency,
            name: "Doctor Appointment",
            description: "Appointment Payment",
            order_id: order.id,

            handler: async (response)=>{
                try {
                    const {data} = await axios.post(
                        backendUrl+"/api/user/verifyRazorpay",
                        response,
                        {headers:{token}}
                    )

                    if(data.success){
                        toast.success("Payment Successful")
                        getUserAppointments()
                        navigate('/my-appointments')
                    }

                } catch (error) {
                    console.log(error)
                    toast.error(error.message)
                }
            },

            theme:{
                color:"#3399cc"
            }
        }

        const rzp = new window.Razorpay(options)
        rzp.open()
    }

    // RAZORPAY PAYMENT
    const appointmentRazorpay = async (appointmentId)=>{
        try {
            const {data} = await axios.post(
                backendUrl+'/api/user/payment-razorpay',
                {appointmentId},
                {headers:{token}}
            )

            if(data.success){
                initPay(data.order)
            }else{
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(()=>{
        if(token){
            getUserAppointments()
        }
    },[token])

    return (
        <div>

            <p className='pb-3 mt-12 text-lg font-medium text-gray-600 border-b'>
                My Appointments
            </p>

            <div>

                {appointments.map((item,index)=>(

                    <div key={index} className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-4 border-b'>

                        <img className='w-36 bg-[#EAEFFF]' src={item.docData.image} alt="" />

                        <div className='flex-1 text-sm text-gray-600'>
                            <p className='text-gray-800 text-base font-semibold'>
                                {item.docData.name}
                            </p>

                            <p>{item.docData.speciality}</p>

                            <p className='mt-1'>
                                <span className='font-medium'>Date & Time:</span>
                                {slotDateFormat(item.slotDate)} | {item.slotTime}
                            </p>
                        </div>

                        <div className='flex flex-col gap-2 justify-end text-sm text-center'>

                            {/* PAY ONLINE BUTTON */}
                            {!item.cancelled && !item.payment && payment !== item._id && (
                                <button
                                    onClick={()=>setPayment(item._id)}
                                    className='border py-2 rounded hover:bg-primary hover:text-white'>
                                    Pay Online
                                </button>
                            )}

                            {/* RAZORPAY ONLY */}
                            {!item.cancelled && !item.payment && payment === item._id && (
                                <button
                                    onClick={()=>appointmentRazorpay(item._id)}
                                    className='border py-2 rounded flex justify-center'>
                                    <img className='max-w-20' src={assets.razorpay_logo} alt="" />
                                </button>
                            )}

                            {/* PAID */}
                            {!item.cancelled && item.payment && (
                                <button className='py-2 border rounded bg-[#EAEFFF]'>
                                    Paid
                                </button>
                            )}

                            {/* CANCEL */}
                            {!item.cancelled && (
                                <button
                                    onClick={()=>cancelAppointment(item._id)}
                                    className='border py-2 rounded hover:bg-red-600 hover:text-white'>
                                    Cancel Appointment
                                </button>
                            )}

                        </div>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default MyAppointments