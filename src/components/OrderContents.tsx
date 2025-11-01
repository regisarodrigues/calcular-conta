import { For, type Component } from 'solid-js';
import { formatPrice } from '../helpers';
import type { OrderItem } from '../interface/menuItem.interface';
interface OrderContentsProps {
  order: OrderItem[];
  onRemoveItem: (id: OrderItem['id']) => void;
}
const OrderContents: Component<OrderContentsProps> = (props) => {
  return (
    <div>
      <h2 class='text-3xl font-black '>Consumo</h2>
      <div class='mt-5 space-y-3'>
        <For each={props.order}>
          {(item: OrderItem) => (
            <div class='flex justify-between border-t border-gray-200 py-3 last-of-type:border-b items-center'>
              <div>
                <p class='text-lg'>
                  {item.name} - {formatPrice(+item.price.toFixed(2))}
                </p>
                <p class='font-black'>
                  Quantidade: {item.quantity} -{' '}
                  {formatPrice(+(+item.price * +item.quantity).toFixed(2))}
                </p>
              </div>
              <button
                class='bg-red-600 h-8 w-8 rounded-full text-white font-black cursor-pointer hover:bg-red-400'
                onClick={() => props.onRemoveItem(item.id)}
              >
                X
              </button>
            </div>
          )}
        </For>
      </div>
    </div>
  );
};

export default OrderContents;
