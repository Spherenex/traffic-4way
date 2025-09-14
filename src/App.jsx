// import React, { useState, useEffect } from 'react';
// import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

// const TheftDetectionDashboard = () => {
//   const [sensorData, setSensorData] = useState({
//     '1_V': 0,
//     '2_T': 0,
//     '3_P': 0,
//     '4_E': 0
//   });
//   const [alertData, setAlertData] = useState({
//     '1_Theft_Detection': 'Loading...'
//   });
//   const [isLoading, setIsLoading] = useState(true);
//   const [lastUpdated, setLastUpdated] = useState(null);
//   const [connectionStatus, setConnectionStatus] = useState('connecting');
//   const [historicalData, setHistoricalData] = useState({
//     '1_V': [],
//     '2_T': [],
//     '3_P': [],
//     '4_E': []
//   });

//   // Firebase REST API configuration
//   const FIREBASE_URL = 'https://self-balancing-7a9fe-default-rtdb.firebaseio.com';
//   const DATA_PATH = '17_KS5284_Theft';

//   // Update historical data for charts
//   const updateHistoricalData = (newSensorData) => {
//     const timestamp = new Date().toLocaleTimeString('en-US', {
//       hour12: false,
//       hour: '2-digit',
//       minute: '2-digit',
//       second: '2-digit'
//     });

//     setHistoricalData(prev => {
//       const updated = { ...prev };

//       Object.keys(newSensorData).forEach(key => {
//         const currentData = updated[key] || [];
//         const newDataPoint = {
//           time: timestamp,
//           value: parseFloat(newSensorData[key]) || 0,
//           timestamp: Date.now()
//         };

//         // Keep only last 20 data points for smooth visualization
//         const newArray = [...currentData, newDataPoint].slice(-20);
//         updated[key] = newArray;
//       });

//       return updated;
//     });
//   };

//   // Fetch data using Firebase REST API
//   const fetchFirebaseData = async () => {
//     try {
//       setIsLoading(true);
//       setConnectionStatus('connecting');
//       console.log('Fetching from Firebase REST API...');

//       const response = await fetch(`${FIREBASE_URL}/${DATA_PATH}.json`);

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
//       console.log('Firebase REST API data received:', data);

//       if (data) {
//         // Update sensor data
//         if (data['1_Sensor_Data']) {
//           console.log('Updating sensor data:', data['1_Sensor_Data']);
//           setSensorData(data['1_Sensor_Data']);
//           updateHistoricalData(data['1_Sensor_Data']);
//         } else {
//           console.log('No 1_Sensor_Data found. Available keys:', Object.keys(data));
//         }

//         // Update alert data
//         if (data['2_Alert']) {
//           console.log('Updating alert data:', data['2_Alert']);
//           console.log('Alert data type:', typeof data['2_Alert']['1_Theft_Detection']);
//           console.log('Alert data value:', data['2_Alert']['1_Theft_Detection']);
//           setAlertData(data['2_Alert']);
//         } else {
//           console.log('No 2_Alert found. Available keys:', Object.keys(data));
//         }

//         setLastUpdated(new Date());
//         setConnectionStatus('connected');
//       } else {
//         console.log("No data available at path:", DATA_PATH);
//         setConnectionStatus('no-data');
//       }
//     } catch (error) {
//       console.error('Error fetching Firebase data:', error);
//       setConnectionStatus('error');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Fetch data on component mount and set up polling
//   useEffect(() => {
//     fetchFirebaseData();

//     // Poll for updates every 1 second
//     const interval = setInterval(fetchFirebaseData, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   const getSensorLabel = (key) => {
//     const labels = {
//       '1_V': 'Voltage',
//       '2_T': 'Temperature',
//       '3_P': 'Pressure',
//       '4_E': 'Energy'
//     };
//     return labels[key] || key;
//   };

//   const getSensorUnit = (key) => {
//     const units = {
//       '1_V': 'V',
//       '2_T': '°C',
//       '3_P': 'bar',
//       '4_E': 'kWh'
//     };
//     return units[key] || '';
//   };

//   const getSensorIcon = (key) => {
//     const icons = {
//       '1_V': '⚡',
//       '2_T': '🌡️',
//       '3_P': '🔧',
//       '4_E': '💡'
//     };
//     return icons[key] || '📊';
//   };

//   const getSensorPercentage = (key, value) => {
//     const maxValues = {
//       '1_V': 5.0,
//       '2_T': 2.0,
//       '3_P': 3.0,
//       '4_E': 0.1
//     };
//     return Math.min((value / maxValues[key]) * 100, 100);
//   };

//   const getSensorColor = (key) => {
//     const colors = {
//       '1_V': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       '2_T': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
//       '3_P': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
//       '4_E': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
//     };
//     return colors[key] || 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)';
//   };

//   const getSensorRange = (key) => {
//     const ranges = {
//       '1_V': '0-5V',
//       '2_T': '0-2°C',
//       '3_P': '0-3 bar',
//       '4_E': '0-0.1 kWh'
//     };
//     return ranges[key] || '';
//   };

//   const getAlertStatus = () => {
//     const status = alertData['1_Theft_Detection'];
//     if (!status) return 'alert';

//     const statusString = typeof status === 'string' ? status : String(status);
//     return statusString.toLowerCase().includes('no_theft') || statusString.toLowerCase().includes('no theft') ? 'safe' : 'alert';
//   };

//   return (
//     <div style={styles.container}>
//       {/* Modern Header with Glassmorphism */}
//       <div style={styles.header}>
//         <div style={styles.headerContent}>
//           <div style={styles.logoSection}>
//             <div style={styles.logo}>🛡️</div>
//             <div>
//               <h1 style={styles.title}>Theft detection dashboard</h1>
//               <div style={styles.subtitle}>Advanced Theft Detection System</div>
//             </div>
//           </div>
//           <div style={styles.systemBadge}>
//             <span style={styles.systemLabel}>System ID</span>
//             <span style={styles.systemValue}>KS5284</span>
//           </div>
//         </div>

//         {/* Connection Status Bar */}
//         <div style={styles.statusBar}>
//           <div style={{
//             ...styles.connectionStatus,
//             ...(connectionStatus === 'connected' ? styles.statusConnected :
//               connectionStatus === 'connecting' ? styles.statusConnecting : styles.statusError)
//           }}>
//             <div style={styles.statusDot}></div>
//             {connectionStatus === 'connected' ? 'System Online' :
//               connectionStatus === 'connecting' ? 'Connecting...' :
//                 connectionStatus === 'error' ? 'Connection Lost' :
//                   'No Data Signal'}
//           </div>
//           {lastUpdated && (
//             <div style={styles.lastUpdate}>
//               Last sync: {lastUpdated.toLocaleTimeString()}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Alert Panel with Dynamic Animation */}
//       <div style={{
//         ...styles.alertPanel,
//         ...(getAlertStatus() === 'safe' ? styles.alertSafe : styles.alertDanger)
//       }}>
//         <div style={styles.alertIndicator}>
//           <div style={styles.alertIcon}>
//             {getAlertStatus() === 'safe' ? '✅' : '🚨'}
//           </div>
//           <div style={styles.pulseRing}></div>
//         </div>
//         <div style={styles.alertInfo}>
//           <h2 style={styles.alertTitle}>
//             {getAlertStatus() === 'safe' ? 'SECURE' : 'ALERT'}
//           </h2>
//           <p style={styles.alertMessage}>
//             {typeof alertData['1_Theft_Detection'] === 'string'
//               ? alertData['1_Theft_Detection'].replace(/_/g, ' ').toUpperCase()
//               : alertData['1_Theft_Detection'] || 'SYSTEM INITIALIZING'}
//           </p>
//         </div>
//       </div>

//       {/* Modern Sensor Grid */}
//       <div style={styles.sensorSection}>
//         <h2 style={styles.sectionHeader}>
//           <span style={styles.sectionIcon}>📊</span>
//           Live Sensor Metrics
//         </h2>
//         <div style={styles.sensorGrid}>
//           {Object.entries(sensorData).map(([key, value]) => (
//             <div key={key} style={styles.sensorCard}>
//               <div style={styles.cardHeader}>
//                 <div style={styles.cardIcon}>{getSensorIcon(key)}</div>
//                 <div style={styles.cardTitle}>{getSensorLabel(key)}</div>
//               </div>

//               <div style={styles.valueContainer}>
//                 <div style={styles.mainValue}>
//                   {isLoading && lastUpdated === null ? (
//                     <div style={styles.loadingSpinner}></div>
//                   ) : (
//                     <>
//                       <span style={styles.valueNumber}>{value}</span>
//                       <span style={styles.valueUnit}>{getSensorUnit(key)}</span>
//                     </>
//                   )}
//                 </div>
//                 <div style={styles.valueRange}>{getSensorRange(key)}</div>
//               </div>

//               {/* Circular Progress Indicator */}
//               <div style={styles.progressContainer}>
//                 <svg style={styles.progressSvg} viewBox="0 0 36 36">
//                   <path
//                     style={styles.progressTrack}
//                     d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
//                   />
//                   <path
//                     style={{
//                       ...styles.progressFill,
//                       stroke: `url(#gradient-${key})`,
//                       strokeDasharray: `${getSensorPercentage(key, value)}, 100`
//                     }}
//                     d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
//                   />
//                   <defs>
//                     <linearGradient id={`gradient-${key}`} x1="0%" y1="0%" x2="100%" y2="100%">
//                       <stop offset="0%" stopColor={key === '1_V' ? '#667eea' : key === '2_T' ? '#f093fb' : key === '3_P' ? '#4facfe' : '#43e97b'} />
//                       <stop offset="100%" stopColor={key === '1_V' ? '#764ba2' : key === '2_T' ? '#f5576c' : key === '3_P' ? '#00f2fe' : '#38f9d7'} />
//                     </linearGradient>
//                   </defs>
//                 </svg>
//                 <div style={styles.progressText}>
//                   {Math.round(getSensorPercentage(key, value))}%
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Real-time Charts with Recharts */}
//       <div style={styles.chartSection}>
//         <h2 style={styles.sectionHeader}>
//           <span style={styles.sectionIcon}>📈</span>
//           Real-time Trends
//         </h2>
//         <div style={styles.chartsGrid}>
//           {Object.entries(sensorData).map(([key, value]) => (
//             <div key={key} style={styles.chartCard}>
//               <div style={styles.chartHeader}>
//                 <span style={styles.chartIcon}>{getSensorIcon(key)}</span>
//                 <span style={styles.chartTitle}>{getSensorLabel(key)} Trend</span>
//               </div>

//               <div style={styles.sparklineContainer}>
//                 <ResponsiveContainer width="100%" height={60}>
//                   <LineChart data={historicalData[key] || []}>
//                     <XAxis
//                       dataKey="time"
//                       hide
//                     />
//                     <YAxis
//                       hide
//                       domain={['dataMin - 0.1', 'dataMax + 0.1']}
//                     />
//                     <Tooltip
//                       labelStyle={{ color: '#333' }}
//                       contentStyle={{
//                         background: 'rgba(255, 255, 255, 0.95)',
//                         border: 'none',
//                         borderRadius: '8px',
//                         boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
//                       }}
//                       formatter={(value, name) => [
//                         `${value.toFixed(2)} ${getSensorUnit(key)}`,
//                         getSensorLabel(key)
//                       ]}
//                     />
//                     <Line
//                       type="monotone"
//                       dataKey="value"
//                       stroke={key === '1_V' ? '#667eea' : key === '2_T' ? '#f093fb' : key === '3_P' ? '#4facfe' : '#43e97b'}
//                       strokeWidth={2}
//                       dot={false}
//                       activeDot={{
//                         r: 4,
//                         fill: key === '1_V' ? '#667eea' : key === '2_T' ? '#f093fb' : key === '3_P' ? '#4facfe' : '#43e97b',
//                         strokeWidth: 0
//                       }}
//                     />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>

//               <div style={styles.chartValue}>
//                 <span style={styles.currentLabel}>Current:</span>
//                 <span style={styles.currentValue}>{value} {getSensorUnit(key)}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Control Panel */}
//       <div style={styles.controlPanel}>
//         <button
//           style={{
//             ...styles.refreshButton,
//             ...(isLoading ? styles.refreshButtonLoading : {})
//           }}
//           onClick={fetchFirebaseData}
//           disabled={isLoading}
//         >
//           <span style={styles.buttonIcon}>🔄</span>
//           {isLoading ? 'Refreshing...' : 'Refresh Data'}
//         </button>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     maxWidth: '1400px',
//     margin: '0 auto',
//     padding: '20px',
//     fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',
//     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//     minHeight: '100vh',
//     position: 'relative'
//   },

//   // Header Styles
//   header: {
//     background: 'rgba(255, 255, 255, 0.1)',
//     backdropFilter: 'blur(20px)',
//     borderRadius: '20px',
//     padding: '30px',
//     marginBottom: '30px',
//     border: '1px solid rgba(255, 255, 255, 0.2)',
//     boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
//   },

//   headerContent: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: '20px'
//   },

//   logoSection: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '15px'
//   },

//   logo: {
//     fontSize: '3em',
//     background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
//     borderRadius: '15px',
//     padding: '10px',
//     boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
//   },

//   title: {
//     fontSize: '2.5em',
//     margin: 0,
//     background: 'linear-gradient(135deg, #fff 0%, #f0f0f0 100%)',
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//     fontWeight: '700'
//   },

//   subtitle: {
//     color: 'rgba(255, 255, 255, 0.8)',
//     fontSize: '1.1em',
//     fontWeight: '400'
//   },

//   systemBadge: {
//     background: 'rgba(255, 255, 255, 0.15)',
//     borderRadius: '15px',
//     padding: '15px 20px',
//     textAlign: 'center',
//     border: '1px solid rgba(255, 255, 255, 0.2)'
//   },

//   systemLabel: {
//     display: 'block',
//     color: 'rgba(255, 255, 255, 0.7)',
//     fontSize: '0.9em',
//     marginBottom: '5px'
//   },

//   systemValue: {
//     display: 'block',
//     color: 'white',
//     fontSize: '1.3em',
//     fontWeight: '700'
//   },

//   statusBar: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center'
//   },

//   connectionStatus: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '10px',
//     padding: '10px 15px',
//     borderRadius: '25px',
//     fontSize: '0.9em',
//     fontWeight: '600'
//   },

//   statusConnected: {
//     background: 'rgba(76, 175, 80, 0.2)',
//     color: '#4CAF50',
//     border: '1px solid rgba(76, 175, 80, 0.3)'
//   },

//   statusConnecting: {
//     background: 'rgba(255, 193, 7, 0.2)',
//     color: '#FFC107',
//     border: '1px solid rgba(255, 193, 7, 0.3)'
//   },

//   statusError: {
//     background: 'rgba(244, 67, 54, 0.2)',
//     color: '#F44336',
//     border: '1px solid rgba(244, 67, 54, 0.3)'
//   },

//   statusDot: {
//     width: '8px',
//     height: '8px',
//     borderRadius: '50%',
//     backgroundColor: 'currentColor',
//     animation: 'pulse 2s infinite'
//   },

//   lastUpdate: {
//     color: 'rgba(255, 255, 255, 0.7)',
//     fontSize: '0.85em'
//   },

//   // Alert Panel Styles
//   alertPanel: {
//     display: 'flex',
//     alignItems: 'center',
//     padding: '30px',
//     borderRadius: '20px',
//     marginBottom: '30px',
//     position: 'relative',
//     overflow: 'hidden',
//     boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)'
//   },

//   alertSafe: {
//     background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)',
//     color: 'white'
//   },

//   alertDanger: {
//     background: 'linear-gradient(135deg, #F44336 0%, #d32f2f 100%)',
//     color: 'white'
//   },

//   alertIndicator: {
//     position: 'relative',
//     marginRight: '25px'
//   },

//   alertIcon: {
//     fontSize: '4em',
//     position: 'relative',
//     zIndex: 2
//   },

//   pulseRing: {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     width: '80px',
//     height: '80px',
//     borderRadius: '50%',
//     background: 'rgba(255, 255, 255, 0.3)',
//     transform: 'translate(-50%, -50%)',
//     animation: 'pulse-ring 2s infinite'
//   },

//   alertInfo: {
//     flex: 1
//   },

//   alertTitle: {
//     fontSize: '2.2em',
//     margin: '0 0 10px 0',
//     fontWeight: '700',
//     textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
//   },

//   alertMessage: {
//     fontSize: '1.2em',
//     margin: 0,
//     opacity: 0.9,
//     fontWeight: '500'
//   },

//   // Sensor Section Styles
//   sensorSection: {
//     marginBottom: '30px'
//   },

//   sectionHeader: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '10px',
//     fontSize: '1.8em',
//     color: 'white',
//     marginBottom: '25px',
//     fontWeight: '600'
//   },

//   sectionIcon: {
//     fontSize: '1.2em'
//   },

//   sensorGrid: {
//     display: 'flex',
//     flexWrap: 'wrap',
//     gap: '20px',
//     justifyContent: 'space-between'
//   },

//   sensorCard: {
//     background: 'rgba(255, 255, 255, 0.1)',
//     backdropFilter: 'blur(20px)',
//     borderRadius: '20px',
//     padding: '25px',
//     flex: '1 1 280px',
//     minWidth: '280px',
//     border: '1px solid rgba(255, 255, 255, 0.2)',
//     boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
//     transition: 'all 0.3s ease',
//     cursor: 'pointer',
//     position: 'relative',
//     overflow: 'hidden'
//   },

//   cardHeader: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '12px',
//     marginBottom: '20px'
//   },

//   cardIcon: {
//     fontSize: '2em'
//   },

//   cardTitle: {
//     color: 'white',
//     fontSize: '1.2em',
//     fontWeight: '600'
//   },

//   valueContainer: {
//     marginBottom: '25px'
//   },

//   mainValue: {
//     display: 'flex',
//     alignItems: 'baseline',
//     gap: '5px',
//     marginBottom: '5px'
//   },

//   valueNumber: {
//     fontSize: '2.5em',
//     color: 'white',
//     fontWeight: '700'
//   },

//   valueUnit: {
//     fontSize: '1.2em',
//     color: 'rgba(255, 255, 255, 0.8)',
//     fontWeight: '400'
//   },

//   valueRange: {
//     color: 'rgba(255, 255, 255, 0.6)',
//     fontSize: '0.9em'
//   },

//   progressContainer: {
//     position: 'relative',
//     width: '80px',
//     height: '80px',
//     margin: '0 auto'
//   },

//   progressSvg: {
//     width: '100%',
//     height: '100%',
//     transform: 'rotate(-90deg)'
//   },

//   progressTrack: {
//     fill: 'none',
//     stroke: 'rgba(255, 255, 255, 0.2)',
//     strokeWidth: '3'
//   },

//   progressFill: {
//     fill: 'none',
//     strokeWidth: '3',
//     strokeLinecap: 'round',
//     transition: 'stroke-dasharray 0.5s ease'
//   },

//   progressText: {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)',
//     color: 'white',
//     fontSize: '1em',
//     fontWeight: '600'
//   },

//   loadingSpinner: {
//     width: '30px',
//     height: '30px',
//     border: '3px solid rgba(255, 255, 255, 0.3)',
//     borderTop: '3px solid white',
//     borderRadius: '50%',
//     animation: 'spin 1s linear infinite'
//   },

//   // Chart Section Styles
//   chartSection: {
//     marginBottom: '30px'
//   },

//   chartsGrid: {
//     display: 'flex',
//     flexWrap: 'wrap',
//     gap: '20px',
//     justifyContent: 'space-between'
//   },

//   chartCard: {
//     background: 'rgba(255, 255, 255, 0.1)',
//     backdropFilter: 'blur(20px)',
//     borderRadius: '15px',
//     padding: '20px',
//     flex: '1 1 250px',
//     minWidth: '250px',
//     border: '1px solid rgba(255, 255, 255, 0.2)',
//     boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
//   },

//   chartHeader: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '10px',
//     marginBottom: '15px'
//   },

//   chartIcon: {
//     fontSize: '1.5em'
//   },

//   chartTitle: {
//     color: 'white',
//     fontSize: '1em',
//     fontWeight: '600'
//   },

//   sparklineContainer: {
//     marginBottom: '15px'
//   },

//   sparkline: {
//     width: '100%',
//     height: '60px'
//   },

//   chartValue: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center'
//   },

//   currentLabel: {
//     color: 'rgba(255, 255, 255, 0.7)',
//     fontSize: '0.85em'
//   },

//   currentValue: {
//     color: 'white',
//     fontSize: '1.1em',
//     fontWeight: '600'
//   },

//   // Control Panel Styles
//   controlPanel: {
//     textAlign: 'center',
//     marginBottom: '30px'
//   },

//   refreshButton: {
//     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//     color: 'white',
//     border: 'none',
//     borderRadius: '50px',
//     padding: '15px 30px',
//     fontSize: '1.1em',
//     fontWeight: '600',
//     cursor: 'pointer',
//     transition: 'all 0.3s ease',
//     boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
//     display: 'flex',
//     alignItems: 'center',
//     gap: '10px',
//     margin: '0 auto'
//   },

//   refreshButtonLoading: {
//     opacity: 0.7,
//     cursor: 'not-allowed'
//   },

//   buttonIcon: {
//     fontSize: '1.2em',
//     animation: 'rotate 2s linear infinite'
//   }
// };

// // Add CSS animations
// const styleSheet = document.createElement("style");
// styleSheet.innerText = `
//   @keyframes pulse {
//     0%, 100% { opacity: 1; }
//     50% { opacity: 0.5; }
//   }

//   @keyframes pulse-ring {
//     0% {
//       transform: translate(-50%, -50%) scale(0.8);
//       opacity: 0.7;
//     }
//     100% {
//       transform: translate(-50%, -50%) scale(1.2);
//       opacity: 0;
//     }
//   }

//   @keyframes spin {
//     0% { transform: rotate(0deg); }
//     100% { transform: rotate(360deg); }
//   }

//   @keyframes rotate {
//     0% { transform: rotate(0deg); }
//     100% { transform: rotate(360deg); }
//   }
// `;
// document.head.appendChild(styleSheet);

// export default TheftDetectionDashboard;


// TrafficDashboard.js
import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, off } from 'firebase/database';
import './TrafficDashboard.css';

const TrafficDashboard = () => {
  const [trafficData, setTrafficData] = useState({
    current_lane: null,
    next_lane: null,
    mode: null,
    present: {}
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyB9ererNsNonAzH0zQo_GS79XPOyCoMxr4",
    authDomain: "waterdtection.firebaseapp.com",
    databaseURL: "https://waterdtection-default-rtdb.firebaseio.com",
    projectId: "waterdtection",
    storageBucket: "waterdtection.firebasestorage.app",
    messagingSenderId: "690886375729",
    appId: "1:690886375729:web:172c3a47dda6585e4e1810",
    measurementId: "G-TXF33Y6XY0"
  };

  useEffect(() => {
    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const database = getDatabase(app);

    // Reference to Traffic data
    const trafficRef = ref(database, 'Traffic');

    const unsubscribe = onValue(trafficRef, (snapshot) => {
      try {
        if (snapshot.exists()) {
          const data = snapshot.val();
          setTrafficData({
            current_lane: data.current_lane || null,
            next_lane: data.next_lane || null,
            mode: data.mode || null,
            present: data.present || {}
          });
          setError(null);
        } else {
          setError('No data available');
        }
        setLoading(false);
      } catch (err) {
        setError('Error fetching data: ' + err.message);
        setLoading(false);
      }
    }, (error) => {
      setError('Database error: ' + error.message);
      setLoading(false);
    });

    // Cleanup function
    return () => {
      off(trafficRef);
    };
  }, []);

  if (loading) {
    return <div className="loading">Loading traffic data...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Traffic Management Dashboard</h1>
        <div className="last-updated">
          Last Updated: {new Date().toLocaleString()}
        </div>
      </header>

      <div className="dashboard-content">
        {/* Main Traffic Info */}
        <div className="traffic-info-section">
          <div className="info-card">
            <div className="card-header">
              <h2>Current Lane</h2>
            </div>
            <div className="card-value">
              {trafficData.current_lane !== null ? trafficData.current_lane : 'N/A'}
            </div>
          </div>

          <div className="info-card">
            <div className="card-header">
              <h2>Next Lane</h2>
            </div>
            <div className="card-value">
              {trafficData.next_lane !== null ? trafficData.next_lane : 'N/A'}
            </div>
          </div>

          <div className="info-card mode-card">
            <div className="card-header">
              <h2>Mode</h2>
            </div>
            <div className="card-value mode-value">
              {trafficData.mode || 'N/A'}
            </div>
          </div>
        </div>

        {/* Priority Section */}
        <div className="priority-section">
          <div className="section-header">
            <h2>Priority Status</h2>
            <div className="priority-legend">
              <span className="legend-item">
                <span className="legend-dot active"></span>
                Active (1)
              </span>
              <span className="legend-item">
                <span className="legend-dot inactive"></span>
                Inactive (0)
              </span>
            </div>
          </div>

          <div className="priority-grid">
            {Object.entries(trafficData.present).map(([key, value]) => (
              <div
                key={key}
                className={`priority-item ${value === 1 ? 'active' : 'inactive'}`}
              >
                <div className="priority-number">Position {key}</div>
                <div className="priority-status">
                  <span className={`status-indicator ${value === 1 ? 'on' : 'off'}`}>
                    {value === 1 ? 'ACTIVE' : 'INACTIVE'}
                  </span>
                </div>
                <div className="priority-value">Value: {value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Section */}
        <div className="summary-section">
          <div className="summary-card">
            <h3>Traffic Summary</h3>
            <div className="summary-details">
              <div className="summary-row">
                <span className="summary-label">Current → Next:</span>
                <span className="summary-value">
                  Lane {trafficData.current_lane} → Lane {trafficData.next_lane}
                </span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Operation Mode:</span>
                <span className="summary-value">{trafficData.mode}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Active Priorities:</span>
                <span className="summary-value">
                  {Object.values(trafficData.present).filter(val => val === 1).length} / {Object.keys(trafficData.present).length}
                </span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Database Status:</span>
                <span className="summary-value connected">Connected</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrafficDashboard;
