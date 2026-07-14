import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";

import { deleteSingleMaster } from "../../../reducers/MasterSlice";
import { DeleteAlert } from "../../utils/DeleteAlert";


const SingleMasterTable = ({ master }) => {


    const navigate = useNavigate();
    const dispatch = useDispatch();

    const navigateForEdit = (masterId) => {
        navigate(`/admin/edit-master/${masterId}`);
    }

    const handleDeleteMaster = (masterId) => {
        dispatch(deleteSingleMaster(masterId))
    }

    return (

        <tr key={master._id}>
            <td className="dark:text-light-bg2">{master.fullname}</td>
            <td className="text-center">
                {master.image
                    ? <a
                        href={`http://localhost:4000/images/master/${master.image}`}
                        target="_blank"
                        className="text-primary"
                    >
                        <i className="fa-solid fa-image"></i>
                    </a>
                    : <p className="dark:text-dark-text">تصویری ندارد</p>
                }

            </td>
            <td className="dark:text-light-bg2">
                {master.email}
            </td>
            <td className="dark:text-light-bg2">
                {master.phoneNumber}
            </td>
            <td className="text-center">
                <button className="hover:scale-110 text-orange-400 transition-all" onClick={() => navigateForEdit(master._id)}>
                    <i className="fa-solid fa-pen-to-square"></i>
                </button>
            </td>
            <td className="text-center">
                <button className="hover:scale-110 text-red-500 transition-all" onClick={() => { DeleteAlert(handleDeleteMaster, master._id, master.fullname) }}>
                    {/* <button className="hover:scale-110 text-red-500 transition-all" onClick={() => handleDeleteMaster(master._id)}> */}
                    <i className="fa-solid fa-trash"></i>
                </button>
            </td>
        </tr>

    );
}

export default SingleMasterTable;