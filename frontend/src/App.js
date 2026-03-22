import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer, Cell } from 'recharts';
import logo from './assets/light.png';
import axios from 'axios'
// --- Data and Constants ---
const url="http://127.0.0.1:8000/api/initial-data/"
//axios.get(url).then((res)=>console.log(res.data))
let chartData = [
  { name: 'Recent 1', value: ' ' }, 
  { name: 'Recent 2', value: ' ' }, 
  { name: 'Recent 3', value: ' ' }, 
  { name: 'Recent 4', value: ' ' },  
  { name: 'Recent 5', value: ' ' },   
];
axios.get(url).then((res) => {
  const data = res.data;

  // Update global chartData
  chartData = [
    { name: 'Recent 1', value: parseInt(data.set1.time.replace(/[^\d]/g, '')) },
    { name: 'Recent 2', value: parseInt(data.set2.time.replace(/[^\d]/g, '')) },
    { name: 'Recent 3', value: parseInt(data.set3.time.replace(/[^\d]/g, '')) },
    { name: 'Recent 4', value: parseInt(data.set4.time.replace(/[^\d]/g, '')) },
    { name: 'Recent 5', value: parseInt(data.set5.time.replace(/[^\d]/g, '')) }
  ];

  console.log("Updated chartData:", chartData);
});

const lightbulbImage = logo;

const barColors = ['#80DEEA', '#4FC3F7', '#29B6F6', '#0288D1'];
const BUBBLE_COUNT = 50; // How many bubbles to render

// --- Reusable Components ---

/**
 * The Bar Chart component using Recharts
 */
const CustomBarChart = () => (
    <ResponsiveContainer width="100%" height="100%">
        <BarChart
            data={chartData}
            margin={{ top: 40, right: 20, left: 10, bottom: 5 }}
        >
            <CartesianGrid stroke="rgba(255, 255, 255, 0.1)" vertical={false} />
            <XAxis 
              dataKey="name" 
              tick={{ fill: '#c0c0c0', fontSize: 14 }} 
              axisLine={false} 
              tickLine={false} 
              dy={10} 
            />
            <YAxis
                domain={[0, 20]}
                ticks={[0, 5, 10, 15, 20,25,30,35,40,45,50,55,60]}
                tick={{ fill: '#c0c0c0', fontSize: 14 }}
                axisLine={false}
                tickLine={false}
            />
            <Legend
                payload={
                    chartData.map((entry, index) => ({
                        value: entry.name,
                        type: 'circle',
                        id: entry.name,
                        color: barColors[index % barColors.length],
                    }))
                }
                iconSize={10}
                wrapperStyle={{ top: 0, right: 0 }}
                formatter={(value) => <span style={{ color: '#c0c0c0', marginLeft: 5 }}>{value}</span>}
            />
            <Bar dataKey="value" barSize={50} radius={[8, 8, 0, 0]}>
                {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
                ))}
            </Bar>
        </BarChart>
    </ResponsiveContainer>
);

/**
 * Animated background with floating bubbles
 */
const FloatingBubblesBackground = () => {
    const [bubbles, setBubbles] = useState([]);

    // Generate bubble data once on component mount
    useEffect(() => {
        const generatedBubbles = Array.from({ length: BUBBLE_COUNT }).map((_, i) => ({
            id: i,
            size: 20 + Math.random() * 80, // Size between 20px and 100px
            left: Math.random() * 100, // Horizontal position in %
            animationDuration: 10 + Math.random() * 10, // Duration between 10s and 20s
            animationDelay: Math.random() * 8, // Delay up to 8s
        }));
        setBubbles(generatedBubbles);
    }, []);

    return (
        <div style={styles.bubbleContainer}>
            {/* We inject keyframes animation directly with a style tag for simplicity */}
            <style>
                {`
                    @keyframes floatUp {
                        0% {
                            transform: translateY(0);
                            opacity: 1;
                        }
                        100% {
                            transform: translateY(-120vh);
                            opacity: 0;
                        }
                    }
                `}
            </style>
            {bubbles.map(bubble => (
                <div
                    key={bubble.id}
                    style={{
                        ...styles.bubble,
                        left: `${bubble.left}%`,
                        width: `${bubble.size}px`,
                        height: `${bubble.size}px`,
                        animationName: 'floatUp',
                        animationDuration: `${bubble.animationDuration}s`,
                        animationDelay: `${bubble.animationDelay}s`,
                    }}
                />
            ))}
        </div>
    );
};


// --- Main App Component ---

function App() {
  const on = async ()=> {
    const response = await fetch('http://localhost:8000/api/button-click/', {
      method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          },
            body: JSON.stringify({ command: 'on' }),
           });
           const datass = await response.json();
           console.log(datass.message);
           };
  const off = async ()=> {
    const response = await fetch('http://localhost:8000/api/button-click/', {
      method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          },
            body: JSON.stringify({ command: 'off' }),
           });
           const datass = await response.json();
           console.log(datass.message);
           };
  return (
    <div style={styles.appContainer}>
      <FloatingBubblesBackground />
      
      <div style={styles.dashboard}>
        
        {/* Left Panel: Controls */}
        <div style={styles.leftPanel}>
          <div style={{...styles.box, ...styles.imageBox}}>
            <img src={lightbulbImage} alt="light" style={styles.lightbulbImage} />
          </div>
          <div style={styles.box}>
            <p style={styles.controlText}>control</p>
            <div style={styles.buttonContainer}>
              <button style={{...styles.button, ...styles.onButton}} onClick={on}>ON</button>
              <button style={{...styles.button, ...styles.offButton}} onClick={off}>OFF</button>
            </div>
          </div>
        </div>

        {/* Dotted Separator */}
        <div style={styles.separator}></div>

        {/* Right Panel: Chart */}
        <div style={styles.rightPanel}>
          <CustomBarChart />
        </div>

      </div>
    </div>
  );
}


// --- Styles ---

const styles = {
  appContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#0a101f', // A dark base color for the background
    fontFamily: "'Segoe UI', 'Roboto', 'Oxygen', sans-serif",
    position: 'relative', // Needed for bubble positioning
    overflow: 'hidden', // Prevents scrollbars from bubbles
  },
  dashboard: {
    display: 'flex',
    width: '900px',
    height: '450px',
    borderRadius: '20px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
    overflow: 'hidden',
    position: 'relative', // To ensure it sits above the background
    zIndex: 1,
  },
  leftPanel: {
    flex: '0 0 260px',
    backgroundColor: '#1c2a48',
    padding: '25px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    justifyContent: 'center',
  },
  box: {
    backgroundColor: '#2a3959',
    borderRadius: '20px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageBox: {
    padding: '15px',
    border: '1px solid #4a5979',
  },
  lightbulbImage: {
    width: '100%',
    objectFit: 'contain',
    maxHeight: '150px',
  },
  controlText: {
    color: 'white',
    fontSize: '36px',
    fontWeight: 'bold',
    margin: '0 0 20px 0',
  },
  buttonContainer: {
    display: 'flex',
    gap: '20px',
  },
  button: {
    border: 'none',
    borderRadius: '25px',
    padding: '10px 35px',
    color: 'white',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
  },
  onButton: {
    backgroundColor: '#2ecc71',
  },
  offButton: {
    backgroundColor: '#e74c3c',
  },
  separator: {
    width: '2px',
    backgroundColor: '#1c2a48',
    backgroundImage: 'radial-gradient(circle at center, rgba(255, 255, 255, 0.4) 1px, transparent 1.5px)',
    backgroundSize: '2px 10px',
    backgroundPosition: 'center',
    backgroundRepeat: 'repeat-y',
  },
  rightPanel: {
    flex: 1,
    padding: '10px 20px 10px 10px',
    backgroundColor: '#282c44',
    backgroundImage: 'linear-gradient(135deg, #3a3f68, #1e2a47)',
    color: 'white',
  },
  // Bubble background styles
  bubbleContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0, // Sit behind the dashboard
  },
  bubble: {
    position: 'absolute',
    bottom: '-150px', // Start below the screen
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'linear',
  },
};

export default App;