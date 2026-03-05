import React from 'react'
import AdminNavBar from './AdminNavBar'

export default function AdminDashbord() {
  return (
    <div>
        <h1 className='w-100 bg-success text-light fs-1' style={{"height":"50px"}}>Welcome to AdminDashboard</h1>
        <AdminNavBar></AdminNavBar>
    </div>
  )
}