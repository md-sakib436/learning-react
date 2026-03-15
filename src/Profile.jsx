import React from 'react'
import'./profile.css'

const Profile = (props) => {
    console.log(props.student.name);
    
    // console.log(props);
    // console.log(props.name);
    // console.log(props.age);
    
    
    
  return (
    <div>
      <h1>hello my name is {props.student.name} and 
        my age is {props.student.age}
      </h1>
    </div>
  )
}

export default Profile
