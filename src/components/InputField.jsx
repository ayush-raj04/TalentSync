function InputField({ label, type, placeholder }) {

  return (

    <div className="mb-5">

      <label className="block mb-2 font-medium text-gray-700">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition"
      />

    </div>

  );

}

export default InputField;