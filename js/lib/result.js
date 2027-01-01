/** The result of a hunt as a text to share. */
export function resultText({ floors, caught, cards, hints, alarms, extra, model, way, personas, version }) {
  const played = cards.filter(({ floor }) => floors.includes(floor));
  const found = (list) => list.filter(({ number }) => caught.includes(number)).length;
  const byFloor = floors.map((floor) => {
    const onFloor = played.filter((card) => card.floor === floor);
    return `${floor} ${found(onFloor)}/${onFloor.length}`;
  });
  const lines = [
    `Appwalk Bug Hunt: ${found(played)} of ${played.length} bugs`,
    byFloor.join(', '),
    `False alarms: ${alarms}, hints used: ${hints}${extra > 0 ? `, bonus bugs: ${extra}` : ''}`,
    `Model: ${model || '?'} (${way})`,
    `Personas: ${personas || '?'}`,
    `Appwalk: ${version || '?'}`,
  ];
  return lines.join('\n');
}
