import { useRef } from "react";
import Input from "./Input";
import Modal from "./Modal";

export default function NewProject({ onAdd, onCancel }) {
  const modalRef = useRef();

  const titleRef = useRef();
  const descriptionRef = useRef();
  const dueDateRef = useRef();

  function handleSave() {
    const inputTitle = titleRef.current.value;
    const inputDescription = descriptionRef.current.value;
    const inputDueDate = dueDateRef.current.value;

    if (
      inputTitle.trim() === "" ||
      inputDescription.trim() === "" ||
      inputDueDate.trim() === ""
    ) {
      modalRef.current.open();
      return;
    }

    onAdd({
      title: inputTitle,
      description: inputDescription,
      dueDate: inputDueDate,
    });
  }

  return (
    <>
      <Modal ref={modalRef} buttonCaption="Ok">
        <h2 className="text-xl font-bold text-stone-700 my-4">
          Invalid Input!
        </h2>
        <p className="text-stone-600 mb-4">
          Oops ... Looks like you forgot to enter a value.
        </p>
        <p className="text-stone-600 mb-4">
          Please make sure you provide a valid value for every input field.
        </p>
      </Modal>

      <div className="w-[35rem] mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button
              className="px-4 py-2 text-xs md:text-base rounded-md bg-stone-300 text-stone-900 hover:bg-stone-200 hover:text-stone-700"
              onClick={onCancel}
            >
              Cancel
            </button>
          </li>
          <li>
            <button
              className="px-6 py-2 text-xs md:text-base rounded-md bg-stone-700 text-stone-200 hover:bg-stone-900 hover:text-stone-300"
              onClick={handleSave}
            >
              Save
            </button>
          </li>
        </menu>
        <div>
          <Input type="text" ref={titleRef} label="Title" />
          <Input ref={descriptionRef} label="Description" textarea />
          <Input type="date" ref={dueDateRef} label="Due Date" />
        </div>
      </div>
    </>
  );
}
