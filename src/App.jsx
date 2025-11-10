
import React, { useRef, useState } from "react";

export default function App() {
  const [phones, setPhones] = useState([
    { name: `iphone 11`, price: 200, qty: 2 },
    { name: `iphone 12`, price: 300, qty: 5 },
    { name: `iphone 13`, price: 500, qty: 4 },
  ]);
  const [newPhoneModalIndex, setnewPhoneModalIndex] = useState(false);
  // Add Phone
  let nameInput = useRef();
  let priceInput = useRef();
  let qtyInput = useRef();
  const addNewPhone = () => {
    let newPhone = {
      name: nameInput.current.value,
      price: +priceInput.current.value,
      qty: +qtyInput.current.value,
    };
    let copy = [...phones];
    copy.push(newPhone);
    setPhones(copy);
    alert(`Phone New Added`);
    setnewPhoneModalIndex(false);
  };
  // Remove Phone
  const removePhone = (index) => {
    let comfirm = confirm(`هل عاوز تمسح الفون`);
    if (comfirm == true) {
      let copy = [...phones];
      copy.splice(index, 1);
      setPhones(copy);
    }
  };

  return (
    <div className="w-full h-dvh flex justify-center ">
      <div className=" container  px-5">
        <div className="w-full  ">
          <button
            className=" btn btn-primary w-1/8 "
            onClick={() => setnewPhoneModalIndex(true)}
          >
            Add New Phone
          </button>
          <table className=" table">
            <thead>
              <tr>
                <th>#</th>
                <th>item name</th>
                <th>itme price</th>
                <th>itme qty</th>
                <th>itme total</th>
              </tr>
            </thead>
            <tbody>
              {phones.map((el, index) => {
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{el.name}</td>
                    <td>{el.price} $</td>
                    <td>{el.qty}</td>
                    <td>{el.price * el.qty}</td>
                    <td>
                      <button className="btn btn-warning w-1/5  mx-3">
                        Edit
                      </button>
                      <button
                        className="btn btn-error w-1/5"
                        onClick={() => {
                          removePhone(index);
                        }}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {newPhoneModalIndex && (
        <div
          className=" w-full h-dvh bg-[#111111c2] fixed top-0 left-0 flex justify-center items-center"
          onClick={() => {
            let conf = confirm(`Are you sure you want to exit ?`);
            conf && setnewPhoneModalIndex(false);
          }}
        >
          <div
            className=" animate__animated  animate__fadeInDownBig w-[500px] p-4 bg-gray-700 flex flex-col gap-4  "
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            <h2>Enter Phone</h2>
            <input
              className="shadow rounded-2xl bg-gray-900 p-2"
              type="text"
              placeholder="Enter phone name"
              ref={nameInput}
            />
            <input
              className="shadow rounded-2xl bg-gray-900 p-2"
              type="number"
              placeholder="Enter Price phone"
              ref={priceInput}
            />
            <input
              className=" shadow rounded-2xl bg-gray-900 p-2 "
              type="number"
              placeholder="Enter qty phone "
              ref={qtyInput}
            />
            <button className="btn btn-primary" onClick={addNewPhone}>
              save
            </button>
          </div>
        </div>
      )}
      <button
        className="btn"
        onClick={() => document.getElementById("my_modal_1").showModal()}
      >
        open modal
      </button>
      <dialog id="my_modal_1" className="modal ">
        <div className="modal-box">
          <div className="modal-action ">
            <form className="w-full flex flex-col   gap-3 " method="dialog   ">
              <h2>Edit Phone</h2>
              <input
                className="w-full shadow rounded-2xl bg-gray-900 p-2"
                type="text"
                placeholder="Enter phone name"
                ref={nameInput}
              />
              <input
                className="w-full shadow rounded-2xl bg-gray-900 p-2"
                type="number"
                placeholder="Enter Price phone"
                ref={priceInput}
              />
              <input
                className="w-full shadow rounded-2xl bg-gray-900 p-2 "
                type="number"
                placeholder="Enter qty phone "
                ref={qtyInput}
              />
              <button className="btn text-white">save</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
}



