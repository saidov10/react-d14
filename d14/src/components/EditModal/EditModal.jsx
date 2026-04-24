import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';

import Uploader from '../Uploader/Uploader'
  

export default function AddModal({open,setOpen,name,desc,file,setName,setDesc,setFile,save}) {
  
  return (
      <Dialog
        open={open}
       
        keepMounted
        onClose={()=>setOpen(false)}
        aria-describedby="alert-dialog-slide-description"
        role="alertdialog"
      >
        <DialogTitle>{"Edit"}</DialogTitle>
        <DialogContent>
           <Uploader onChange={(e) => setFile(e.target.files[0])} />
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        />
        <input
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Description"
        />
        </DialogContent>
        <DialogActions>
          <Button onClick={()=>setOpen(false)} autoFocus>
            Disagree
          </Button>
          <Button onClick={save} >Agree</Button>
        </DialogActions>
      </Dialog>
    
  );
}
