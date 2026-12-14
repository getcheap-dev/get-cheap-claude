import { choices } from '../choice'
// Without JS each model retains its complete, horizontally scrollable source table.
const panels = [...document.querySelectorAll<HTMLElement>('section.pair[data-extra]')]
for (const panel of panels) {
  const controls = panel.querySelector<HTMLElement>('.controls')!
  const pickers = [...controls.querySelectorAll<HTMLElement>('.chooser')]
  const rows = [...panel.querySelectorAll('tr')].map(row => ({ row, cells: [...row.cells] }))
  function compare() {
    const selected = pickers.map(picker => Number(picker.dataset.value))
    for (const [index, picker] of pickers.entries()) {
      for (const option of choices(picker)) option.disabled = Number(option.dataset.value) === selected[1 - index]
    }
    for (const {row,cells} of rows) {
      row.replaceChildren(cells[0], ...selected.map(index => cells[index + 1]))
    }
  }
  controls.hidden = rows[0].cells.length <= 3
  controls.addEventListener('relay-choice', compare)
  panel.classList.add('ready')
  compare()
}
