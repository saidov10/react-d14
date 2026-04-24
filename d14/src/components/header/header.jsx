import React, { useState } from 'react'
import logo from '../../assets/Logo.svg'
import menu from '../../assets/Icon (1).svg'
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Drawerr from '../Drawer/Dawer';


export default function Header() {
    const [open,setOpen]=useState(false)
  return (
    <>
    <div className='bg-[#1A1A1A] flex justify-between w-[90%]  m-[20px_auto] rounded-[16px] px-[30px] py-[20px]' >
       <img className='max-sm:w-[30%]' src={logo} alt="" />
       <div className='flex max-sm:hidden  items-center gap-3'>
        <Button sx={{backgroundColor:"black",color:"#81807E",fontWeight:"500"}} variant="contained" href="#contained-buttons">Home</Button>
        <Button sx={{backgroundColor:"black",color:"#E7BEB1",fontWeight:"500"}} variant="contained" href="#contained-buttons">Services</Button>
        <Button sx={{backgroundColor:"black",color:"#81807E",fontWeight:"500"}} variant="contained" href="#contained-buttons">Projects</Button>
        <Button sx={{backgroundColor:"black",color:"#81807E",fontWeight:"500"}} variant="contained" href="#contained-buttons">About</Button>
        <Button sx={{backgroundColor:"black",color:"#81807E",fontWeight:"500"}} variant="contained" href="#contained-buttons">Careers</Button>
        <Button sx={{backgroundColor:"black",color:"#81807E",fontWeight:"500"}} variant="contained" href="#contained-buttons">Blogs</Button>
        <Button sx={{backgroundColor:"#CE7D63",color:"black",fontWeight:"500"}} variant="contained" href="#contained-buttons">Contact Us</Button>
       </div>
       <IconButton onClick={()=>setOpen(true)} sx={{display:{xs:"block",lg:"none"},bgcolor:"black"}}> <img src={menu} alt="" /> </IconButton>
    </div>
    <Drawerr
    open={open}
    setOpen={setOpen}
    />
    </>
  )
}
