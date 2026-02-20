import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';

/**
 * Reusable modal form that renders fields based on configuration.
 */
const ModalForm = ({
  isOpen,
  title,
  fields,
  defaultValues = {},
  submitLabel = 'Save',
  onClose,
  onSubmit,
  isSubmitting = false,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  if (!isOpen) return null;

  const handleFormSubmit = (values) => {
    onSubmit(values);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg mx-4">
        <div className="flex justify-between items-center border-b px-6 py-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            type="button"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="px-6 py-4 space-y-4">
          {fields.map((field) => {
            const { name, label, type, options, validation } = field;
            return (
              <div key={name} className="flex flex-col space-y-1">
                {type !== 'checkbox' && (
                  <label htmlFor={name} className="text-sm font-medium text-gray-700">
                    {label}
                  </label>
                )}
                {type === 'select' ? (
                  <select
                    id={name}
                    className="border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    {...register(name, validation)}
                  >
                    <option value="">Select {label}</option>
                    {options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : type === 'checkbox' ? (
                  <label className="inline-flex items-center space-x-2">
                    <input
                      id={name}
                      type="checkbox"
                      className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      {...register(name, validation)}
                    />
                    <span className="text-sm text-gray-700">{label}</span>
                  </label>
                ) : (
                  <input
                    id={name}
                    type={type}
                    className="border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    {...register(name, validation)}
                  />
                )}
                {errors[name] && (
                  <p className="text-xs text-red-600">{errors[name].message}</p>
                )}
              </div>
            );
          })}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 text-sm rounded-md bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {isSubmitting ? 'Saving...' : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalForm;

