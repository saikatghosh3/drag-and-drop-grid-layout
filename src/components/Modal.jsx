import { Fragment } from "react";
import { Transition } from "@headlessui/react";

function Modal({ isOpen, onClose, itemId }) {
  return (
    <Transition show={isOpen} as={Fragment}>
     
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <Transition.Child
          as={Fragment}
          enter="transition-opacity duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-50"
          leave="transition-opacity duration-200"
          leaveFrom="opacity-50"
          leaveTo="opacity-0"
        >
          <div
            className="absolute inset-0 bg-black"
            onClick={onClose}
          />
        </Transition.Child>

       
        <Transition.Child
          as={Fragment}
          enter="transition-transform duration-300"
          enterFrom="scale-95 opacity-0"
          enterTo="scale-100 opacity-100"
          leave="transition-transform duration-200"
          leaveFrom="scale-100 opacity-100"
          leaveTo="scale-95 opacity-0"
        >
          <div
            className="relative bg-white rounded-xl shadow-xl w-full max-w-md p-6 z-50"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header  for model */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Item Details</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-3xl font-bold leading-none"
              >
                &times;
              </button>
            </div>

            
            <div className="mb-6 text-gray-700">
              <p>
                <span className="font-semibold">Item ID:</span> {itemId}
              </p>
            </div>


            <button
              onClick={onClose}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200"
            >
              Close
            </button>
          </div>
        </Transition.Child>
      </div>
    </Transition>
  );
}

export default Modal;

