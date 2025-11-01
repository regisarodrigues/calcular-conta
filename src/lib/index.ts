import { createSignal } from 'solid-js';
import type { OrderItem } from '../interface/menuItem.interface';

export function createOrder() {
  // Estado reativo (sinais)
  const [order, setOrder] = createSignal<OrderItem[]>([]);
  const [tip, setTip] = createSignal(0);

  // Adiciona um item ao pedido
  const addItem = (item: OrderItem) => {
    setOrder((prev) => {
      const existing = prev.find((i) => i.id === item.id);

      if (existing) {
        // Atualiza a quantidade do item existente
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: (i.quantity || 1) + 1 } : i
        );
      }

      // Adiciona um novo item com quantity inicial
      return [...prev, { ...item, quantity: item.quantity || 1 }];
    });
  };

  // Remove um item pelo ID
  const removeItem = (id: OrderItem['id']) => {
    setOrder((prev) => prev.filter((item) => item.id !== id));
  };

  // Limpa o pedido e a gorjeta
  const placeOrder = () => {
    setOrder([]);
    setTip(0);
  };

  // Retorna os sinais e ações
  return {
    order,
    setOrder,
    tip,
    setTip,
    addItem,
    removeItem,
    placeOrder,
  };
}
