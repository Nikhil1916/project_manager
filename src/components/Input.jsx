import { forwardRef } from "react";

const Input = forwardRef(({label, type,name, ...props}, ref) => {
        return (
            <>
                    <label className="text-gray-500" htmlFor={name}>{label}</label>
                    { type === "textarea" ? <textarea  ref={ref} type="textarea" name={name} className="border p-2 rounded w-full mt-2 bg-gray-300" {...props} /> : <input  ref={ref} type={type} name={name} {...props} /> }
            </>
        )
})

export default Input;