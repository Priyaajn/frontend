import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const AddDoctor = () => {
    const navigate = useNavigate()
    
      const [showMenu, setShowMenu] = useState(false)
      const { token, setToken, userData,backendUrl } = useContext(AppContext)
      const [open, setOpen] = useState(false)
    
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        image: "",
        speciality: "",
        degree: "",
        experience: "",
        about: "",
        available: true,
        fees: "",
        address_line1: "",
        address_line2: "",
        city: "",
        state: "",
        pincode: "",
      });
    
      const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({
          ...form,
          [name]: type === "checkbox" ? checked : value,
        });
      };
    
      const handleSubmit = async (e) => {
        e.preventDefault();
    
        const payload = {
          name: form.name,
          email: form.email,
          password: form.password,
          image: form.image,
          speciality: form.speciality,
          degree: form.degree,
          experience: form.experience,
          about: form.about,
          available: form.available,
          fees: Number(form.fees),
          address: {
            line1: form.address_line1,
            line2: form.address_line2,
            city: form.city,
            state: form.state,
            pincode: form.pincode,
          },
        };
    
        const dtoken = localStorage.getItem('token')
      
        const res=await axios.post(`${backendUrl}/api/doctor/add`, payload, {
          headers: {
            'Authorization': dtoken
          }
        })
        // alert(res.data.message)
        if(res.data.success){
          toast.success(res.data.message)
          setOpen(false)
          navigate(`/doctors/${form.speciality}`)
        } else {
          toast.error(res.data.message)
        }
        // send to backend here
      };
  return (
    <div className='w-screen h-screen'>
        <form
        onSubmit={handleSubmit}
        className="bg-white relative p-5 lg:ml-10 rounded shadow-xl w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        
        <h2 className="col-span-2 text-3xl font-bold text-center">
          Doctor Form
        </h2>

        <input name="name" placeholder="Name" onChange={handleChange} required className="input" />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required className="input" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required className="input" />
        <input name="image" placeholder="Image URL" onChange={handleChange} required className="input" />
        <input name="speciality" placeholder="Speciality" onChange={handleChange} required className="input" />
        <input name="degree" placeholder="Degree" onChange={handleChange} required className="input" />
        <input name="experience" placeholder="Experience" onChange={handleChange} required className="input" />
        <input name="fees" type="number" placeholder="Fees" onChange={handleChange} required className="input" />

        <textarea
          name="about"
          placeholder="About Doctor"
          onChange={handleChange}
          required
          className="input md:col-span-2 h-28"
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="available"
            checked={form.available}
            onChange={handleChange}
          />
          Available
        </label>

        {/* Address */}
        <input name="address_line1" placeholder="Address Line 1" onChange={handleChange} required className="input" />
        <input name="address_line2" placeholder="Address Line 2" onChange={handleChange} className="input" />
        <input name="city" placeholder="City" onChange={handleChange} required className="input" />
        <input name="state" placeholder="State" onChange={handleChange} required className="input" />
        <input name="pincode" placeholder="Pincode" onChange={handleChange} required className="input" />

        <button className="col-span-2 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700">
          Submit Doctor
        </button>
      </form>
    </div>
  )
}

export default AddDoctor