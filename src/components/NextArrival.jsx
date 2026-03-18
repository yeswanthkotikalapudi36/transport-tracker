function NextArrival({ nextBus }) {
  if (!nextBus) return null;

  return (
    <div className="next-arrival">
      <h3>🚌 Next Arriving</h3>
      <p>{nextBus.routeNumber}</p>
      <p>{nextBus.nextArrival}</p>
    </div>
  );
}

export default NextArrival;