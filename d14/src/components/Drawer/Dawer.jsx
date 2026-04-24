import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';

export default function Drawerr(props) {
  
 const {open,setOpen}=props
  
  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={()=>setOpen(false)}>
      <List>
        {['Home', 'Services', 'Projects', 'Drafts'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
            
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {['About', 'Careers', 'Blogs','Contact Us'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <div>
   
      <Drawer open={open} onClose={()=>setOpen(false)}
       slotProps={{
    paper: {
      sx: {
        bgcolor: "#1A1A1A",
        width: 150,
        color: "#fff",
      },
    },
  }}
      >
        {DrawerList}
      </Drawer>
    </div>
  );
}
