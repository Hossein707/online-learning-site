import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getSingleUser } from '../../reducers/UserSlice'
import { useParams } from 'react-router'

const UserPage = () => {

    const { userId } = useParams()

    const user = useSelector(state => state.users.user)
    const singleUser = useSelector(state => state.users.singleUser)
    console.log(singleUser)
    const dispatch = useDispatch()


    useEffect(() => {
        dispatch(getSingleUser(userId))
    }, [dispatch])

    // const usersCourses=useSelector(state=>state.courses.courses.filter(course=>course._id===user.))

    return (
        <>
            {
                Object.keys(singleUser).length === 0
                    ? <div>
                        <p>کاربری یافت نشد</p>
                    </div>
                    : <div>
                        <p>{singleUser.user.fullname}</p>
                        <p>{singleUser.user.email}</p>
                        {singleUser.user.courses?.map((course, index) => {
                            <>

                                <p>{course?._id}</p>
                                <p>{course}</p> 
                                </>
                            { console.log(course._id) }
                        })}

                    </div>
            }
        </>


    )
}

export default UserPage