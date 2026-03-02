const Modal = ({show, onClose, children, title}) => {
    return (
      show && (
        <>
        <div className="modal-backdrop fixed top-0 left-0 h-screen w-screen bg-black/50" onClick={onClose}></div>
        <div className="modal-wrapper fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded shadow-lg z-50 w-96">
            <div className="modal-content">
                <div className="modal-header flex justify-between items-center mb-4 p-4 bg-gray-100 rounded">
                    <h2 className="text-xl font-bold">{title}</h2>
                    <button onClick={onClose}>X</button>
                </div>
                <div className="modal-body p-4">
                    {children}
                </div>
            </div>
        </div>
        </>
      )
    );
}

export default Modal;