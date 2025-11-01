import { For, type Component } from 'solid-js';

const tipOptions = [
  {
    id: 'tip-10',
    value: 0.1,
    label: '10%',
  },
  {
    id: 'tip-20',
    value: 0.2,
    label: '20%',
  },
  {
    id: 'tip-50',
    value: 0.5,
    label: '50%',
  },
];

interface TipPercentageFormProps {
  setTip: (tip: number) => void;
  tip: number;
}

const TipPercentageForm: Component<TipPercentageFormProps> = (props) => {
  return (
    <div>
      <h3 class='text-2xl font-black '>Taxa de Serviços</h3>
      <form>
        <For each={tipOptions}>
          {(tipOption) => (
            <div class='flex items-center gap-2'>
              <label for={tipOption.id}>{tipOption.label}</label>
              <input
                type='radio'
                id={tipOption.id}
                name='tip'
                value={tipOption.value}
                onChange={(e) => props.setTip(+e.currentTarget.value)}
                checked={props.tip === tipOption.value}
              />
            </div>
          )}
        </For>
      </form>
    </div>
  );
};

export default TipPercentageForm;
