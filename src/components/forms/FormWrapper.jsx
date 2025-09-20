const FormWrapper = ({ title, subtitle, children }) => {
  return (
    <div className="flex flex-col items-center mb-24 bg-white mt-12 px-4 sm:px-0">
      <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">
        {title}
      </h3>
      {subtitle && (
        <p className="text-gray-600 text-center mb-6 max-w-md">{subtitle}</p>
      )}

      <section className="bg-white p-6 w-full max-w-[370px] rounded-lg shadow-lg border border-gray-200">
        {children}
      </section>
    </div>
  );
};

export default FormWrapper;