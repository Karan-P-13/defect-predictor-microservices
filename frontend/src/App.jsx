import { useState } from 'react';
import './App.css';

function App() {
  const [metrics, setMetrics] = useState({
    className: 'AuthenticationService',
    linesOfCode: 120,
    cyclomaticComplexity: 8,
    couplingBetweenObjects: 5,
    lackOfCohesion: 2
  });
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setMetrics({ ...metrics, [e.target.name]: e.target.value });
  };

  const analyzeCode = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:8080/api/java/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          className: metrics.className,
          linesOfCode: Number(metrics.linesOfCode),
          cyclomaticComplexity: Number(metrics.cyclomaticComplexity),
          couplingBetweenObjects: Number(metrics.couplingBetweenObjects),
          lackOfCohesion: Number(metrics.lackOfCohesion)
        })
      });
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("Connection failed. Are Java and Python servers running?");
    }
    setLoading(false);
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.iconWrapper}>🐛</div>
          <h1 style={styles.title}>Defect Predictor ML</h1>
          <p style={styles.subtitle}>Enter Java class metrics to simulate bug probability.</p>
        </div>

        <form onSubmit={analyzeCode} style={styles.form}>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Class Name</label>
            <input 
              type="text" 
              name="className" 
              value={metrics.className} 
              onChange={handleChange} 
              style={styles.input} 
            />
          </div>

          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Lines of Code</label>
              <input 
                type="number" 
                name="linesOfCode" 
                value={metrics.linesOfCode} 
                onChange={handleChange} 
                style={styles.input} 
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Cyclomatic Complexity</label>
              <input 
                type="number" 
                name="cyclomaticComplexity" 
                value={metrics.cyclomaticComplexity} 
                onChange={handleChange} 
                style={styles.input} 
              />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Coupling (CBO)</label>
              <input 
                type="number" 
                name="couplingBetweenObjects" 
                value={metrics.couplingBetweenObjects} 
                onChange={handleChange} 
                style={styles.input} 
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Cohesion (LCOM)</label>
              <input 
                type="number" 
                name="lackOfCohesion" 
                value={metrics.lackOfCohesion} 
                onChange={handleChange} 
                style={styles.input} 
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading} 
            style={{...styles.button, ...(loading ? styles.buttonDisabled : {})}}
          >
            {loading ? "Analyzing Pipeline..." : "Predict Defect Probability"}
          </button>
        </form>

        {result && (
          <div style={styles.resultCard}>
            <div style={styles.resultHeader}>
              <h2 style={styles.resultTitle}>Analysis Complete</h2>
              <span style={{
                ...styles.badge, 
                backgroundColor: result.probability > 0.5 ? 'rgba(248, 81, 73, 0.15)' : 'rgba(46, 160, 67, 0.15)',
                color: result.probability > 0.5 ? '#f85149' : '#3fb950'
              }}>
                {result.prediction}
              </span>
            </div>
            
            <div style={styles.probabilityWrapper}>
              <span style={styles.probabilityLabel}>Defect Probability</span>
              <span style={styles.probabilityValue}>{(result.probability * 100).toFixed(1)}%</span>
            </div>

            {result.shapValues && (
              <div style={styles.shapSection}>
                <h3 style={styles.shapTitle}>Top Feature Impacts</h3>
                <div style={styles.shapList}>
                  {Object.entries(result.shapValues).map(([feature, impact]) => (
                    <div key={feature} style={styles.shapRow}>
                      <span style={styles.shapFeature}>{feature}</span>
                      <span style={{
                        ...styles.shapImpact, 
                        color: impact > 0 ? '#f85149' : '#3fb950'
                      }}>
                        {impact > 0 ? '+' : ''}{impact.toFixed(3)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Professional CSS-in-JS Styling Engine
const styles = {
  pageWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    minHeight: '100vh',
    width: '100vw',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0d1117', // Deep sophisticated dark background
    color: '#c9d1d9',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    padding: '20px',
    boxSizing: 'border-box',
  },
  card: {
    backgroundColor: '#161b22',
    border: '1px solid #30363d',
    borderRadius: '16px',
    padding: '40px',
    width: '100%',
    maxWidth: '560px',
    boxShadow: '0 24px 48px rgba(0,0,0,0.4)',
    boxSizing: 'border-box',
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  iconWrapper: {
    fontSize: '40px',
    marginBottom: '12px',
  },
  title: {
    margin: '0 0 8px 0',
    fontSize: '28px',
    fontWeight: '600',
    color: '#ffffff',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    margin: 0,
    fontSize: '15px',
    color: '#8b949e',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  row: {
    display: 'flex',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1,
  },
  label: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#8b949e',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  input: {
    backgroundColor: '#0d1117',
    border: '1px solid #30363d',
    color: '#ffffff',
    padding: '12px 16px',
    borderRadius: '8px',
    fontSize: '15px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  button: {
    backgroundColor: '#1f6feb',
    color: '#ffffff',
    border: 'none',
    padding: '14px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'background-color 0.2s',
  },
  buttonDisabled: {
    backgroundColor: '#1f6feb80',
    cursor: 'not-allowed',
  },
  resultCard: {
    marginTop: '32px',
    backgroundColor: '#0d1117',
    border: '1px solid #30363d',
    borderRadius: '12px',
    padding: '24px',
    animation: 'fadeIn 0.5s ease-in-out',
  },
  resultHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  resultTitle: {
    margin: 0,
    fontSize: '18px',
    fontWeight: '600',
    color: '#ffffff',
  },
  badge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  probabilityWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '20px',
    borderBottom: '1px solid #30363d',
    marginBottom: '20px',
  },
  probabilityLabel: {
    fontSize: '15px',
    color: '#8b949e',
  },
  probabilityValue: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#ffffff',
  },
  shapTitle: {
    margin: '0 0 16px 0',
    fontSize: '14px',
    fontWeight: '600',
    color: '#8b949e',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  shapList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  shapRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#161b22',
    padding: '10px 16px',
    borderRadius: '6px',
  },
  shapFeature: {
    fontSize: '14px',
    color: '#c9d1d9',
  },
  shapImpact: {
    fontSize: '14px',
    fontWeight: '600',
    fontFamily: 'monospace',
  }
};

export default App;