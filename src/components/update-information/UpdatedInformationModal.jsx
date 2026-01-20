import React from "react";
import { useContact } from "../ContactContext";

const UpdatedInformationModal = ({ isOpen, contact, onClose }) => {
  const {
    firstNameEditRef,
    lastNameEditRef,
    emailEditRef,
    phoneEditRef,
    handleEditSubmit,
    editAddressRef,
  } = useContact();

  if (!isOpen || !contact) return null;
  console.log("contact id", contact.id);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      {/* Modal Box */}
      <div className="bg-white shadow rounded-lg w-full max-w-2xl mx-4">
        {/* Card Header */}
        <div className="border-b px-6 py-4 font-semibold text-gray-700">
          Update your Contact
        </div>

        {/* Card Body */}
        <div className="p-6 space-y-4">
          {/* First Name */}
          <div className="flex flex-col md:flex-row">
            <label className="md:w-1/4 font-medium text-gray-700 mb-1 md:mb-0">
              First Name
            </label>
            <div className="md:w-3/4">
              <input
                ref={firstNameEditRef}
                type="text"
                className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Last Name */}
          <div className="flex flex-col md:flex-row">
            <label className="md:w-1/4 font-medium text-gray-700 mb-1 md:mb-0">
              Last Name
            </label>
            <div className="md:w-3/4">
              <input
                ref={lastNameEditRef}
                type="text"
                className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col md:flex-row">
            <label className="md:w-1/4 font-medium text-gray-700 mb-1 md:mb-0">
              Email
            </label>
            <div className="md:w-3/4">
              <input
                ref={emailEditRef}
                type="email"
                className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="flex flex-col md:flex-row">
            <label className="md:w-1/4 font-medium text-gray-700 mb-1 md:mb-0">
              Phone
            </label>
            <div className="md:w-3/4">
              <input
                ref={phoneEditRef}
                type="text"
                className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Address */}
          <div className="flex flex-col md:flex-row">
            <label className="md:w-1/4 font-medium text-gray-700 mb-1 md:mb-0">
              Address
            </label>
            <div className="md:w-3/4">
              <textarea
                ref={editAddressRef}
                rows="3"
                className="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <hr />

          {/* Actions */}
          <div className="flex gap-3 md:ml-[25%]">
            <button
              onClick={() => {
                (handleEditSubmit(contact), onClose());
              }}
              type="submit"
              className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Save
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2 border border-gray-400 text-gray-600 rounded hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdatedInformationModal;
