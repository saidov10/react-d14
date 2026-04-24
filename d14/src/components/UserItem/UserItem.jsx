import React from 'react'
import { IMAGE_URL } from '../../config/config'
import Button from '@mui/material/Button'
export default function UserItem({item,Delete,onEdit}) {
  return (
    <div className='bg-[#1A1A1A] w-[24%] h-[40vh] max-sm:w-[49%] gap-2.5 p-2.5 text-white flex flex-col items-center justify-center rounded-xl'>
        <img src={`${IMAGE_URL}${item.images?.[0]?.imageName}`} className='w-[54px] h-[54px]  object-cover rounded-[50%]' alt="" />
         <h1 >{item.name}</h1>
         <h1 >{item.description}</h1>
           <Button  color="error" variant="outlined" onClick={Delete}>
          Delete
        </Button>
           <Button  color="primary" variant="outlined" onClick={onEdit}>
          Edit
        </Button>
    </div>
  )
}
