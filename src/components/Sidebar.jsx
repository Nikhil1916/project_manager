import logo from '../assets/icons/PROJECTIFY.png';
const Sidebar = () => {
    return (
        <div className='bg-black p-2 w-64 flex flex-col items-center'>
            <img src={logo} className='w-24 h-24 bg-center '  />
            <h3 className='text-white text-center p-2 mt-2 text-2xl'>Your Projects</h3>
            <button className='text-white bg-[#2A2A2A] p-2 rounded'>+Add Projects</button>
        </div>
    )   
}
export default Sidebar;