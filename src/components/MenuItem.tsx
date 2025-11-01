import type { Component } from 'solid-js';
import { formatPrice } from '../helpers';
import type { IMenuItem, OrderItem } from '../interface/menuItem.interface';

interface MenuItemProps {
  item: IMenuItem;
  addItem: (item: OrderItem) => void;
}

const MenuItem: Component<MenuItemProps> = (props) => {
  return (
    <button
      class='border-2 border-teal-400 hover:bg-teal-200 p-3 text-lg rounded-lg flex justify-between w-full'
      onClick={() => props.addItem({ ...props.item, quantity: 1 })}
    >
      <p>{props.item.name}</p>
      <p class='font-black'>{formatPrice(+props.item.price.toFixed(2))}</p>
    </button>
  );
};

export default MenuItem;
