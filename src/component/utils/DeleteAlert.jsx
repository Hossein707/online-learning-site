import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content';



export const DeleteAlert = (removeFunc, itemId, itemFullname) => {

    const MySwal = withReactContent(Swal);
    MySwal.fire({
        title: <p>از حذف <span className='text-red-500'>{itemFullname}</span> مطمئن هستی ؟</p>,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: "#10b981",
        cancelButtonColor: "#EF4444",
        confirmButtonText: "بله حذفش کن!",
        cancelButtonText: "خیر!",
    }).then((result) => {
        if (result.isConfirmed) {
            removeFunc(itemId);
        } else if (result.dismiss === Swal.DismissReason.cancel) {
            // User clicked "Cancel" or dismissed the alert
            console.log('Deletion cancelled.');
        }
    });

};
