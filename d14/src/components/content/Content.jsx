import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Button from '@mui/material/Button';
import text from '../../assets/Container (1).svg'
import text2 from '../../assets/Sub Container (5).svg'
import text3 from '../../assets/Sub Container (4).svg'
import skrin from '../../assets/image.png'
import sub from '../../assets/Sub Container.svg'
import sub2 from '../../assets/Sub Container (2).svg'
import icon from '../../assets/Icon Container.svg'
import icon1 from '../../assets/Icon Container (1).svg'
import btn from '../../assets/Button (1).svg'
import con1 from '../../assets/Container (3).svg'
import con2 from '../../assets/Container (4).svg'
import con3 from '../../assets/Container (5).svg'
import con4 from '../../assets/Container (6).svg'
import con5 from '../../assets/Container (7).svg'
import con6 from '../../assets/Container (8).svg'
import con7 from '../../assets/Container (9).svg'
import con8 from '../../assets/Container (10).svg'
import con from '../../assets/Container (2).svg'
import MySwiper from '../swayper/Swayper';
import { IMAGE_URL,BASE_URL } from '../../config/config';
import UserItem from '../UserItem/UserItem';
import AddModal from '../AddModal/AddModal';
import EditModal from '../EditModal/EditModal';
import SwayperUsers from '../SwayperUsers/SwayperUsers';
import TextField from '@mui/material/TextField';
export default function Content() {

   const [users,setUsers]=useState([])
    const [open,setOpen]=useState(false)
    const [name,setName]=useState("")
    const [search, setSearch]=useState("")
    const [desc,setDesc]=useState("")
    const [file,setFile]=useState(null)
    const [openEdit,setOpenEdit]=useState(false)
    const [nameEdit,setNameEdit]=useState("")
    const [descEdit,setDescEdit]=useState("")
    const [fileEdit,setFileEdit]=useState(null)
    const [idx,setIdx]=useState(null)
   async function get(search) {
    try {
      let {data}=await axios.get(`${BASE_URL}?query=${search}`)
      setUsers(data.data)
    } catch (error) {
      console.error(error);
      
    }
   }

   const Delete=async(id)=>{
    try {
      await axios.delete(`${BASE_URL}?id=${id}`)
      get()
    } catch (error) {
      console.error(error);
      
    }
   }

      async function saveEdit() {
        try {
          await axios.put(BASE_URL,{name:nameEdit,description:descEdit,id:idx})
          get()
          setOpenEdit(false)
        } catch (error) {
          console.error(error);
          
        }
      }

    
  async function save() {
    let formData=new FormData()
    formData.append('Name',name)
    formData.append('Description',desc)
    formData.append('Images',file)
    try {
      await axios.post(BASE_URL,formData)
      get()
      setOpen(false)
      setName("")
      setDesc("")
      setFile(null)
    } catch (error) {
      console.error(error);
      
    }
  }
    

       const onEdit=(e)=>{
        setOpenEdit(true)
        setNameEdit(e.name)
        setDescEdit(e.description)
        setIdx(e.id)
       }

   useEffect(()=>{
    get(search)
   },[search])
  

  return (
    <>
    <div className=' flex items-center flex-wrap gap-[20px_0px] justify-between w-[90%]  m-[20px_auto]  '>
     <div className='bg-[#1A1A1A] flex flex-col gap-10 max-sm:w-full px-[30px] py-[20px] rounded-2xl w-[67%]'>
        <div className='flex  items-start max-sm:flex-col'>
            <h1 className='text-white text-[50px] max-sm:text-[28px]  font-semibold'>Our Comprehensive Digital Solutions</h1>
            <img src={skrin} className='w-[40%] max-sm:w-[50%]' alt="" />
        </div>
        <p className='text-[16px] text-[#676665] max-sm:text-[14px] '>At NexGen, we believe in the transformative power of digital solutions. Our team of experts is dedicated to helping businesses like yours thrive in the fast-paced digital landscape.</p>
        <img src={sub} alt="" />
     </div>
     <div  className=' max-sm:w-full  w-[31%] rounded-2xl'>
      <img src={sub2}  alt="" />
      
     </div>
    </div>
       <div className=' flex-col gap-[20px_0px] border-2 border-[#1F1F1F] p-2.5 rounded-2xl  flex items-center flex-wrap  justify-between w-[90%]   m-auto mt-[90px]'>
     <div className='bg-[#1A1A1A] w-full p-5 rounded-xl'>
       <h1 className='text-[32px] font-semibold text-[#F9EFEC] '>Our Services</h1>
     </div>
     <div className="box w-full flex justify-between flex-wrap gap-[20px_0] ">
       <div className='w-[49%] max-sm:w-full bg-[#1A1A1A] flex flex-col items-start max-sm:gap-[10px] gap-[30px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]'>
          <div className="top w-full flex items-center justify-between ">
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-start   '>
        <img className='w-[44px] h-' src={icon1} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>WEB DESIGN</p>
    </div>
              <div className=' flex max-sm:hidden w-[50%] gap-[10px] items-center justify-end   '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>BOOK A CALL</p>
    </div>
          </div>
          <div className="bottom flex flex-col max-sm:flex-col-reverse max-sm:gap-[10px] gap-[20px_0px]">
              <Button sx={{display:{xs:"block",lg:"none"},bgcolor:"#CE7D63",color:"black"}}>Book A Call</Button>
            <p className='text-[16px] max-sm:text-[14px] text-[#B3B3B2] '>Our Web Development service is focused on turning your website into a powerful digital asset. We utilize the latest technologies and industry best practices to build websites.</p>
            <h1 className='text-[22px] max-sm:text-[28px] font-medium text-[#B3B3B2] max-sm:text-start text-end '>Starts From $1,800</h1>
           
          </div>
       </div>
       <div className='w-[49%] max-sm:hidden bg-[#1A1A1A] flex flex-col items-start max-sm:gap-[10px] gap-[30px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]'>
          <div className="top w-full flex items-center justify-between ">
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-start   '>
      
        <p className='text-[16px] text-[#B3B3B2] font-medium'>WEB DESIGN PROJECTS</p>
    </div>
              <div className=' flex max-sm:hidden w-[50%] gap-[10px] items-center justify-end   '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>VIEW ALL</p>
    </div>
          </div>
          <div className="bottom flex    gap-[20px]">
             <img src={con1} className='w-[50%]' alt="" />
             <img src={con2} className='w-[50%]' alt="" />
          </div>
       </div>
       <div className='w-[49%] max-sm:w-full bg-[#1A1A1A] flex flex-col items-start max-sm:gap-[10px] gap-[30px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]'>
          <div className="top w-full flex items-center justify-between ">
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-start   '>
        <img className='w-[44px] h-' src={icon1} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>WEB DESIGN</p>
    </div>
              <div className=' flex max-sm:hidden w-[50%] gap-[10px] items-center justify-end   '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>BOOK A CALL</p>
    </div>
          </div>
          <div className="bottom flex flex-col max-sm:flex-col-reverse max-sm:gap-[10px] gap-[20px_0px]">
              <Button sx={{display:{xs:"block",lg:"none"},bgcolor:"#CE7D63",color:"black"}}>Book A Call</Button>
            <p className='text-[16px] max-sm:text-[14px] text-[#B3B3B2] '>Our Web Development service is focused on turning your website into a powerful digital asset. We utilize the latest technologies and industry best practices to build websites.</p>
            <h1 className='text-[22px] max-sm:text-[28px] font-medium text-[#B3B3B2] max-sm:text-start text-end '>Starts From $1,800</h1>
           
          </div>
       </div>
        <div className='w-[49%] max-sm:hidden bg-[#1A1A1A] flex flex-col items-start max-sm:gap-[10px] gap-[30px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]'>
          <div className="top w-full flex items-center justify-between ">
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-start   '>
      
        <p className='text-[16px] text-[#B3B3B2] font-medium'>WEB DESIGN PROJECTS</p>
    </div>
              <div className=' flex max-sm:hidden w-[50%] gap-[10px] items-center justify-end   '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>VIEW ALL</p>
    </div>
          </div>
          <div className="bottom flex    gap-[20px]">
             <img src={con3} className='w-[50%]' alt="" />
             <img src={con4} className='w-[50%]' alt="" />
          </div>
       </div>

       <div className='w-[49%] max-sm:w-full bg-[#1A1A1A] flex flex-col items-start max-sm:gap-[10px] gap-[30px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]'>
          <div className="top w-full flex items-center justify-between ">
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-start   '>
        <img className='w-[44px] h-' src={icon1} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>WEB DESIGN</p>
    </div>
              <div className=' flex max-sm:hidden w-[50%] gap-[10px] items-center justify-end   '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>BOOK A CALL</p>
    </div>
          </div>
          <div className="bottom flex flex-col max-sm:flex-col-reverse max-sm:gap-[10px] gap-[20px_0px]">
              <Button sx={{display:{xs:"block",lg:"none"},bgcolor:"#CE7D63",color:"black"}}>Book A Call</Button>
            <p className='text-[16px] max-sm:text-[14px] text-[#B3B3B2] '>Our Web Development service is focused on turning your website into a powerful digital asset. We utilize the latest technologies and industry best practices to build websites.</p>
            <h1 className='text-[22px] max-sm:text-[28px] font-medium text-[#B3B3B2] max-sm:text-start text-end '>Starts From $1,800</h1>
           
          </div>
       </div>
        <div className='w-[49%] max-sm:hidden bg-[#1A1A1A] flex flex-col items-start max-sm:gap-[10px] gap-[30px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]'>
          <div className="top w-full flex items-center justify-between ">
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-start   '>
      
        <p className='text-[16px] text-[#B3B3B2] font-medium'>WEB DESIGN PROJECTS</p>
    </div>
              <div className=' flex max-sm:hidden w-[50%] gap-[10px] items-center justify-end   '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>VIEW ALL</p>
    </div>
          </div>
          <div className="bottom flex    gap-[20px]">
             <img src={con5} className='w-[50%]' alt="" />
             <img src={con6} className='w-[50%]' alt="" />
          </div>
       </div>

          <div className='w-[49%] max-sm:w-full bg-[#1A1A1A] flex flex-col items-start max-sm:gap-[10px] gap-[30px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]'>
          <div className="top w-full flex items-center justify-between ">
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-start   '>
        <img className='w-[44px] h-' src={icon1} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>WEB DESIGN</p>
    </div>
              <div className=' flex max-sm:hidden w-[50%] gap-[10px] items-center justify-end   '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>BOOK A CALL</p>
    </div>
          </div>
          <div className="bottom flex flex-col max-sm:flex-col-reverse max-sm:gap-[10px] gap-[20px_0px]">
              <Button sx={{display:{xs:"block",lg:"none"},bgcolor:"#CE7D63",color:"black"}}>Book A Call</Button>
            <p className='text-[16px] max-sm:text-[14px] text-[#B3B3B2] '>Our Web Development service is focused on turning your website into a powerful digital asset. We utilize the latest technologies and industry best practices to build websites.</p>
            <h1 className='text-[22px] max-sm:text-[28px] font-medium text-[#B3B3B2] max-sm:text-start text-end '>Starts From $1,800</h1>
           
          </div>
       </div>
        <div className='w-[49%] max-sm:hidden bg-[#1A1A1A] flex flex-col items-start max-sm:gap-[10px] gap-[30px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]'>
          <div className="top w-full flex items-center justify-between ">
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-start   '>
      
        <p className='text-[16px] text-[#B3B3B2] font-medium'>WEB DESIGN PROJECTS</p>
    </div>
              <div className=' flex max-sm:hidden w-[50%] gap-[10px] items-center justify-end   '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>VIEW ALL</p>
    </div>
          </div>
          <div className="bottom flex    gap-[20px]">
             <img src={con7} className='w-[50%]' alt="" />
             <img src={con8} className='w-[50%]' alt="" />
          </div>
       </div>
     </div>
    </div>
    
         <div className=' p-5 rounded-2xl bg-[#1A1A1A]  flex items-center flex-wrap  justify-between w-[90%]   m-auto mt-[90px]'>
  
       <h1 className='text-[32px] font-semibold text-[#F9EFEC] '>SUCCESS STORIES</h1>
        <div className=' flex max-sm:hidden w-[50%] gap-[10px] items-center justify-end   '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>ALL WORKS</p>
    </div>
    </div>
        

         <div className=' flex-col gap-[20px_0px] border-2 border-[#1F1F1F] p-2.5 rounded-2xl  flex items-center flex-wrap  justify-between w-[90%]   m-auto mt-[90px]'>
     <div className="box w-full flex justify-between flex-wrap gap-[20px_0] ">
       <div className='w-[49%] max-sm:w-full bg-[#1A1A1A] flex flex-col items-start max-sm:gap-[10px] gap-[30px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]'>
          <div className="top w-full flex max-sm:flex-col items-center max-sm:gap-2.5 justify-between ">
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-start   '>
        <img className='w-[44px] h-' src={icon1} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>KLOTHINK</p>
    </div>
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-end  max-sm:justify-start  '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>VISIT WEBSITE</p>
    </div>
          </div>
          <div className="bottom flex flex-col  max-sm:gap-[10px] gap-[20px_0px]">
            <img className='w-[60%]' src={text2} alt="" />
            <img src={text3} alt="" />
          </div>
       </div>
       <div className='w-[49%]  max-sm:w-full flex flex-col items-start max-sm:gap-[10px] gap-[10px_0px] justify-center  '>
          <div className="top w-full flex items-center gap-2.5">
        <Button sx={{backgroundColor:"#1F1F1F",color:"#B3B3B2",fontWeight:"500"}} variant="contained" href="#contained-buttons">Challenge</Button>
        <Button sx={{backgroundColor:"#CE7D63",color:"#0F0F0F",fontWeight:"500"}} variant="contained" href="#contained-buttons">Solution</Button>
        <Button sx={{backgroundColor:"#1F1F1F",color:"#B3B3B2",fontWeight:"500"}} variant="contained" href="#contained-buttons">Results</Button>
          </div>
          <div className="bottom flex bg-[#1F1F1F]  w-full flex-col items-start max-sm:gap-[10px] gap-[10px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]">
           <h1 className='text-[32px] text-[#F9EFEC] '>Solution</h1>
           <p className='text-[16px] text-[#B3B3B2] '>Our team conducted a thorough analysis of their target audience and business objectives. We designed a modern and intuitive website with seamless navigation and a mobile-responsive layout. Additionally, we integrated an efficient checkout process and optimized the site for search engines.</p>
          </div>
       </div>
       <div className='w-[49%] max-sm:w-full bg-[#1A1A1A] flex flex-col items-start max-sm:gap-[10px] gap-[30px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]'>
          <div className="top w-full flex max-sm:flex-col items-center max-sm:gap-2.5 justify-between ">
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-start   '>
        <img className='w-[44px] h-' src={icon1} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>KLOTHINK</p>
    </div>
              <div className=' flex max-sm:w-full w-[50%] gap-[10px] items-center justify-end  max-sm:justify-start  '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>VISIT WEBSITE</p>
    </div>
          </div>
          <div className="bottom flex flex-col  max-sm:gap-[10px] gap-[20px_0px]">
            <img className='w-[60%]' src={text2} alt="" />
            <img src={text3} alt="" />
          </div>
       </div>
         <div className='w-[49%]  max-sm:w-full flex flex-col items-start max-sm:gap-[10px] gap-[10px_0px] justify-center  '>
          <div className="top w-full flex items-center gap-2.5">
        <Button sx={{backgroundColor:"#1F1F1F",color:"#B3B3B2",fontWeight:"500"}} variant="contained" href="#contained-buttons">Challenge</Button>
        <Button sx={{backgroundColor:"#CE7D63",color:"#0F0F0F",fontWeight:"500"}} variant="contained" href="#contained-buttons">Solution</Button>
        <Button sx={{backgroundColor:"#1F1F1F",color:"#B3B3B2",fontWeight:"500"}} variant="contained" href="#contained-buttons">Results</Button>
          </div>
          <div className="bottom flex bg-[#1F1F1F]  w-full flex-col items-start max-sm:gap-[10px] gap-[10px_0px] justify-center  py-[20px] px-[36px] rounded-[12px]">
           <h1 className='text-[32px] text-[#F9EFEC] '>Solution</h1>
           <p className='text-[16px] text-[#B3B3B2] '>Our team conducted a thorough analysis of their target audience and business objectives. We designed a modern and intuitive website with seamless navigation and a mobile-responsive layout. Additionally, we integrated an efficient checkout process and optimized the site for search engines.</p>
          </div>
       </div>
     

     </div>
    </div>
    
          <div className=' flex-col gap-[20px_0px] border-2 border-[#1F1F1F] p-2.5 rounded-2xl  flex items-center flex-wrap  justify-between w-[90%]   m-auto mt-[90px]'>
      <div className=' p-5 rounded-2xl bg-[#1A1A1A]  flex items-center flex-wrap  justify-between w-[100%]   m-auto '>
  
       <h1 className='text-[32px] font-semibold text-[#F9EFEC] '>TESTIMONIALS</h1>
        <div className=' flex max-sm:hidden w-[50%] gap-[10px] items-center justify-end   '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>ALL TESTIMONIALS</p>
    </div>
    </div>
      
      <MySwiper/>
    </div>


           <div className=' flex-col gap-[20px_0px] border-2 border-[#1F1F1F] p-2.5 rounded-2xl  flex items-center flex-wrap  justify-between w-[90%]   m-auto mt-[90px]'>
      <div className=' p-5 rounded-2xl bg-[#1A1A1A]  flex items-center flex-wrap  justify-between w-[100%]   m-auto '>
  
       <h1 className='text-[32px] font-semibold text-[#F9EFEC] '>USERS</h1>
        <div className=' flex max-sm:hidden w-[50%] gap-[10px] items-center justify-end   '>
        <img className='w-[44px]' src={btn} alt="" />
        <p className='text-[16px] text-[#B3B3B2] font-medium'>ALL USERS</p>
    </div>
    </div>
          
        <AddModal
    open={open}
    setOpen={setOpen}
    name={name}
    desc={desc}
    file={file}
    setName={setName}
    setDesc={setDesc}
    setFile={setFile}
    save={save}
    />
      <EditModal
  open={openEdit}
  setOpen={setOpenEdit}
  name={nameEdit}
  desc={descEdit}
  setName={setNameEdit}
  setDesc={setDescEdit}
  setFile={setFileEdit}
   save={saveEdit}
/>

      <div className='flex items-center justify-center gap-5'>
       <Button onClick={()=>setOpen(true)}>Add</Button>
       <TextField id="outlined-basic" label="Search" variant="outlined" value={search} onChange={({ target }) => setSearch(target.value)}  sx={{
    input: { color: "white" }, 
    label: { color: "white" }, 
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "white", 
      },
      "&:hover fieldset": {
        borderColor: "#CE7D63", 
      },
      "&.Mui-focused fieldset": {
        borderColor: "#CE7D63", 
      },
    },
  }}/>
       </div>
        <div className="box w-full flex justify-between flex-wrap gap-[20px_0] ">
       
     <SwayperUsers 
     users={users}
      Delete={Delete} 
      onEdit={onEdit}
      />
        
         
     </div>
        
      
    </div>


    </>
  )
}
