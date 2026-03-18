function RouteList({ routes, loading }) {
  if (loading) {
    return <div className="loading">⏳ Loading routes...</div>;
  }

  if (routes.length === 0) {
    return <div className="empty-state">No routes found 😔</div>;
  }

  return (
    <div className="route-list">
      <h3>🛣️ All Routes</h3>
      {routes.map((route) => (
        <div key={route.id} className="route-item">
          <strong>{route.routeNumber}</strong> 
          <span style={{float: 'right', color: '#7f8c8d'}}>
            Next: {route.nextArrival}
          </span>
        </div>
      ))}
    </div>
  );
}

export default RouteList;