import SingleMasterTable from "./SingleMasterTable";

const MasterLooper = ({masters}) => {
    
    return ( 
          <>
            {masters.map((master, index) => (
                <SingleMasterTable key={index} master={master} />
            ))}
        </>
     );
}
 
export default MasterLooper;