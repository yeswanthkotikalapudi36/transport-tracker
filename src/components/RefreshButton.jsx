function RefreshButton({ fetchRoutes, loading }) {
  return (
    <button onClick={fetchRoutes} disabled={loading}>
      {loading ? '🔄 Refreshing...' : '🔄 Refresh Data'}
    </button>
  );
}

export default RefreshButton;