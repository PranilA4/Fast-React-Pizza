/* eslint-disable react/prop-types */
import { useDispatch } from "react-redux";
import Button from "../../UI/Button";
import { deleteItem } from "./cartSlice";

function DeleteItem({ pizzaId }) {
  const dispatch = useDispatch();

  function handleDeleteItem(pizzaId) {
    dispatch(deleteItem(pizzaId));
  }

  return (
    <Button type="small" onClick={() => handleDeleteItem(pizzaId)}>
      Delete
    </Button>
  );
}

export default DeleteItem;
