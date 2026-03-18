function RouteDropdown({ routes, selectedRoute, setSelectedRoute }) {
  return (
    <select 
      value={selectedRoute}
      onChange={(e) => setSelectedRoute(e.target.value)}
    >
      <option value="">📍 Select Route</option>
      {routes.map((route) => (
        <option key={route.id} value={route.id}>
          {route.routeNumber}
        </option>
      ))}
    </select>
  );
}

export default RouteDropdown;