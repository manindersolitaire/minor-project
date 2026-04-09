import React, { useState } from 'react'
import {Box, AppBar, Toolbar , Button, Typography, Tabs, Tab} from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {authActions} from '../redux/store'
import {toast} from 'react-toastify'
const Header = () => {
  // global state
  let isLogin = useSelector(state => state.isLogin)
  isLogin = isLogin || localStorage.getItem('userId')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [value, setValue] = useState()
  // console.log(isLogin)

  const handleLogout =  () => {
    try{
      dispatch(authActions.logout())
      toast.success('Logout Successfully')
      navigate('/login')
      localStorage.clear()
    }
    catch(err){
      console.log(err)
    }
  }
  return (
    <>
     <AppBar position='sticky'>
        <Toolbar>

            <Typography variant='h4'>
                Blog App
            </Typography>
            {isLogin && <>
              <Box display={'flex'} marginLeft={"auto"}>
                <Tabs textColor='inherit' value={value} onChange={(e,val)=> setValue(val)}>
                    <Tab label="Blogs" LinkComponent={Link} to="/blogs"/>
                    <Tab label="My Blogs" LinkComponent={Link} to="/myblogs"/>
                    <Tab label="Add Blog" LinkComponent={Link} to="/addblog"/>
                </Tabs>
            </Box>
            </>}
            
            <Box display={'flex'} marginLeft={"auto"}>
               {!isLogin && (
                <>
                 <Button sx={{margin : 1 , color: 'white'}}  LinkComponent={Link} to='/login'>Login</Button>
                <Button sx={{margin : 1 , color: 'white'}} LinkComponent={Link} to='/register'>Register</Button>
                </>
               )}
               {isLogin && (<>
               
                <Button sx={{margin : 1 , color: 'white'}} LinkComponent={Link} to='/login ' onClick={handleLogout}>Logout</Button>
               </>)}
            </Box>
        </Toolbar>

     </AppBar> 
    </>
  )
}

export default Header
