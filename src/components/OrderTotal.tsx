import { createMemo, type Component } from 'solid-js';
import { formatPrice } from '../helpers';
import type { OrderItem } from '../interface/menuItem.interface';

interface OrderContentsProps {
  order: OrderItem[];
  tip: number;
  onPlaceOrder: () => void;
}
const OrderTotal: Component<OrderContentsProps> = (props) => {
  const subTotalAmount = createMemo(() => {
    return props.order.reduce((acc, item) => {
      return acc + item.price * item.quantity;
    }, 0);
  });
  const tipAmount = createMemo(() => {
    return subTotalAmount() * props.tip;
  });

  const totalAmount = createMemo(() => {
    return subTotalAmount() + tipAmount();
  });

  return (
    <>
      <div class='space-y-3'>
        <h2 class='text-2xl font-black '>Total e Taxa de Serviços</h2>
        <p>
          SubTotal à pagar:{' '}
          <span class='font-bold'>{formatPrice(+subTotalAmount())}</span>
        </p>
        <p>
          Taxa de Serviços:{' '}
          <span class='font-bold'>{formatPrice(+tipAmount())}</span>
        </p>
        <p>
          Total à pagar:{' '}
          <span class='font-bold'>{formatPrice(+totalAmount())}</span>
        </p>
      </div>
      <button
        class='bg-teal-400 hover:bg-teal-300 p-3 text-lg rounded-lg w-full text-white font-bold mt-10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
        disabled={totalAmount() === 0}
        onClick={() => props.onPlaceOrder()}
      >
        Salvar Pedido
      </button>
    </>
  );
};

export default OrderTotal;
