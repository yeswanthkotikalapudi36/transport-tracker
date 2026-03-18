import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchRoutes = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/todos");
      const data = await res.json();
      const mappedRoutes = data.slice(0, 10).map((item, index) => ({
        id: item.id,
        routeNumber: `Route ${index + 1}`,
        nextArrival: new Date(Date.now() + (index + 1) * 60000).toLocaleTimeString(),
      }));
      setRoutes(mappedRoutes);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRoutes(); }, []);
  useEffect(() => {
    const interval = setInterval(fetchRoutes, 30000);
    return () => clearInterval(interval);
  }, []);

  const nextBus = routes.find(route => route.id === Number(selectedRoute));
  const filteredRoutes = routes.filter(route =>
    route.routeNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ 
      maxWidth: '800px', margin: '0 auto', padding: '30px', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      fontFamily: 'Segoe UI, sans-serif'
    }}>
      <div style={{
        background: 'white', borderRadius: '20px', padding: '30px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{textAlign: 'center', color: '#2c3e50', marginBottom: '30px'}}>
          🚌 Public Transport Tracker
        </h1>
        
        <input
          type="text"
          placeholder="🔍 Search routes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%', padding: '12px 20px', marginBottom: '20px',
            border: '2px solid #e1e5e9', borderRadius: '12px', fontSize: '16px'
          }}
        />

        <select 
          value={selectedRoute}
          onChange={(e) => setSelectedRoute(e.target.value)}
          style={{
            width: '100%', padding: '12px 20px', marginBottom: '20px',
            border: '2px solid #e1e5e9', borderRadius: '12px', fontSize: '16px'
          }}
        >
          <option>📍 Select Route</option>
          {routes.map(route => (
            <option key={route.id} value={route.id}>{route.routeNumber}</option>
          ))}
        </select>

        <button 
          onClick={fetchRoutes} 
          disabled={loading}
          style={{
            width: '100%', padding: '15px', background: '#ff6b6b',
            color: 'white', border: 'none', borderRadius: '12px',
            fontSize: '18px', fontWeight: '600', cursor: 'pointer'
          }}
        >
          {loading ? '🔄 Refreshing...' : '🔄 Refresh Data'}
        </button>

        {loading && (
          <p style={{textAlign: 'center', color: '#7f8c8d', fontSize: '18px', padding: '40px'}}>
            ⏳ Loading transport data...
          </p>
        )}
        
        {nextBus && (
          <div style={{
            background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
            padding: '25px', borderRadius: '15px', textAlign: 'center',
            margin: '20px 0', boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{color: '#2c3e50', marginBottom: '10px'}}>🚌 Next Arrival</h3>
            <p style={{fontSize: '1.5em', fontWeight: '600'}}>{nextBus.routeNumber}</p>
            <p style={{fontSize: '1.2em'}}>{nextBus.nextArrival}</p>
          </div>
        )}

        <h3 style={{color: '#2c3e50', margin: '20px 0 10px 0'}}>🛣️ All Routes</h3>
        
        {filteredRoutes.length === 0 && !loading ? (
          <p style={{textAlign: 'center', color: '#7f8c8d', fontSize: '18px', padding: '40px'}}>
            No routes found 😔
          </p>
        ) : (
          <div style={{ 
            background: 'white', 
            padding: '0', 
            borderRadius: '15px',
            border: '1px solid #e1e5e9',
            overflow: 'hidden'
          }}>
            {filteredRoutes.map((route, index) => (
              <div key={route.id} style={{
                padding: '15px 20px',
                background: 'white',
                border: 'none',
                borderBottom: index < filteredRoutes.length - 1 ? '1px solid #f1f3f4' : 'none'
              }}>
                <strong style={{fontSize: '1.1em', display: 'block'}}>{route.routeNumber}</strong>
                <span style={{
                  color: '#7f8c8d', 
                  fontSize: '1em',
                  display: 'block',
                  marginTop: '4px'
                }}>
                  Next: {route.nextArrival}
                </span>
              </div>
            ))}
          </div>
        )}

        {lastUpdated && (
          <p style={{
            textAlign: 'center', color: '#7f8c8d', marginTop: '30px',
            padding: '15px', background: 'rgba(255,255,255,0.8)',
            borderRadius: '10px', fontStyle: 'italic'
          }}>
            🕒 Last Updated: {lastUpdated} (Auto-refreshes every 30s)
          </p>
        )}
      </div>
    </div>
  );
}

export default App;