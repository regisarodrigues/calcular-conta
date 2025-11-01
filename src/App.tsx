// App.tsx
import { For, Show, type Component } from 'solid-js';
import MenuItem from './components/MenuItem';
import OrderContents from './components/OrderContents';
import OrderTotal from './components/OrderTotal';
import TipPercentageForm from './components/TipPercentageForm';
import { menuItems } from './data/db';
import { createOrder } from './lib';

const App: Component = () => {
  // 👇 crie uma única instância
  const order = createOrder();

  return (
    <>
      <header class='bg-teal-400 py-5'>
        <h1 class='text-center text-4xl font-black'>Efetuar Pedido</h1>
      </header>

      <main class='max-w-7xl mx-auto py-20 grid md:grid-cols-2'>
        <div class='p-5'>
          <h2 class='text-3xl font-black '>Menu</h2>
          <div class='mt-10 space-y-3'>
            <For each={menuItems}>
              {(item) => <MenuItem item={item} addItem={order.addItem} />}
            </For>
          </div>
        </div>

        <div class='border border-dashed border-slate-300 p-5 rounded-lg space-y-10'>
          <Show
            when={order.order().length > 0}
            fallback={
              <h2 class='text-2xl text-center font-black '>
                Nenhum item selecionado
              </h2>
            }
          >
            <OrderContents
              order={order.order()}
              onRemoveItem={order.removeItem}
            />

            <TipPercentageForm setTip={order.setTip} tip={order.tip()} />

            <OrderTotal
              order={order.order()}
              tip={order.tip()}
              onPlaceOrder={order.placeOrder}
            />
          </Show>
        </div>
      </main>
    </>
  );
};

export default App;
