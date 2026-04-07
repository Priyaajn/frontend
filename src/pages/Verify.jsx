import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Verify = () => {

    const navigate = useNavigate()

    useEffect(() => {
        // Since Stripe is removed, just redirect safely
        toast.info("Redirecting to appointments...")
        navigate('/my-appointments')
    }, [])

    return (
        <div className='min-h-[60vh] flex items-center justify-center'>
            <div className="w-20 h-20 border-4 border-gray-300 border-t-4 border-t-primary rounded-full animate-spin"></div>
        </div>
    )
}

export default Verify