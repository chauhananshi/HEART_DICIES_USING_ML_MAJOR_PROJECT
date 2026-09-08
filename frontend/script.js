// // // frontend/script.js
// // const API_URL = "http://127.0.0.1:5000/predict"; 

// // document.getElementById('heartForm').addEventListener('submit', async function(e){
// //     e.preventDefault();

// //     const data = {
// //         age: document.getElementById('age').value,
// //         sex: document.getElementById('sex').value,
// //         cp: document.getElementById('cp').value,
// //         trestbps: document.getElementById('trestbps').value,
// //         chol: document.getElementById('chol').value,
// //         fbs: document.getElementById('fbs').value,
// //         restecg: document.getElementById('restecg').value,
// //         thalach: document.getElementById('thalach').value,
// //         exang: document.getElementById('exang').value
// //     };

// //     const resultDiv = document.getElementById('result');
// //     resultDiv.innerHTML = "Predicting...";

// //     try {
// //         const resp = await fetch(API_URL, {
// //             method: "POST",
// //             headers: { "Content-Type": "application/json" },
// //             body: JSON.stringify(data)
// //         });

// //         if (!resp.ok) {
// //             const err = await resp.json().catch(()=>({message:resp.statusText}));
// //             resultDiv.innerHTML = `<div class="error">Error: ${err.error || err.message || 'Server error'}</div>`;
// //             return;
// //         }

// //         const json = await resp.json();
// //         // Show interpreted result
// //         let html = `<h3>Result</h3>`;
// //         html += `<p><strong>Prediction:</strong> ${json.label} (class ${json.prediction})</p>`;
// //         if (json.probability !== null && json.probability !== undefined) {
// //             html += `<p><strong>Confidence:</strong> ${(json.probability*100).toFixed(1)}%</p>`;
// //         }
// //         resultDiv.innerHTML = html;
// //     } catch (err) {
// //         resultDiv.innerHTML = `<div class="error">Request failed: ${err.message}</div>`;
// //     }
// // });









































// // const API_URL = "http://127.0.0.1:5000/predict";

// // document.getElementById("heartForm").addEventListener("submit", async function (e) {
// //     e.preventDefault();

// //     const resultDiv = document.getElementById("result");

// //     const data = {
// //         age: document.getElementById("age").value,
// //         sex: document.getElementById("sex").value,
// //         cp: document.getElementById("cp").value,
// //         trestbps: document.getElementById("trestbps").value,
// //         chol: document.getElementById("chol").value,
// //         fbs: document.getElementById("fbs").value,
// //         restecg: document.getElementById("restecg").value,
// //         thalach: document.getElementById("thalach").value,
// //         exang: document.getElementById("exang").value,

// //         // New model features
// //         oldpeak: document.getElementById("oldpeak").value,
// //         slope: document.getElementById("slope").value,
// //         ca: document.getElementById("ca").value,
// //         thal: document.getElementById("thal").value
// //     };

// //     // Basic validation
// //     for (const [key, value] of Object.entries(data)) {
// //         if (value === "" || value === null || value === undefined) {
// //             resultDiv.innerHTML = `
// //                 <div class="error">
// //                     Please fill all patient information fields.
// //                 </div>
// //             `;
// //             return;
// //         }
// //     }

// //     resultDiv.innerHTML = `
// //         <div class="loading">
// //             Analyzing patient data...
// //         </div>
// //     `;

// //     try {
// //         const resp = await fetch(API_URL, {
// //             method: "POST",
// //             headers: {
// //                 "Content-Type": "application/json"
// //             },
// //             body: JSON.stringify(data)
// //         });

// //         const json = await resp.json();

// //         if (!resp.ok) {
// //             resultDiv.innerHTML = `
// //                 <div class="error">
// //                     ${json.error || "Prediction failed"}
// //                 </div>
// //             `;
// //             return;
// //         }

// //         const riskPercentage =
// //             json.risk_percentage !== null &&
// //             json.risk_percentage !== undefined
// //                 ? json.risk_percentage.toFixed(1)
// //                 : "N/A";

// //         let riskClass = "low-risk";

// //         if (json.risk_level === "Moderate") {
// //             riskClass = "moderate-risk";
// //         } else if (json.risk_level === "High") {
// //             riskClass = "high-risk";
// //         }

// //         resultDiv.innerHTML = `
// //             <div class="prediction-card ${riskClass}">
                
// //                 <div class="result-header">
// //                     <h2>Prediction Result</h2>
// //                     <span class="risk-badge">
// //                         ${json.risk_level} Risk
// //                     </span>
// //                 </div>

// //                 <div class="risk-score">
// //                     <div class="score-number">
// //                         ${riskPercentage}%
// //                     </div>

// //                     <div class="score-label">
// //                         Estimated Heart Disease Risk
// //                     </div>
// //                 </div>

// //                 <div class="result-message">
// //                     <h3>${json.label}</h3>
// //                     <p>
// //                         The machine learning model has analyzed the
// //                         provided clinical parameters.
// //                     </p>
// //                 </div>

// //                 <div class="result-details">
// //                     <div class="detail-box">
// //                         <span>Prediction</span>
// //                         <strong>
// //                             ${
// //                                 json.prediction === 1
// //                                     ? "Positive"
// //                                     : "Negative"
// //                             }
// //                         </strong>
// //                     </div>

// //                     <div class="detail-box">
// //                         <span>Risk Level</span>
// //                         <strong>${json.risk_level}</strong>
// //                     </div>

// //                     <div class="detail-box">
// //                         <span>Risk Probability</span>
// //                         <strong>${riskPercentage}%</strong>
// //                     </div>
// //                 </div>

// //                 <div class="medical-note">
// //                     <strong>Important:</strong>
// //                     This result is generated by a machine learning model
// //                     and is not a medical diagnosis. Please consult a
// //                     qualified healthcare professional for clinical advice.
// //                 </div>

// //             </div>
// //         `;

// //     } catch (err) {
// //         resultDiv.innerHTML = `
// //             <div class="error">
// //                 Unable to connect to prediction server.
// //                 <br>
// //                 ${err.message}
// //             </div>
// //         `;
// //     }
// // });
























// // const API_URL = "http://127.0.0.1:5000/predict";

// // const form = document.getElementById("heartForm");
// // const resultDiv = document.getElementById("result");

// // form.addEventListener("submit", async function (e) {
// //     e.preventDefault();

// //     const data = {
// //         age: document.getElementById("age").value,
// //         sex: document.getElementById("sex").value,
// //         cp: document.getElementById("cp").value,
// //         trestbps: document.getElementById("trestbps").value,
// //         chol: document.getElementById("chol").value,
// //         fbs: document.getElementById("fbs").value,
// //         restecg: document.getElementById("restecg").value,
// //         thalach: document.getElementById("thalach").value,
// //         exang: document.getElementById("exang").value,
// //         oldpeak: document.getElementById("oldpeak").value,
// //         slope: document.getElementById("slope").value,
// //         ca: document.getElementById("ca").value,
// //         thal: document.getElementById("thal").value
// //     };

// //     // Check empty fields
// //     const emptyField = Object.entries(data).find(
// //         ([, value]) => value === "" || value === null || value === undefined
// //     );

// //     if (emptyField) {
// //         resultDiv.innerHTML = `
// //             <div class="error">
// //                 Please complete all patient information fields.
// //             </div>
// //         `;
// //         return;
// //     }

// //     resultDiv.innerHTML = `
// //         <div class="loading">
// //             Analyzing your clinical information...
// //         </div>
// //     `;

// //     try {
// //         const response = await fetch(API_URL, {
// //             method: "POST",
// //             headers: {
// //                 "Content-Type": "application/json"
// //             },
// //             body: JSON.stringify(data)
// //         });

// //         const json = await response.json();

// //         if (!response.ok) {
// //             resultDiv.innerHTML = `
// //                 <div class="error">
// //                     <strong>Prediction Error</strong>
// //                     <br>
// //                     ${json.error || "Unable to generate prediction."}
// //                 </div>
// //             `;
// //             return;
// //         }

// //         const probability =
// //             typeof json.probability === "number"
// //                 ? json.probability * 100
// //                 : null;

// //         const riskPercentage =
// //             typeof json.risk_percentage === "number"
// //                 ? json.risk_percentage.toFixed(1)
// //                 : "N/A";

// //         let riskClass = "low-risk";

// //         if (json.risk_level === "Moderate") {
// //             riskClass = "moderate-risk";
// //         }

// //         if (json.risk_level === "High") {
// //             riskClass = "high-risk";
// //         }

// //         const predictionText =
// //             json.prediction === 1
// //                 ? "Higher Risk Detected"
// //                 : "Lower Risk Detected";

// //         /*
// //          * Circular meter
// //          * 502 is approximately the circumference
// //          * of a circle with radius 80.
// //          */
// //         const circleValue =
// //             probability !== null
// //                 ? Math.min(Math.max(probability, 0), 100)
// //                 : 0;

// //         const circumference = 502;
// //         const dashOffset =
// //             circumference - (circleValue / 100) * circumference;

// //         resultDiv.innerHTML = `
// //             <div class="prediction-card ${riskClass}">

// //                 <div class="result-header">
// //                     <div>
// //                         <span class="result-mini-label">
// //                             AI ASSESSMENT
// //                         </span>

// //                         <h2>Prediction Result</h2>
// //                     </div>

// //                     <span class="risk-badge">
// //                         ${json.risk_level || "Unknown"} Risk
// //                     </span>
// //                 </div>

// //                 <div class="risk-dashboard">

// //                     <div class="risk-meter">

// //                         <svg
// //                             class="risk-circle"
// //                             viewBox="0 0 180 180"
// //                         >
// //                             <circle
// //                                 class="meter-bg"
// //                                 cx="90"
// //                                 cy="90"
// //                                 r="80"
// //                             ></circle>

// //                             <circle
// //                                 class="meter-progress"
// //                                 cx="90"
// //                                 cy="90"
// //                                 r="80"
// //                                 style="
// //                                     stroke-dasharray: ${circumference};
// //                                     stroke-dashoffset: ${dashOffset};
// //                                 "
// //                             ></circle>
// //                         </svg>

// //                         <div class="meter-content">
// //                             <span class="meter-value">
// //                                 ${riskPercentage}%
// //                             </span>

// //                             <span class="meter-label">
// //                                 Risk Score
// //                             </span>
// //                         </div>

// //                     </div>

// //                     <div class="risk-summary">

// //                         <span class="summary-label">
// //                             MODEL ASSESSMENT
// //                         </span>

                        



// //                         <h3>
// //     ${json.risk_level} Cardiovascular Risk
// // </h3>

// //                         <p>
// //                             The trained machine learning model analyzed
// //                             the provided cardiovascular parameters and
// //                             generated this estimated risk assessment.
// //                         </p>

// //                         <div class="summary-stat">
// //                             <span>Model</span>
// //                             <strong>Random Forest</strong>
// //                         </div>

// //                         <div class="summary-stat">
// //                             <span>ROC-AUC</span>
// //                             <strong>95.83%</strong>
// //                         </div>

// //                     </div>

// //                 </div>

// //                 <div class="result-details">

// //                     <div class="detail-box">
// //                         <span>Prediction</span>
// //                         <strong>
// //                             ${
// //                                 json.prediction === 1
// //                                     ? "Positive"
// //                                     : "Negative"
// //                             }
// //                         </strong>
// //                     </div>

// //                     <div class="detail-box">
// //                         <span>Risk Level</span>
// //                         <strong>
// //                             ${json.risk_level || "Unknown"}
// //                         </strong>
// //                     </div>

// //                     <div class="detail-box">
// //                         <span>Probability</span>
// //                         <strong>
// //                             ${riskPercentage}%
// //                         </strong>
// //                     </div>

// //                 </div>

// //                 <div class="medical-note">
// //                     <strong>Clinical Notice:</strong>
// //                     This application provides an AI-generated risk
// //                     estimate for educational purposes and is not a
// //                     medical diagnosis. Clinical decisions should always
// //                     be made by a qualified healthcare professional.
// //                 </div>

// //             </div>
// //         `;

// //         // Smoothly show result
// //         resultDiv.scrollIntoView({
// //             behavior: "smooth",
// //             block: "nearest"
// //         });

// //     } catch (error) {

// //         resultDiv.innerHTML = `
// //             <div class="error">
// //                 <strong>Connection Failed</strong>
// //                 <br>
// //                 Could not connect to the prediction server.
// //                 <br><br>
// //                 ${error.message}
// //             </div>
// //         `;
// //     }
// // });



























// // const API_URL = "http://127.0.0.1:5000/predict";

// // const form = document.getElementById("heartForm");
// // const resultDiv = document.getElementById("result");

// // form.addEventListener("submit", async function (e) {
// //     e.preventDefault();

// //     const data = {
// //         age: document.getElementById("age").value,
// //         sex: document.getElementById("sex").value,
// //         cp: document.getElementById("cp").value,
// //         trestbps: document.getElementById("trestbps").value,
// //         chol: document.getElementById("chol").value,
// //         fbs: document.getElementById("fbs").value,
// //         restecg: document.getElementById("restecg").value,
// //         thalach: document.getElementById("thalach").value,
// //         exang: document.getElementById("exang").value,
// //         oldpeak: document.getElementById("oldpeak").value,
// //         slope: document.getElementById("slope").value,
// //         ca: document.getElementById("ca").value,
// //         thal: document.getElementById("thal").value
// //     };

// //     const emptyField = Object.entries(data).find(
// //         ([, value]) =>
// //             value === "" ||
// //             value === null ||
// //             value === undefined
// //     );

// //     if (emptyField) {
// //         resultDiv.innerHTML = `
// //             <div class="error">
// //                 Please complete all patient information fields.
// //             </div>
// //         `;
// //         return;
// //     }

// //     resultDiv.innerHTML = `
// //         <div class="loading">
// //             Analyzing clinical information...
// //         </div>
// //     `;

// //     try {

// //         const response = await fetch(API_URL, {
// //             method: "POST",
// //             headers: {
// //                 "Content-Type": "application/json"
// //             },
// //             body: JSON.stringify(data)
// //         });

// //         const json = await response.json();

// //         if (!response.ok) {
// //             resultDiv.innerHTML = `
// //                 <div class="error">
// //                     <strong>Prediction Error</strong>
// //                     <br>
// //                     ${json.error || "Prediction failed"}
// //                 </div>
// //             `;
// //             return;
// //         }

// //         const riskPercentage =
// //             typeof json.risk_percentage === "number"
// //                 ? json.risk_percentage.toFixed(1)
// //                 : "N/A";

// //         let riskClass = "low-risk";

// //         if (json.risk_level === "Moderate") {
// //             riskClass = "moderate-risk";
// //         }

// //         if (json.risk_level === "High") {
// //             riskClass = "high-risk";
// //         }

// //         const explanations = Array.isArray(json.explanations)
// //             ? json.explanations
// //             : [];

// //         const explanationHTML = explanations.length
// //             ? explanations.map((item) => {

// //                 const magnitude = Math.min(
// //                     Math.abs(item.impact) * 100,
// //                     100
// //                 );

// //                 const directionClass =
// //                     item.impact >= 0
// //                         ? "impact-positive"
// //                         : "impact-negative";

// //                 return `
// //                     <div class="explanation-row">

// //                         <div class="explanation-top">
// //                             <span>${item.label}</span>

// //                             <strong class="${directionClass}">
// //                                 ${
// //                                     item.impact >= 0
// //                                         ? "↑ Increases risk"
// //                                         : "↓ Decreases risk"
// //                                 }
// //                             </strong>
// //                         </div>

// //                         <div class="impact-track">
// //                             <div
// //                                 class="impact-fill ${directionClass}"
// //                                 style="width: ${Math.max(magnitude, 8)}%"
// //                             ></div>
// //                         </div>
// //                     </div>
// //                 `;
// //             }).join("")
// //             : `
// //                 <div class="explanation-empty">
// //                     Explainability data is currently unavailable.
// //                 </div>
// //             `;

// //         resultDiv.innerHTML = `
// //             <div class="prediction-card ${riskClass}">

// //                 <div class="result-header">
// //                     <div>
// //                         <span class="result-mini-label">
// //                             AI ASSESSMENT
// //                         </span>

// //                         <h2>Prediction Result</h2>
// //                     </div>

// //                     <span class="risk-badge">
// //                         ${json.risk_level} Risk
// //                     </span>
// //                 </div>

// //                 <div class="risk-dashboard">

// //                     <div class="risk-meter">

// //                         <svg
// //                             class="risk-circle"
// //                             viewBox="0 0 180 180"
// //                         >
// //                             <circle
// //                                 class="meter-bg"
// //                                 cx="90"
// //                                 cy="90"
// //                                 r="80"
// //                             ></circle>

// //                             <circle
// //                                 class="meter-progress"
// //                                 cx="90"
// //                                 cy="90"
// //                                 r="80"
// //                             ></circle>
// //                         </svg>

// //                         <div class="meter-content">

// //                             <span class="meter-value">
// //                                 ${riskPercentage}%
// //                             </span>

// //                             <span class="meter-label">
// //                                 Risk Score
// //                             </span>

// //                         </div>

// //                     </div>

// //                     <div class="risk-summary">

// //                         <span class="summary-label">
// //                             MODEL ASSESSMENT
// //                         </span>

// //                         <h3>
// //                             ${json.risk_level}
// //                             Cardiovascular Risk
// //                         </h3>

// //                         <p>
// //                             The Random Forest model analyzed the
// //                             provided cardiovascular parameters and
// //                             generated an estimated risk assessment.
// //                         </p>

// //                         <div class="summary-stat">
// //                             <span>Model</span>
// //                             <strong>${json.model}</strong>
// //                         </div>

// //                         <div class="summary-stat">
// //                             <span>ROC-AUC</span>
// //                             <strong>95.83%</strong>
// //                         </div>

// //                     </div>

// //                 </div>

// //                 <div class="result-details">

// //                     <div class="detail-box">
// //                         <span>Prediction</span>
// //                         <strong>
// //                             ${
// //                                 json.prediction === 1
// //                                     ? "Positive"
// //                                     : "Negative"
// //                             }
// //                         </strong>
// //                     </div>

// //                     <div class="detail-box">
// //                         <span>Risk Level</span>
// //                         <strong>${json.risk_level}</strong>
// //                     </div>

// //                     <div class="detail-box">
// //                         <span>Risk Score</span>
// //                         <strong>${riskPercentage}%</strong>
// //                     </div>

// //                 </div>

// //                 <div class="explanation-card">

// //                     <div class="explanation-heading">
// //                         <div>
// //                             <span class="summary-label">
// //                                 EXPLAINABLE AI
// //                             </span>

// //                             <h3>Why this prediction?</h3>
// //                         </div>

// //                         <span class="shap-badge">
// //                             SHAP
// //                         </span>
// //                     </div>

// //                     <p class="explanation-description">
// //                         These are the strongest factors influencing
// //                         this prediction according to the model.
// //                     </p>

// //                     <div class="explanation-list">
// //                         ${explanationHTML}
// //                     </div>

// //                 </div>

// //                 <div class="medical-note">
// //                     <strong>Clinical Notice:</strong>
// //                     This application provides an AI-generated risk
// //                     estimate for educational purposes and is not a
// //                     medical diagnosis. Clinical decisions should always
// //                     be made by a qualified healthcare professional.
// //                 </div>

// //             </div>
// //         `;

// //         animateRiskMeter(riskPercentage);

// //         resultDiv.scrollIntoView({
// //             behavior: "smooth",
// //             block: "nearest"
// //         });

// //     } catch (error) {

// //         resultDiv.innerHTML = `
// //             <div class="error">
// //                 <strong>Connection Failed</strong>
// //                 <br>
// //                 Could not connect to the prediction server.
// //                 <br><br>
// //                 ${error.message}
// //             </div>
// //         `;
// //     }
// // });


// // function animateRiskMeter(percentage) {

// //     const progress = document.querySelector(".meter-progress");

// //     if (!progress) {
// //         return;
// //     }

// //     const circumference = 502;

// //     const numericPercentage = Math.min(
// //         Math.max(Number(percentage), 0),
// //         100
// //     );

// //     const offset =
// //         circumference -
// //         (numericPercentage / 100) * circumference;

// //     progress.style.strokeDasharray = circumference;
// //     progress.style.strokeDashoffset = circumference;

// //     requestAnimationFrame(() => {

// //         progress.style.transition =
// //             "stroke-dashoffset 1.4s ease-out";

// //         progress.style.strokeDashoffset = offset;

// //     });
// // }











// // // =========================
// // // PREDICTION HISTORY
// // // =========================

// // async function loadHistory() {

// //     const historyList = document.getElementById("historyList");

// //     if (!historyList) return;

// //     try {

// //         const response = await fetch(
// //             "http://127.0.0.1:5000/history"
// //         );

// //         const data = await response.json();

// //         if (!data.history || data.history.length === 0) {

// //             historyList.innerHTML = `
// //                 <div class="history-empty">
// //                     No prediction history yet.
// //                 </div>
// //             `;

// //             return;
// //         }

// //         historyList.innerHTML = data.history.map(item => {

// //             const score =
// //                 Number(item.risk_percentage).toFixed(1);

// //             const date =
// //                 new Date(
// //                     item.created_at + "Z"
// //                 ).toLocaleString();

// //             return `
// //                 <div class="history-row">

// //                     <div class="history-info">
// //                         <strong>
// //                             Patient #${item.id}
// //                         </strong>

// //                         <span>
// //                             Age ${item.age}
// //                         </span>

// //                         <small>
// //                             ${date}
// //                         </small>
// //                     </div>

// //                     <div class="history-risk">
// //                         <span class="history-score">
// //                             ${score}%
// //                         </span>

// //                         <span class="history-level">
// //                             ${item.risk_level} Risk
// //                         </span>
// //                     </div>

// //                 </div>
// //             `;

// //         }).join("");

// //     } catch (error) {

// //         historyList.innerHTML = `
// //             <div class="history-empty">
// //                 Unable to load prediction history.
// //             </div>
// //         `;
// //     }
// // }


// // document
// //     .getElementById("refreshHistory")
// //     ?.addEventListener(
// //         "click",
// //         loadHistory
// //     );


// // loadHistory();

























// // const API_URL = "http://127.0.0.1:5000";

// // const form = document.getElementById("heartForm");
// // const resultDiv = document.getElementById("result");

// // const authScreen = document.getElementById("authScreen");
// // const appScreen = document.getElementById("appScreen");

// // const authTitle = document.getElementById("authTitle");
// // const authSubtitle = document.getElementById("authSubtitle");
// // const authButton = document.getElementById("authButton");

// // const registerNameGroup =
// //     document.getElementById("registerNameGroup");

// // const authEmail =
// //     document.getElementById("authEmail");

// // const authPassword =
// //     document.getElementById("authPassword");

// // const registerName =
// //     document.getElementById("registerName");

// // const authMessage =
// //     document.getElementById("authMessage");

// // const switchAuth =
// //     document.getElementById("switchAuth");

// // const authSwitchText =
// //     document.getElementById("authSwitchText");

// // const logoutButton =
// //     document.getElementById("logoutButton");

// // const userNameElement =
// //     document.getElementById("userName");

// // const historyList =
// //     document.getElementById("historyList");

// // const refreshHistory =
// //     document.getElementById("refreshHistory");

// // let isRegisterMode = false;


// // /* =========================================
// //    AUTH STATE
// // ========================================= */

// // function getToken() {
// //     return localStorage.getItem("heartai_token");
// // }


// // function saveSession(data) {

// //     localStorage.setItem(
// //         "heartai_token",
// //         data.token
// //     );

// //     localStorage.setItem(
// //         "heartai_user",
// //         JSON.stringify(data.user)
// //     );
// // }


// // function clearSession() {

// //     localStorage.removeItem(
// //         "heartai_token"
// //     );

// //     localStorage.removeItem(
// //         "heartai_user"
// //     );
// // }


// // function showApp(user) {

// //     authScreen.classList.add("hidden");

// //     appScreen.classList.remove("hidden");

// //     userNameElement.textContent =
// //         user.name || "User";

// //     loadHistory();
// // }


// // function showAuth() {

// //     appScreen.classList.add("hidden");

// //     authScreen.classList.remove("hidden");
// // }


// // /* =========================================
// //    AUTH MODE
// // ========================================= */

// // function updateAuthMode() {

// //     authMessage.innerHTML = "";

// //     authEmail.value = "";
// //     authPassword.value = "";

// //     if (isRegisterMode) {

// //         authTitle.textContent =
// //             "Create Your Account";

// //         authSubtitle.textContent =
// //             "Create a secure account to manage your health assessments.";

// //         authButton.textContent =
// //             "Create Account";

// //         registerNameGroup.classList.remove(
// //             "hidden"
// //         );

// //         authSwitchText.textContent =
// //             "Already have an account?";

// //         switchAuth.textContent =
// //             "Sign in";

// //     } else {

// //         authTitle.textContent =
// //             "Welcome Back";

// //         authSubtitle.textContent =
// //             "Sign in to access your cardiovascular risk dashboard.";

// //         authButton.textContent =
// //             "Sign In";

// //         registerNameGroup.classList.add(
// //             "hidden"
// //         );

// //         authSwitchText.textContent =
// //             "Don't have an account?";

// //         switchAuth.textContent =
// //             "Create account";
// //     }
// // }


// // switchAuth.addEventListener(
// //     "click",
// //     function () {

// //         isRegisterMode =
// //             !isRegisterMode;

// //         updateAuthMode();
// //     }
// // );


// // /* =========================================
// //    LOGIN / REGISTER
// // ========================================= */

// // authButton.addEventListener(
// //     "click",
// //     async function () {

// //         const email =
// //             authEmail.value.trim();

// //         const password =
// //             authPassword.value;

// //         const name =
// //             registerName.value.trim();

// //         if (!email || !password) {

// //             authMessage.innerHTML = `
// //                 <div class="auth-error">
// //                     Please enter your email and password.
// //                 </div>
// //             `;

// //             return;
// //         }

// //         if (isRegisterMode && !name) {

// //             authMessage.innerHTML = `
// //                 <div class="auth-error">
// //                     Please enter your full name.
// //                 </div>
// //             `;

// //             return;
// //         }

// //         if (
// //             isRegisterMode &&
// //             password.length < 6
// //         ) {

// //             authMessage.innerHTML = `
// //                 <div class="auth-error">
// //                     Password must contain at least 6 characters.
// //                 </div>
// //             `;

// //             return;
// //         }

// //         authButton.disabled = true;

// //         authButton.textContent =
// //             isRegisterMode
// //                 ? "Creating Account..."
// //                 : "Signing In...";

// //         authMessage.innerHTML = "";

// //         try {

// //             const endpoint =
// //                 isRegisterMode
// //                     ? "/register"
// //                     : "/login";

// //             const body =
// //                 isRegisterMode
// //                     ? {
// //                         name,
// //                         email,
// //                         password
// //                     }
// //                     : {
// //                         email,
// //                         password
// //                     };

// //             const response = await fetch(
// //                 API_URL + endpoint,
// //                 {
// //                     method: "POST",

// //                     headers: {
// //                         "Content-Type":
// //                             "application/json"
// //                     },

// //                     body: JSON.stringify(body)
// //                 }
// //             );

// //             const data =
// //                 await response.json();

// //             if (!response.ok) {

// //                 authMessage.innerHTML = `
// //                     <div class="auth-error">
// //                         ${data.error || "Authentication failed."}
// //                     </div>
// //                 `;

// //                 return;
// //             }

// //             saveSession(data);

// //             showApp(data.user);

// //         } catch (error) {

// //             authMessage.innerHTML = `
// //                 <div class="auth-error">
// //                     Could not connect to the server.
// //                     Please make sure Flask is running.
// //                 </div>
// //             `;

// //         } finally {

// //             authButton.disabled = false;

// //             authButton.textContent =
// //                 isRegisterMode
// //                     ? "Create Account"
// //                     : "Sign In";
// //         }
// //     }
// // );


// // /* =========================================
// //    LOGOUT
// // ========================================= */

// // logoutButton.addEventListener(
// //     "click",
// //     function () {

// //         clearSession();

// //         resultDiv.innerHTML = "";

// //         showAuth();

// //         authEmail.value = "";
// //         authPassword.value = "";
// //         registerName.value = "";

// //         isRegisterMode = false;

// //         updateAuthMode();
// //     }
// // );


// // /* =========================================
// //    PREDICTION
// // ========================================= */

// // form.addEventListener(
// //     "submit",
// //     async function (e) {






// //     const validationError =
// //     validateMedicalInputs();

// // if (validationError) {

// //     resultDiv.innerHTML = `
// //         <div class="error">
// //             <strong>Invalid Patient Information</strong>
// //             <br>
// //             ${validationError}
// //         </div>
// //     `;

// //     return;
// // }














// //         e.preventDefault();

// //         const token = getToken();

// //         if (!token) {

// //             showAuth();

// //             return;
// //         }

// //         const data = {

// //             age:
// //                 document.getElementById(
// //                     "age"
// //                 ).value,

// //             sex:
// //                 document.getElementById(
// //                     "sex"
// //                 ).value,

// //             cp:
// //                 document.getElementById(
// //                     "cp"
// //                 ).value,

// //             trestbps:
// //                 document.getElementById(
// //                     "trestbps"
// //                 ).value,

// //             chol:
// //                 document.getElementById(
// //                     "chol"
// //                 ).value,

// //             fbs:
// //                 document.getElementById(
// //                     "fbs"
// //                 ).value,

// //             restecg:
// //                 document.getElementById(
// //                     "restecg"
// //                 ).value,

// //             thalach:
// //                 document.getElementById(
// //                     "thalach"
// //                 ).value,

// //             exang:
// //                 document.getElementById(
// //                     "exang"
// //                 ).value,

// //             oldpeak:
// //                 document.getElementById(
// //                     "oldpeak"
// //                 ).value,

// //             slope:
// //                 document.getElementById(
// //                     "slope"
// //                 ).value,

// //             ca:
// //                 document.getElementById(
// //                     "ca"
// //                 ).value,

// //             thal:
// //                 document.getElementById(
// //                     "thal"
// //                 ).value
// //         };


// //         resultDiv.innerHTML = `
// //             <div class="loading">
// //                 <i class="fas fa-spinner fa-spin"></i>
// //                 Analyzing clinical information...
// //             </div>
// //         `;


// //         try {

// //             const response =
// //                 await fetch(
// //                     API_URL + "/predict",
// //                     {
// //                         method: "POST",

// //                         headers: {
// //                             "Content-Type":
// //                                 "application/json",

// //                             "Authorization":
// //                                 "Bearer " + token
// //                         },

// //                         body:
// //                             JSON.stringify(data)
// //                     }
// //                 );

// //             const json =
// //                 await response.json();


// //             if (
// //                 response.status === 401
// //             ) {

// //                 clearSession();

// //                 showAuth();

// //                 return;
// //             }


// //             if (!response.ok) {

// //                 resultDiv.innerHTML = `
// //                     <div class="error">
// //                         <strong>
// //                             Prediction Error
// //                         </strong>
// //                         <br>
// //                         ${json.error || "Prediction failed"}
// //                     </div>
// //                 `;

// //                 return;
// //             }


// //             const riskPercentage =
// //                 typeof json.risk_percentage === "number"
// //                     ? json.risk_percentage.toFixed(1)
// //                     : "N/A";


// //             let riskClass =
// //                 "low-risk";

// //             if (
// //                 json.risk_level ===
// //                 "Moderate"
// //             ) {

// //                 riskClass =
// //                     "moderate-risk";
// //             }

// //             if (
// //                 json.risk_level ===
// //                 "High"
// //             ) {

// //                 riskClass =
// //                     "high-risk";
// //             }


// //             const explanations =
// //                 Array.isArray(
// //                     json.explanations
// //                 )
// //                     ? json.explanations
// //                     : [];


// //             const explanationHTML =
// //                 explanations.length

// //                     ? explanations
// //                         .map(
// //                             function (item) {

// //                                 const magnitude =
// //                                     Math.min(
// //                                         Math.abs(
// //                                             item.impact
// //                                         ) * 100,
// //                                         100
// //                                     );

// //                                 const positive =
// //                                     item.impact >= 0;

// //                                 return `
// //                                     <div class="explanation-row">

// //                                         <div class="explanation-top">

// //                                             <span>
// //                                                 ${item.label}
// //                                             </span>

// //                                             <strong
// //                                                 class="${
// //                                                     positive
// //                                                         ? "impact-positive"
// //                                                         : "impact-negative"
// //                                                 }"
// //                                             >
// //                                                 ${
// //                                                     positive
// //                                                         ? "↑ Increases risk"
// //                                                         : "↓ Decreases risk"
// //                                                 }
// //                                             </strong>

// //                                         </div>

// //                                         <div class="impact-track">

// //                                             <div
// //                                                 class="impact-fill ${
// //                                                     positive
// //                                                         ? "impact-positive"
// //                                                         : "impact-negative"
// //                                                 }"
// //                                                 style="
// //                                                     width: ${Math.max(
// //                                                         magnitude,
// //                                                         8
// //                                                     )}%
// //                                                 "
// //                                             ></div>

// //                                         </div>

// //                                     </div>
// //                                 `;
// //                             }
// //                         )
// //                         .join("")

// //                     : `
// //                         <div class="explanation-empty">
// //                             Explainability data is unavailable.
// //                         </div>
// //                     `;


// //             resultDiv.innerHTML = `

// //                 <div
// //                     class="prediction-card ${riskClass}"
// //                 >

// //                     <div class="result-header">

// //                         <div>

// //                             <span class="result-mini-label">
// //                                 AI ASSESSMENT
// //                             </span>

// //                             <h2>
// //                                 Prediction Result
// //                             </h2>

// //                         </div>

// //                         <span class="risk-badge">
// //                             ${json.risk_level} Risk
// //                         </span>

// //                     </div>


// //                     <div class="risk-dashboard">

// //                         <div class="risk-meter">

// //                             <svg
// //                                 class="risk-circle"
// //                                 viewBox="0 0 180 180"
// //                             >

// //                                 <circle
// //                                     class="meter-bg"
// //                                     cx="90"
// //                                     cy="90"
// //                                     r="80"
// //                                 ></circle>

// //                                 <circle
// //                                     class="meter-progress"
// //                                     cx="90"
// //                                     cy="90"
// //                                     r="80"
// //                                 ></circle>

// //                             </svg>


// //                             <div class="meter-content">

// //                                 <span class="meter-value">
// //                                     ${riskPercentage}%
// //                                 </span>

// //                                 <span class="meter-label">
// //                                     Risk Score
// //                                 </span>

// //                             </div>

// //                         </div>


// //                         <div class="risk-summary">

// //                             <span class="summary-label">
// //                                 MODEL ASSESSMENT
// //                             </span>

// //                             <h3>
// //                                 ${json.risk_level}
// //                                 Cardiovascular Risk
// //                             </h3>

// //                             <p>
// //                                 The Random Forest model analyzed
// //                                 the provided cardiovascular parameters
// //                                 and generated this estimated risk score.
// //                             </p>

// //                             <div class="summary-stat">
// //                                 <span>Model</span>
// //                                 <strong>
// //                                     ${json.model}
// //                                 </strong>
// //                             </div>

// //                             <div class="summary-stat">
// //                                 <span>ROC-AUC</span>
// //                                 <strong>
// //                                     95.83%
// //                                 </strong>
// //                             </div>

// //                         </div>

// //                     </div>


// //                     <div class="result-details">

// //                         <div class="detail-box">

// //                             <span>
// //                                 Prediction
// //                             </span>

// //                             <strong>
// //                                 ${
// //                                     json.prediction === 1
// //                                         ? "Positive"
// //                                         : "Negative"
// //                                 }
// //                             </strong>

// //                         </div>


// //                         <div class="detail-box">

// //                             <span>
// //                                 Risk Level
// //                             </span>

// //                             <strong>
// //                                 ${json.risk_level}
// //                             </strong>

// //                         </div>


// //                         <div class="detail-box">

// //                             <span>
// //                                 Risk Score
// //                             </span>

// //                             <strong>
// //                                 ${riskPercentage}%
// //                             </strong>

// //                         </div>

// //                     </div>


// //                     <div class="explanation-card">

// //                         <div class="explanation-heading">

// //                             <div>

// //                                 <span class="summary-label">
// //                                     EXPLAINABLE AI
// //                                 </span>

// //                                 <h3>
// //                                     Why this prediction?
// //                                 </h3>

// //                             </div>

// //                             <span class="shap-badge">
// //                                 SHAP
// //                             </span>

// //                         </div>


// //                         <p class="explanation-description">

// //                             These are the strongest factors
// //                             influencing this model prediction.

// //                         </p>


// //                         <div class="explanation-list">

// //                             ${explanationHTML}

// //                         </div>

// //                     </div>


// //                     <div class="medical-note">

// //                         <strong>
// //                             Clinical Notice:
// //                         </strong>

// //                         This application provides an
// //                         AI-generated risk estimate for
// //                         educational purposes and is not a
// //                         medical diagnosis.

// //                     </div>

// //                 </div>
// //             `;


// //             animateRiskMeter(
// //                 riskPercentage
// //             );


// //             await loadHistory();


// //             resultDiv.scrollIntoView({
// //                 behavior: "smooth",
// //                 block: "nearest"
// //             });


// //         } catch (error) {

// //             resultDiv.innerHTML = `
// //                 <div class="error">
// //                     <strong>
// //                         Connection Failed
// //                     </strong>
// //                     <br><br>
// //                     Could not connect to the prediction server.
// //                     <br>
// //                     ${error.message}
// //                 </div>
// //             `;
// //         }
// //     }
// // );


// // /* =========================================
// //    RISK METER
// // ========================================= */

// // function animateRiskMeter(
// //     percentage
// // ) {

// //     const progress =
// //         document.querySelector(
// //             ".meter-progress"
// //         );

// //     if (!progress) return;

// //     const circumference = 502;

// //     const value =
// //         Math.min(
// //             Math.max(
// //                 Number(percentage),
// //                 0
// //             ),
// //             100
// //         );

// //     const offset =
// //         circumference -
// //         (value / 100) *
// //         circumference;


// //     progress.style.strokeDasharray =
// //         circumference;

// //     progress.style.strokeDashoffset =
// //         circumference;


// //     requestAnimationFrame(
// //         function () {

// //             progress.style.transition =
// //                 "stroke-dashoffset 1.4s ease-out";

// //             progress.style.strokeDashoffset =
// //                 offset;
// //         }
// //     );
// // }


// // /* =========================================
// //    HISTORY
// // ========================================= */

// // async function loadHistory() {

// //     const token = getToken();

// //     if (!token) {

// //         historyList.innerHTML = `
// //             <div class="history-empty">
// //                 Sign in to view your prediction history.
// //             </div>
// //         `;

// //         return;
// //     }


// //     try {

// //         const response =
// //             await fetch(
// //                 API_URL + "/history",
// //                 {
// //                     headers: {
// //                         "Authorization":
// //                             "Bearer " + token
// //                     }
// //                 }
// //             );


// //         const data =
// //             await response.json();


// //         if (
// //             response.status === 401
// //         ) {

// //             clearSession();

// //             showAuth();

// //             return;
// //         }


// //         if (
// //             !data.history ||
// //             data.history.length === 0
// //         ) {

// //             historyList.innerHTML = `
// //                 <div class="history-empty">
// //                     No prediction history yet.
// //                 </div>
// //             `;

// //             return;
// //         }


// //         historyList.innerHTML =
// //             data.history
// //                 .map(
// //                     function (item) {

// //                         const score =
// //                             Number(
// //                                 item.risk_percentage
// //                             ).toFixed(1);


// //                         const date =
// //                             new Date(
// //                                 item.created_at +
// //                                 "Z"
// //                             ).toLocaleString();


// //                         return `
// //                             <div class="history-row">

// //                                 <div class="history-info">

// //                                     <strong>
// //                                         Assessment #${item.id}
// //                                     </strong>

// //                                     <span>
// //                                         Patient Age: ${item.age}
// //                                     </span>

// //                                     <small>
// //                                         ${date}
// //                                     </small>

// //                                 </div>


// //                                 <div class="history-risk">

// //                                     <span class="history-score">
// //                                         ${score}%
// //                                     </span>

// //                                     <span class="history-level">
// //                                         ${item.risk_level} Risk
// //                                     </span>

// //                                 </div>

// //                             </div>
// //                         `;
// //                     }
// //                 )
// //                 .join("");


// //     } catch (error) {

// //         historyList.innerHTML = `
// //             <div class="history-empty">
// //                 Unable to load prediction history.
// //             </div>
// //         `;
// //     }
// // }


// // refreshHistory.addEventListener(
// //     "click",
// //     loadHistory
// // );







// // // =========================================
// // // ANALYTICS
// // // =========================================

// // async function loadAnalytics() {

// //     const token = getToken();

// //     if (!token) {
// //         return;
// //     }

// //     try {

// //         const response = await fetch(
// //             API_URL + "/analytics",
// //             {
// //                 headers: {
// //                     "Authorization":
// //                         "Bearer " + token
// //                 }
// //             }
// //         );

// //         if (response.status === 401) {
// //             clearSession();
// //             showAuth();
// //             return;
// //         }

// //         const data = await response.json();

// //         if (!data.analytics) {
// //             return;
// //         }

// //         const stats = data.analytics;

// //         document.getElementById(
// //             "totalAssessments"
// //         ).textContent = stats.total;

// //         document.getElementById(
// //             "highRiskCount"
// //         ).textContent = stats.high;

// //         document.getElementById(
// //             "moderateRiskCount"
// //         ).textContent = stats.moderate;

// //         document.getElementById(
// //             "lowRiskCount"
// //         ).textContent = stats.low;

// //         const average =
// //             Number(stats.average_risk || 0);

// //         document.getElementById(
// //             "averageRisk"
// //         ).textContent =
// //             average.toFixed(1) + "%";

// //         const bar =
// //             document.getElementById(
// //                 "averageRiskBar"
// //             );

// //         if (bar) {
// //             bar.style.width =
// //                 Math.min(
// //                     Math.max(average, 0),
// //                     100
// //                 ) + "%";
// //         }

// //     } catch (error) {

// //         console.error(
// //             "Analytics loading failed:",
// //             error
// //         );
// //     }
// // }


// // /* =========================================
// //    INITIAL AUTH CHECK
// // ========================================= */

// // async function initializeApp() {

// //     const token =
// //         getToken();

// //     if (!token) {

// //         showAuth();

// //         updateAuthMode();

// //         return;
// //     }


// //     try {

// //         const response =
// //             await fetch(
// //                 API_URL + "/me",
// //                 {
// //                     headers: {
// //                         "Authorization":
// //                             "Bearer " + token
// //                     }
// //                 }
// //             );


// //         if (!response.ok) {

// //             clearSession();

// //             showAuth();

// //             updateAuthMode();

// //             return;
// //         }


// //         const data =
// //             await response.json();


// //         showApp(data.user);

// //     } catch (error) {

// //         /*
// //          * Token is still preserved.
// //          * User can retry when backend is running.
// //          */

// //         const savedUser =
// //             localStorage.getItem(
// //                 "heartai_user"
// //             );


// //         if (savedUser) {

// //             showApp(
// //                 JSON.parse(savedUser)
// //             );

// //         } else {

// //             showAuth();

// //         }
// //     }
// // }


// // initializeApp();











// // // =========================================
// // // SMART MEDICAL INPUT VALIDATION
// // // =========================================

// // function validateMedicalInputs() {

// //     const fields = {
// //         age: {
// //             label: "Age",
// //             min: 18,
// //             max: 100
// //         },

// //         trestbps: {
// //             label: "Resting Blood Pressure",
// //             min: 70,
// //             max: 250
// //         },

// //         chol: {
// //             label: "Cholesterol",
// //             min: 100,
// //             max: 700
// //         },

// //         thalach: {
// //             label: "Maximum Heart Rate",
// //             min: 60,
// //             max: 250
// //         },

// //         oldpeak: {
// //             label: "ST Depression",
// //             min: 0,
// //             max: 10
// //         }
// //     };

// //     for (const [id, rules] of Object.entries(fields)) {

// //         const input = document.getElementById(id);

// //         if (!input) continue;

// //         const value = Number(input.value);

// //         if (
// //             input.value === "" ||
// //             Number.isNaN(value)
// //         ) {
// //             return `${rules.label} is required.`;
// //         }

// //         if (
// //             value < rules.min ||
// //             value > rules.max
// //         ) {
// //             return `${rules.label} must be between ${rules.min} and ${rules.max}.`;
// //         }
// //     }

// //     return null;
// // }
















// const API_URL = "http://127.0.0.1:5000";

// const form = document.getElementById("heartForm");
// const resultDiv = document.getElementById("result");

// const authScreen = document.getElementById("authScreen");
// const appScreen = document.getElementById("appScreen");

// const authTitle = document.getElementById("authTitle");
// const authSubtitle = document.getElementById("authSubtitle");
// const authButton = document.getElementById("authButton");

// const registerNameGroup =
//     document.getElementById("registerNameGroup");

// const authEmail =
//     document.getElementById("authEmail");

// const authPassword =
//     document.getElementById("authPassword");

// const registerName =
//     document.getElementById("registerName");

// const authMessage =
//     document.getElementById("authMessage");

// const switchAuth =
//     document.getElementById("switchAuth");

// const authSwitchText =
//     document.getElementById("authSwitchText");

// const logoutButton =
//     document.getElementById("logoutButton");

// const userNameElement =
//     document.getElementById("userName");

// const historyList =
//     document.getElementById("historyList");

// const refreshHistory =
//     document.getElementById("refreshHistory");

// let isRegisterMode = false;


// /* =========================================================
//    AUTH SESSION
// ========================================================= */

// function getToken() {
//     return localStorage.getItem("heartai_token");
// }


// function saveSession(data) {

//     localStorage.setItem(
//         "heartai_token",
//         data.token
//     );

//     localStorage.setItem(
//         "heartai_user",
//         JSON.stringify(data.user)
//     );
// }


// function clearSession() {

//     localStorage.removeItem(
//         "heartai_token"
//     );

//     localStorage.removeItem(
//         "heartai_user"
//     );
// }


// function showApp(user) {

//     authScreen.classList.add("hidden");

//     appScreen.classList.remove("hidden");

//     userNameElement.textContent =
//         user.name || "User";

//     loadHistory();
//     loadAnalytics();
// }


// function showAuth() {

//     appScreen.classList.add("hidden");

//     authScreen.classList.remove("hidden");
// }


// /* =========================================================
//    AUTH MODE
// ========================================================= */

// function updateAuthMode() {

//     authMessage.innerHTML = "";

//     authEmail.value = "";
//     authPassword.value = "";

//     if (isRegisterMode) {

//         authTitle.textContent =
//             "Create Your Account";

//         authSubtitle.textContent =
//             "Create a secure account to manage your health assessments.";

//         authButton.textContent =
//             "Create Account";

//         registerNameGroup.classList.remove(
//             "hidden"
//         );

//         authSwitchText.textContent =
//             "Already have an account?";

//         switchAuth.textContent =
//             "Sign in";

//     } else {

//         authTitle.textContent =
//             "Welcome Back";

//         authSubtitle.textContent =
//             "Sign in to access your cardiovascular risk dashboard.";

//         authButton.textContent =
//             "Sign In";

//         registerNameGroup.classList.add(
//             "hidden"
//         );

//         authSwitchText.textContent =
//             "Don't have an account?";

//         switchAuth.textContent =
//             "Create account";
//     }
// }


// switchAuth.addEventListener(
//     "click",
//     function () {

//         isRegisterMode =
//             !isRegisterMode;

//         updateAuthMode();
//     }
// );


// /* =========================================================
//    LOGIN / REGISTER
// ========================================================= */

// authButton.addEventListener(
//     "click",
//     async function () {

//         const email =
//             authEmail.value.trim();

//         const password =
//             authPassword.value;

//         const name =
//             registerName.value.trim();


//         /* Basic auth validation */

//         if (!email || !password) {

//             authMessage.innerHTML = `
//                 <div class="auth-error">
//                     Please enter your email and password.
//                 </div>
//             `;

//             return;
//         }


//         if (isRegisterMode && !name) {

//             authMessage.innerHTML = `
//                 <div class="auth-error">
//                     Please enter your full name.
//                 </div>
//             `;

//             return;
//         }


//         if (
//             isRegisterMode &&
//             password.length < 6
//         ) {

//             authMessage.innerHTML = `
//                 <div class="auth-error">
//                     Password must contain at least 6 characters.
//                 </div>
//             `;

//             return;
//         }


//         authButton.disabled = true;

//         authButton.textContent =
//             isRegisterMode
//                 ? "Creating Account..."
//                 : "Signing In...";


//         authMessage.innerHTML = "";


//         try {

//             const endpoint =
//                 isRegisterMode
//                     ? "/register"
//                     : "/login";


//             const body =
//                 isRegisterMode
//                     ? {
//                         name,
//                         email,
//                         password
//                     }
//                     : {
//                         email,
//                         password
//                     };


//             const response =
//                 await fetch(
//                     API_URL + endpoint,
//                     {
//                         method: "POST",

//                         headers: {
//                             "Content-Type":
//                                 "application/json"
//                         },

//                         body:
//                             JSON.stringify(body)
//                     }
//                 );


//             const data =
//                 await response.json();


//             if (!response.ok) {

//                 authMessage.innerHTML = `
//                     <div class="auth-error">
//                         ${data.error || "Authentication failed."}
//                     </div>
//                 `;

//                 return;
//             }


//             saveSession(data);

//             showApp(data.user);

//         } catch (error) {

//             authMessage.innerHTML = `
//                 <div class="auth-error">
//                     Could not connect to the server.
//                     Please make sure Flask is running.
//                 </div>
//             `;

//         } finally {

//             authButton.disabled = false;

//             authButton.textContent =
//                 isRegisterMode
//                     ? "Create Account"
//                     : "Sign In";
//         }
//     }
// );


// /* =========================================================
//    LOGOUT
// ========================================================= */

// logoutButton.addEventListener(
//     "click",
//     function () {

//         clearSession();

//         resultDiv.innerHTML = "";

//         showAuth();

//         authEmail.value = "";
//         authPassword.value = "";
//         registerName.value = "";

//         isRegisterMode = false;

//         updateAuthMode();
//     }
// );


// /* =========================================================
//    STEP 12
//    SMART MEDICAL VALIDATION
// ========================================================= */

// function validateMedicalInputs() {

//     const fields = {

//         age: {
//             label: "Age",
//             min: 18,
//             max: 100
//         },

//         trestbps: {
//             label: "Resting Blood Pressure",
//             min: 70,
//             max: 250
//         },

//         chol: {
//             label: "Cholesterol",
//             min: 100,
//             max: 700
//         },

//         thalach: {
//             label: "Maximum Heart Rate",
//             min: 60,
//             max: 250
//         },

//         oldpeak: {
//             label: "ST Depression",
//             min: 0,
//             max: 10
//         }

//     };


//     for (
//         const [id, rules]
//         of Object.entries(fields)
//     ) {

//         const input =
//             document.getElementById(id);


//         if (!input) {
//             continue;
//         }


//         const value =
//             Number(input.value);


//         if (
//             input.value === "" ||
//             Number.isNaN(value)
//         ) {

//             return `${rules.label} is required.`;
//         }


//         if (
//             value < rules.min ||
//             value > rules.max
//         ) {

//             return `${rules.label} must be between ${rules.min} and ${rules.max}.`;
//         }
//     }


//     return null;
// }


// /* =========================================================
//    PREDICTION
// ========================================================= */

// form.addEventListener(
//     "submit",
//     async function (e) {

//         e.preventDefault();


//         const token =
//             getToken();


//         if (!token) {

//             showAuth();

//             return;
//         }


//         /* STEP 12 VALIDATION */

//         const validationError =
//             validateMedicalInputs();


//         if (validationError) {

//             resultDiv.innerHTML = `
//                 <div class="error">
//                     <strong>
//                         Invalid Patient Information
//                     </strong>

//                     <br><br>

//                     ${validationError}
//                 </div>
//             `;

//             return;
//         }


//         const data = {

//             age:
//                 document.getElementById(
//                     "age"
//                 ).value,

//             sex:
//                 document.getElementById(
//                     "sex"
//                 ).value,

//             cp:
//                 document.getElementById(
//                     "cp"
//                 ).value,

//             trestbps:
//                 document.getElementById(
//                     "trestbps"
//                 ).value,

//             chol:
//                 document.getElementById(
//                     "chol"
//                 ).value,

//             fbs:
//                 document.getElementById(
//                     "fbs"
//                 ).value,

//             restecg:
//                 document.getElementById(
//                     "restecg"
//                 ).value,

//             thalach:
//                 document.getElementById(
//                     "thalach"
//                 ).value,

//             exang:
//                 document.getElementById(
//                     "exang"
//                 ).value,

//             oldpeak:
//                 document.getElementById(
//                     "oldpeak"
//                 ).value,

//             slope:
//                 document.getElementById(
//                     "slope"
//                 ).value,

//             ca:
//                 document.getElementById(
//                     "ca"
//                 ).value,

//             thal:
//                 document.getElementById(
//                     "thal"
//                 ).value
//         };


//         resultDiv.innerHTML = `
//             <div class="loading">
//                 <i class="fas fa-spinner fa-spin"></i>
//                 Analyzing clinical information...
//             </div>
//         `;


//         try {

//             const response =
//                 await fetch(
//                     API_URL + "/predict",
//                     {
//                         method: "POST",

//                         headers: {
//                             "Content-Type":
//                                 "application/json",

//                             "Authorization":
//                                 "Bearer " + token
//                         },

//                         body:
//                             JSON.stringify(data)
//                     }
//                 );


//             const json =
//                 await response.json();


//             if (
//                 response.status === 401
//             ) {

//                 clearSession();

//                 showAuth();

//                 return;
//             }


//             if (!response.ok) {

//                 resultDiv.innerHTML = `
//                     <div class="error">
//                         <strong>
//                             Prediction Error
//                         </strong>

//                         <br>

//                         ${json.error || "Prediction failed"}
//                     </div>
//                 `;

//                 return;
//             }


//             const riskPercentage =
//                 typeof json.risk_percentage === "number"

//                     ? json.risk_percentage.toFixed(1)

//                     : "N/A";


//             let riskClass =
//                 "low-risk";


//             if (
//                 json.risk_level ===
//                 "Moderate"
//             ) {

//                 riskClass =
//                     "moderate-risk";
//             }


//             if (
//                 json.risk_level ===
//                 "High"
//             ) {

//                 riskClass =
//                     "high-risk";
//             }


//             const explanations =
//                 Array.isArray(
//                     json.explanations
//                 )

//                     ? json.explanations

//                     : [];


//             const explanationHTML =
//                 explanations.length

//                     ?

//                     explanations
//                         .map(
//                             function (item) {

//                                 const magnitude =
//                                     Math.min(
//                                         Math.abs(
//                                             item.impact
//                                         ) * 100,
//                                         100
//                                     );


//                                 const positive =
//                                     item.impact >= 0;


//                                 return `
//                                     <div class="explanation-row">

//                                         <div class="explanation-top">

//                                             <span>
//                                                 ${item.label}
//                                             </span>

//                                             <strong
//                                                 class="${
//                                                     positive
//                                                         ? "impact-positive"
//                                                         : "impact-negative"
//                                                 }"
//                                             >

//                                                 ${
//                                                     positive
//                                                         ? "↑ Increases risk"
//                                                         : "↓ Decreases risk"
//                                                 }

//                                             </strong>

//                                         </div>


//                                         <div class="impact-track">

//                                             <div
//                                                 class="impact-fill ${
//                                                     positive
//                                                         ? "impact-positive"
//                                                         : "impact-negative"
//                                                 }"

//                                                 style="
//                                                     width: ${Math.max(
//                                                         magnitude,
//                                                         8
//                                                     )}%
//                                                 "
//                                             ></div>

//                                         </div>

//                                     </div>
//                                 `;
//                             }
//                         )
//                         .join("")


//                     :

//                     `
//                         <div class="explanation-empty">
//                             Explainability data is unavailable.
//                         </div>
//                     `;


//             resultDiv.innerHTML = `

//                 <div
//                     class="prediction-card ${riskClass}"
//                 >

//                     <div class="result-header">

//                         <div>

//                             <span class="result-mini-label">
//                                 AI ASSESSMENT
//                             </span>

//                             <h2>
//                                 Prediction Result
//                             </h2>

//                         </div>

//                         <span class="risk-badge">
//                             ${json.risk_level} Risk
//                         </span>

//                     </div>


//                     <div class="risk-dashboard">

//                         <div class="risk-meter">

//                             <svg
//                                 class="risk-circle"
//                                 viewBox="0 0 180 180"
//                             >

//                                 <circle
//                                     class="meter-bg"
//                                     cx="90"
//                                     cy="90"
//                                     r="80"
//                                 ></circle>


//                                 <circle
//                                     class="meter-progress"
//                                     cx="90"
//                                     cy="90"
//                                     r="80"
//                                 ></circle>

//                             </svg>


//                             <div class="meter-content">

//                                 <span class="meter-value">
//                                     ${riskPercentage}%
//                                 </span>

//                                 <span class="meter-label">
//                                     Risk Score
//                                 </span>

//                             </div>

//                         </div>


//                         <div class="risk-summary">

//                             <span class="summary-label">
//                                 MODEL ASSESSMENT
//                             </span>

//                             <h3>
//                                 ${json.risk_level}
//                                 Cardiovascular Risk
//                             </h3>

//                             <p>
//                                 The Random Forest model analyzed
//                                 the provided cardiovascular
//                                 parameters and generated this
//                                 estimated risk score.
//                             </p>


//                             <div class="summary-stat">

//                                 <span>
//                                     Model
//                                 </span>

//                                 <strong>
//                                     ${json.model}
//                                 </strong>

//                             </div>


//                             <div class="summary-stat">

//                                 <span>
//                                     ROC-AUC
//                                 </span>

//                                 <strong>
//                                     95.83%
//                                 </strong>

//                             </div>

//                         </div>

//                     </div>


//                     <div class="result-details">

//                         <div class="detail-box">

//                             <span>
//                                 Prediction
//                             </span>

//                             <strong>

//                                 ${
//                                     json.prediction === 1
//                                         ? "Positive"
//                                         : "Negative"
//                                 }

//                             </strong>

//                         </div>


//                         <div class="detail-box">

//                             <span>
//                                 Risk Level
//                             </span>

//                             <strong>
//                                 ${json.risk_level}
//                             </strong>

//                         </div>


//                         <div class="detail-box">

//                             <span>
//                                 Risk Score
//                             </span>

//                             <strong>
//                                 ${riskPercentage}%
//                             </strong>

//                         </div>

//                     </div>


//                     <div class="explanation-card">

//                         <div
//                             class="explanation-heading"
//                         >

//                             <div>

//                                 <span class="summary-label">
//                                     EXPLAINABLE AI
//                                 </span>

//                                 <h3>
//                                     Why this prediction?
//                                 </h3>

//                             </div>


//                             <span class="shap-badge">
//                                 SHAP
//                             </span>

//                         </div>


//                         <p
//                             class="explanation-description"
//                         >

//                             These are the strongest factors
//                             influencing this model prediction.

//                         </p>


//                         <div
//                             class="explanation-list"
//                         >

//                             ${explanationHTML}

//                         </div>

//                     </div>


//                     <div class="medical-note">

//                         <strong>
//                             Clinical Notice:
//                         </strong>

//                         This application provides an
//                         AI-generated risk estimate for
//                         educational purposes and is not a
//                         medical diagnosis.

//                     </div>

//                 </div>
//             `;


//             animateRiskMeter(
//                 riskPercentage
//             );


//             await loadHistory();

//             await loadAnalytics();


//             resultDiv.scrollIntoView({
//                 behavior: "smooth",
//                 block: "nearest"
//             });


//         } catch (error) {

//             resultDiv.innerHTML = `
//                 <div class="error">

//                     <strong>
//                         Connection Failed
//                     </strong>

//                     <br><br>

//                     Could not connect to the
//                     prediction server.

//                     <br>

//                     ${error.message}

//                 </div>
//             `;
//         }
//     }
// );


// /* =========================================================
//    RISK METER
// ========================================================= */

// function animateRiskMeter(
//     percentage
// ) {

//     const progress =
//         document.querySelector(
//             ".meter-progress"
//         );


//     if (!progress) {
//         return;
//     }


//     const circumference =
//         502;


//     const value =
//         Math.min(
//             Math.max(
//                 Number(percentage),
//                 0
//             ),
//             100
//         );


//     const offset =
//         circumference -
//         (value / 100) *
//         circumference;


//     progress.style.strokeDasharray =
//         circumference;


//     progress.style.strokeDashoffset =
//         circumference;


//     requestAnimationFrame(
//         function () {

//             progress.style.transition =
//                 "stroke-dashoffset 1.4s ease-out";

//             progress.style.strokeDashoffset =
//                 offset;
//         }
//     );
// }


// /* =========================================================
//    HISTORY
// ========================================================= */

// async function loadHistory() {

//     const token =
//         getToken();


//     if (!token) {

//         historyList.innerHTML = `
//             <div class="history-empty">
//                 Sign in to view your prediction history.
//             </div>
//         `;

//         return;
//     }


//     try {

//         const response =
//             await fetch(
//                 API_URL + "/history",
//                 {
//                     headers: {
//                         "Authorization":
//                             "Bearer " + token
//                     }
//                 }
//             );


//         const data =
//             await response.json();


//         if (
//             response.status === 401
//         ) {

//             clearSession();

//             showAuth();

//             return;
//         }


//         if (
//             !data.history ||
//             data.history.length === 0
//         ) {

//             historyList.innerHTML = `
//                 <div class="history-empty">
//                     No prediction history yet.
//                 </div>
//             `;

//             return;
//         }


//         historyList.innerHTML =
//             data.history
//                 .map(
//                     function (item) {

//                         const score =
//                             Number(
//                                 item.risk_percentage
//                             ).toFixed(1);


//                         const date =
//                             new Date(
//                                 item.created_at +
//                                 "Z"
//                             ).toLocaleString();


//                         return `
//                             <div class="history-row">

//                                 <div class="history-info">

//                                     <strong>
//                                         Assessment #${item.id}
//                                     </strong>

//                                     <span>
//                                         Patient Age: ${item.age}
//                                     </span>

//                                     <small>
//                                         ${date}
//                                     </small>

//                                 </div>


//                                 <div class="history-risk">

//                                     <span class="history-score">
//                                         ${score}%
//                                     </span>

//                                     <span class="history-level">
//                                         ${item.risk_level} Risk
//                                     </span>

//                                 </div>

//                             </div>
//                         `;
//                     }
//                 )
//                 .join("");


//     } catch (error) {

//         historyList.innerHTML = `
//             <div class="history-empty">
//                 Unable to load prediction history.
//             </div>
//         `;
//     }
// }


// refreshHistory.addEventListener(
//     "click",
//     loadHistory
// );


// /* =========================================================
//    ANALYTICS
// ========================================================= */

// async function loadAnalytics() {

//     const token =
//         getToken();


//     if (!token) {
//         return;
//     }


//     try {

//         const response =
//             await fetch(
//                 API_URL + "/analytics",
//                 {
//                     headers: {
//                         "Authorization":
//                             "Bearer " + token
//                     }
//                 }
//             );


//         if (
//             response.status === 401
//         ) {

//             clearSession();

//             showAuth();

//             return;
//         }


//         const data =
//             await response.json();


//         if (!data.analytics) {
//             return;
//         }


//         const stats =
//             data.analytics;


//         document.getElementById(
//             "totalAssessments"
//         ).textContent =
//             stats.total;


//         document.getElementById(
//             "highRiskCount"
//         ).textContent =
//             stats.high;


//         document.getElementById(
//             "moderateRiskCount"
//         ).textContent =
//             stats.moderate;


//         document.getElementById(
//             "lowRiskCount"
//         ).textContent =
//             stats.low;


//         const average =
//             Number(
//                 stats.average_risk || 0
//             );


//         document.getElementById(
//             "averageRisk"
//         ).textContent =
//             average.toFixed(1) + "%";


//         const bar =
//             document.getElementById(
//                 "averageRiskBar"
//             );


//         if (bar) {

//             bar.style.width =
//                 Math.min(
//                     Math.max(
//                         average,
//                         0
//                     ),
//                     100
//                 ) + "%";
//         }


//     } catch (error) {

//         console.error(
//             "Analytics loading failed:",
//             error
//         );
//     }
// }


// /* =========================================================
//    INITIAL AUTH CHECK
// ========================================================= */

// async function initializeApp() {

//     const token =
//         getToken();


//     if (!token) {

//         showAuth();

//         updateAuthMode();

//         return;
//     }


//     try {

//         const response =
//             await fetch(
//                 API_URL + "/me",
//                 {
//                     headers: {
//                         "Authorization":
//                             "Bearer " + token
//                     }
//                 }
//             );


//         if (!response.ok) {

//             clearSession();

//             showAuth();

//             updateAuthMode();

//             return;
//         }


//         const data =
//             await response.json();


//         showApp(data.user);


//     } catch (error) {

//         const savedUser =
//             localStorage.getItem(
//                 "heartai_user"
//             );


//         if (savedUser) {

//             try {

//                 showApp(
//                     JSON.parse(
//                         savedUser
//                     )
//                 );

//             } catch {

//                 clearSession();

//                 showAuth();
//             }

//         } else {

//             showAuth();

//         }
//     }
// }


// initializeApp();











// const API_BASE_URL = "http://127.0.0.1:5000";

// const form = document.getElementById("heartForm");
// const resultDiv = document.getElementById("result");

// const authScreen = document.getElementById("authScreen");
// const appScreen = document.getElementById("appScreen");

// const authTitle =
//     document.getElementById("authTitle");

// const authSubtitle =
//     document.getElementById("authSubtitle");

// const authButton =
//     document.getElementById("authButton");

// const registerNameGroup =
//     document.getElementById("registerNameGroup");

// const authEmail =
//     document.getElementById("authEmail");

// const authPassword =
//     document.getElementById("authPassword");

// const registerName =
//     document.getElementById("registerName");

// const authMessage =
//     document.getElementById("authMessage");

// const switchAuth =
//     document.getElementById("switchAuth");

// const authSwitchText =
//     document.getElementById("authSwitchText");

// const logoutButton =
//     document.getElementById("logoutButton");

// const userNameElement =
//     document.getElementById("userName");

// const historyList =
//     document.getElementById("historyList");

// const refreshHistory =
//     document.getElementById("refreshHistory");

// let isRegisterMode = false;


// /* =========================================================
//    SESSION
// ========================================================= */

// function getToken() {
//     return localStorage.getItem("heartai_token");
// }


// function saveSession(data) {

//     localStorage.setItem(
//         "heartai_token",
//         data.token
//     );

//     localStorage.setItem(
//         "heartai_user",
//         JSON.stringify(data.user)
//     );
// }


// function clearSession() {

//     localStorage.removeItem(
//         "heartai_token"
//     );

//     localStorage.removeItem(
//         "heartai_user"
//     );
// }


// function showApp(user) {

//     authScreen.classList.add("hidden");

//     appScreen.classList.remove("hidden");

//     userNameElement.textContent =
//         user.name || "User";

//     loadHistory();
//     loadAnalytics();
// }


// function showAuth() {

//     appScreen.classList.add("hidden");

//     authScreen.classList.remove("hidden");
// }


// /* =========================================================
//    AUTH MODE
// ========================================================= */

// function updateAuthMode() {

//     authMessage.innerHTML = "";

//     authEmail.value = "";
//     authPassword.value = "";

//     if (isRegisterMode) {

//         authTitle.textContent =
//             "Create Your Account";

//         authSubtitle.textContent =
//             "Create a secure account to manage your health assessments.";

//         authButton.textContent =
//             "Create Account";

//         registerNameGroup.classList.remove(
//             "hidden"
//         );

//         authSwitchText.textContent =
//             "Already have an account?";

//         switchAuth.textContent =
//             "Sign in";

//     } else {

//         authTitle.textContent =
//             "Welcome Back";

//         authSubtitle.textContent =
//             "Sign in to access your cardiovascular risk dashboard.";

//         authButton.textContent =
//             "Sign In";

//         registerNameGroup.classList.add(
//             "hidden"
//         );

//         authSwitchText.textContent =
//             "Don't have an account?";

//         switchAuth.textContent =
//             "Create account";
//     }
// }


// switchAuth.addEventListener(
//     "click",
//     function () {

//         isRegisterMode =
//             !isRegisterMode;

//         updateAuthMode();
//     }
// );


// /* =========================================================
//    LOGIN / REGISTER
// ========================================================= */

// authButton.addEventListener(
//     "click",
//     async function () {

//         const email =
//             authEmail.value.trim();

//         const password =
//             authPassword.value;

//         const name =
//             registerName.value.trim();


//         if (!email || !password) {

//             authMessage.innerHTML = `
//                 <div class="auth-error">
//                     Please enter your email and password.
//                 </div>
//             `;

//             return;
//         }


//         if (isRegisterMode && !name) {

//             authMessage.innerHTML = `
//                 <div class="auth-error">
//                     Please enter your full name.
//                 </div>
//             `;

//             return;
//         }


//         if (
//             isRegisterMode &&
//             password.length < 6
//         ) {

//             authMessage.innerHTML = `
//                 <div class="auth-error">
//                     Password must contain at least 6 characters.
//                 </div>
//             `;

//             return;
//         }


//         authButton.disabled = true;

//         authButton.textContent =
//             isRegisterMode
//                 ? "Creating Account..."
//                 : "Signing In...";

//         authMessage.innerHTML = "";


//         try {

//             const endpoint =
//                 isRegisterMode
//                     ? "/register"
//                     : "/login";


//             const body =
//                 isRegisterMode
//                     ? {
//                         name,
//                         email,
//                         password
//                     }
//                     : {
//                         email,
//                         password
//                     };


//             const response =
//                 await fetch(
//                     API_URL + endpoint,
//                     {
//                         method: "POST",

//                         headers: {
//                             "Content-Type":
//                                 "application/json"
//                         },

//                         body:
//                             JSON.stringify(body)
//                     }
//                 );


//             const data =
//                 await response.json();


//             if (!response.ok) {

//                 authMessage.innerHTML = `
//                     <div class="auth-error">
//                         ${data.error || "Authentication failed."}
//                     </div>
//                 `;

//                 return;
//             }


//             saveSession(data);

//             showApp(data.user);

//         } catch (error) {

//             authMessage.innerHTML = `
//                 <div class="auth-error">
//                     Could not connect to the server.
//                     Please make sure Flask is running.
//                 </div>
//             `;

//         } finally {

//             authButton.disabled = false;

//             authButton.textContent =
//                 isRegisterMode
//                     ? "Create Account"
//                     : "Sign In";
//         }
//     }
// );


// /* =========================================================
//    LOGOUT
// ========================================================= */

// logoutButton.addEventListener(
//     "click",
//     function () {

//         clearSession();

//         resultDiv.innerHTML = "";

//         showAuth();

//         authEmail.value = "";
//         authPassword.value = "";
//         registerName.value = "";

//         isRegisterMode = false;

//         updateAuthMode();
//     }
// );


// /* =========================================================
//    SMART VALIDATION
// ========================================================= */

// function validateMedicalInputs() {

//     const fields = {

//         age: {
//             label: "Age",
//             min: 18,
//             max: 100
//         },

//         trestbps: {
//             label: "Resting Blood Pressure",
//             min: 70,
//             max: 250
//         },

//         chol: {
//             label: "Cholesterol",
//             min: 100,
//             max: 700
//         },

//         thalach: {
//             label: "Maximum Heart Rate",
//             min: 60,
//             max: 250
//         },

//         oldpeak: {
//             label: "ST Depression",
//             min: 0,
//             max: 10
//         }

//     };


//     for (
//         const [id, rules]
//         of Object.entries(fields)
//     ) {

//         const input =
//             document.getElementById(id);


//         if (!input) {
//             continue;
//         }


//         const value =
//             Number(input.value);


//         if (
//             input.value === "" ||
//             Number.isNaN(value)
//         ) {

//             return `${rules.label} is required.`;
//         }


//         if (
//             value < rules.min ||
//             value > rules.max
//         ) {

//             return `${rules.label} must be between ${rules.min} and ${rules.max}.`;
//         }
//     }


//     return null;
// }


// /* =========================================================
//    PREDICTION
// ========================================================= */

// form.addEventListener(
//     "submit",
//     async function (e) {

//         e.preventDefault();


//         const token =
//             getToken();


//         if (!token) {

//             showAuth();

//             return;
//         }


//         const validationError =
//             validateMedicalInputs();


//         if (validationError) {

//             resultDiv.innerHTML = `
//                 <div class="error">

//                     <strong>
//                         Invalid Patient Information
//                     </strong>

//                     <br><br>

//                     ${validationError}

//                 </div>
//             `;

//             return;
//         }


//         const data = {

//             age:
//                 document.getElementById(
//                     "age"
//                 ).value,

//             sex:
//                 document.getElementById(
//                     "sex"
//                 ).value,

//             cp:
//                 document.getElementById(
//                     "cp"
//                 ).value,

//             trestbps:
//                 document.getElementById(
//                     "trestbps"
//                 ).value,

//             chol:
//                 document.getElementById(
//                     "chol"
//                 ).value,

//             fbs:
//                 document.getElementById(
//                     "fbs"
//                 ).value,

//             restecg:
//                 document.getElementById(
//                     "restecg"
//                 ).value,

//             thalach:
//                 document.getElementById(
//                     "thalach"
//                 ).value,

//             exang:
//                 document.getElementById(
//                     "exang"
//                 ).value,

//             oldpeak:
//                 document.getElementById(
//                     "oldpeak"
//                 ).value,

//             slope:
//                 document.getElementById(
//                     "slope"
//                 ).value,

//             ca:
//                 document.getElementById(
//                     "ca"
//                 ).value,

//             thal:
//                 document.getElementById(
//                     "thal"
//                 ).value
//         };


//         resultDiv.innerHTML = `
//             <div class="loading">

//                 <i class="fas fa-spinner fa-spin"></i>

//                 Analyzing clinical information...

//             </div>
//         `;


//         try {

//             const response =
//                 await fetch(
//                     API_URL + "/predict",
//                     {
//                         method: "POST",

//                         headers: {
//                             "Content-Type":
//                                 "application/json",

//                             "Authorization":
//                                 "Bearer " + token
//                         },

//                         body:
//                             JSON.stringify(data)
//                     }
//                 );


//             const json =
//                 await response.json();


//             if (
//                 response.status === 401
//             ) {

//                 clearSession();

//                 showAuth();

//                 return;
//             }


//             if (!response.ok) {

//                 resultDiv.innerHTML = `
//                     <div class="error">

//                         <strong>
//                             Prediction Error
//                         </strong>

//                         <br>

//                         ${json.error || "Prediction failed"}

//                     </div>
//                 `;

//                 return;
//             }


//             const riskPercentage =
//                 typeof json.risk_percentage === "number"

//                     ? json.risk_percentage.toFixed(1)

//                     : "N/A";


//             let riskClass =
//                 "low-risk";


//             if (
//                 json.risk_level === "Moderate"
//             ) {

//                 riskClass =
//                     "moderate-risk";
//             }


//             if (
//                 json.risk_level === "High"
//             ) {

//                 riskClass =
//                     "high-risk";
//             }


//             const explanations =
//                 Array.isArray(
//                     json.explanations
//                 )

//                     ? json.explanations

//                     : [];


//             const explanationHTML =
//                 explanations.length

//                     ?

//                     explanations
//                         .map(
//                             function (item) {

//                                 const magnitude =
//                                     Math.min(
//                                         Math.abs(
//                                             item.impact
//                                         ) * 100,
//                                         100
//                                     );


//                                 const positive =
//                                     item.impact >= 0;


//                                 return `
//                                     <div class="explanation-row">

//                                         <div class="explanation-top">

//                                             <span>
//                                                 ${item.label}
//                                             </span>

//                                             <strong
//                                                 class="${
//                                                     positive
//                                                         ? "impact-positive"
//                                                         : "impact-negative"
//                                                 }"
//                                             >

//                                                 ${
//                                                     positive
//                                                         ? "↑ Increases risk"
//                                                         : "↓ Decreases risk"
//                                                 }

//                                             </strong>

//                                         </div>


//                                         <div class="impact-track">

//                                             <div
//                                                 class="impact-fill ${
//                                                     positive
//                                                         ? "impact-positive"
//                                                         : "impact-negative"
//                                                 }"

//                                                 style="
//                                                     width: ${Math.max(
//                                                         magnitude,
//                                                         8
//                                                     )}%
//                                                 "
//                                             ></div>

//                                         </div>

//                                     </div>
//                                 `;
//                             }
//                         )
//                         .join("")


//                     :

//                     `
//                         <div class="explanation-empty">
//                             Explainability data is unavailable.
//                         </div>
//                     `;


//             resultDiv.innerHTML = `

//                 <div
//                     class="prediction-card ${riskClass}"
//                 >

//                     <div class="result-header">

//                         <div>

//                             <span class="result-mini-label">
//                                 AI ASSESSMENT
//                             </span>

//                             <h2>
//                                 Prediction Result
//                             </h2>

//                         </div>

//                         <span class="risk-badge">
//                             ${json.risk_level} Risk
//                         </span>

//                     </div>


//                     <div class="risk-dashboard">

//                         <div class="risk-meter">

//                             <svg
//                                 class="risk-circle"
//                                 viewBox="0 0 180 180"
//                             >

//                                 <circle
//                                     class="meter-bg"
//                                     cx="90"
//                                     cy="90"
//                                     r="80"
//                                 ></circle>


//                                 <circle
//                                     class="meter-progress"
//                                     cx="90"
//                                     cy="90"
//                                     r="80"
//                                 ></circle>

//                             </svg>


//                             <div class="meter-content">

//                                 <span class="meter-value">
//                                     ${riskPercentage}%
//                                 </span>

//                                 <span class="meter-label">
//                                     Risk Score
//                                 </span>

//                             </div>

//                         </div>


//                         <div class="risk-summary">

//                             <span class="summary-label">
//                                 MODEL ASSESSMENT
//                             </span>


//                             <h3>

//                                 ${json.risk_level}
//                                 Cardiovascular Risk

//                             </h3>


//                             <p>

//                                 The Random Forest model analyzed
//                                 the provided cardiovascular
//                                 parameters and generated this
//                                 estimated risk score.

//                             </p>


//                             <div class="summary-stat">

//                                 <span>
//                                     Model
//                                 </span>

//                                 <strong>
//                                     ${json.model}
//                                 </strong>

//                             </div>


//                             <div class="summary-stat">

//                                 <span>
//                                     ROC-AUC
//                                 </span>

//                                 <strong>
//                                     95.83%
//                                 </strong>

//                             </div>

//                         </div>

//                     </div>


//                     <div class="result-details">

//                         <div class="detail-box">

//                             <span>
//                                 Prediction
//                             </span>

//                             <strong>

//                                 ${
//                                     json.prediction === 1
//                                         ? "Positive"
//                                         : "Negative"
//                                 }

//                             </strong>

//                         </div>


//                         <div class="detail-box">

//                             <span>
//                                 Risk Level
//                             </span>

//                             <strong>
//                                 ${json.risk_level}
//                             </strong>

//                         </div>


//                         <div class="detail-box">

//                             <span>
//                                 Risk Score
//                             </span>

//                             <strong>
//                                 ${riskPercentage}%
//                             </strong>

//                         </div>

//                     </div>


//                     <div class="explanation-card">

//                         <div
//                             class="explanation-heading"
//                         >

//                             <div>

//                                 <span class="summary-label">
//                                     EXPLAINABLE AI
//                                 </span>

//                                 <h3>
//                                     Why this prediction?
//                                 </h3>

//                             </div>


//                             <span class="shap-badge">
//                                 SHAP
//                             </span>

//                         </div>


//                         <p
//                             class="explanation-description"
//                         >

//                             These are the strongest factors
//                             influencing this model prediction.

//                         </p>


//                         <div
//                             class="explanation-list"
//                         >

//                             ${explanationHTML}

//                         </div>

//                     </div>


//                     <!-- DOWNLOAD REPORT -->

//                     <div class="report-actions">

//                         <button
//                             type="button"
//                             id="downloadReport"
//                             class="download-report-button"
//                         >

//                             <i class="fas fa-file-arrow-down"></i>

//                             Download Prediction Report

//                         </button>

//                     </div>


//                     <div class="medical-note">

//                         <strong>
//                             Clinical Notice:
//                         </strong>

//                         This application provides an
//                         AI-generated risk estimate for
//                         educational purposes and is not a
//                         medical diagnosis.

//                     </div>

//                 </div>

//             `;


//             animateRiskMeter(
//                 riskPercentage
//             );


//             setupReportDownload(
//                 data,
//                 json
//             );


//             await loadHistory();

//             await loadAnalytics();


//             resultDiv.scrollIntoView({
//                 behavior: "smooth",
//                 block: "nearest"
//             });


//         } catch (error) {

//             resultDiv.innerHTML = `
//                 <div class="error">

//                     <strong>
//                         Connection Failed
//                     </strong>

//                     <br><br>

//                     Could not connect to the
//                     prediction server.

//                     <br>

//                     ${error.message}

//                 </div>
//             `;
//         }
//     }
// );


// /* =========================================================
//    RISK METER
// ========================================================= */

// function animateRiskMeter(
//     percentage
// ) {

//     const progress =
//         document.querySelector(
//             ".meter-progress"
//         );


//     if (!progress) {
//         return;
//     }


//     const circumference =
//         502;


//     const value =
//         Math.min(
//             Math.max(
//                 Number(percentage),
//                 0
//             ),
//             100
//         );


//     const offset =
//         circumference -
//         (value / 100) *
//         circumference;


//     progress.style.strokeDasharray =
//         circumference;


//     progress.style.strokeDashoffset =
//         circumference;


//     requestAnimationFrame(
//         function () {

//             progress.style.transition =
//                 "stroke-dashoffset 1.4s ease-out";

//             progress.style.strokeDashoffset =
//                 offset;

//         }
//     );
// }


// /* =========================================================
//    HISTORY
// ========================================================= */

// async function loadHistory() {

//     const token =
//         getToken();


//     if (!token) {

//         historyList.innerHTML = `
//             <div class="history-empty">
//                 Sign in to view your prediction history.
//             </div>
//         `;

//         return;
//     }


//     try {

//         const response =
//             await fetch(
//                 API_URL + "/history",
//                 {
//                     headers: {
//                         "Authorization":
//                             "Bearer " + token
//                     }
//                 }
//             );


//         const data =
//             await response.json();


//         if (
//             response.status === 401
//         ) {

//             clearSession();

//             showAuth();

//             return;
//         }


//         if (
//             !data.history ||
//             data.history.length === 0
//         ) {

//             historyList.innerHTML = `
//                 <div class="history-empty">
//                     No prediction history yet.
//                 </div>
//             `;

//             return;
//         }


//         historyList.innerHTML =
//             data.history
//                 .map(
//                     function (item) {

//                         const score =
//                             Number(
//                                 item.risk_percentage
//                             ).toFixed(1);


//                         const date =
//                             new Date(
//                                 item.created_at +
//                                 "Z"
//                             ).toLocaleString();


//                         return `
//                             <div class="history-row">

//                                 <div class="history-info">

//                                     <strong>
//                                         Assessment #${item.id}
//                                     </strong>

//                                     <span>
//                                         Patient Age: ${item.age}
//                                     </span>

//                                     <small>
//                                         ${date}
//                                     </small>

//                                 </div>


//                                 <div class="history-risk">

//                                     <span class="history-score">
//                                         ${score}%
//                                     </span>

//                                     <span class="history-level">
//                                         ${item.risk_level} Risk
//                                     </span>

//                                 </div>

//                             </div>
//                         `;
//                     }
//                 )
//                 .join("");


//     } catch (error) {

//         historyList.innerHTML = `
//             <div class="history-empty">
//                 Unable to load prediction history.
//             </div>
//         `;
//     }
// }


// /* =========================================================
//    ANALYTICS
// ========================================================= */

// async function loadAnalytics() {

//     const token =
//         getToken();


//     if (!token) {
//         return;
//     }


//     try {

//         const response =
//             await fetch(
//                 API_URL + "/analytics",
//                 {
//                     headers: {
//                         "Authorization":
//                             "Bearer " + token
//                     }
//                 }
//             );


//         if (
//             response.status === 401
//         ) {

//             clearSession();

//             showAuth();

//             return;
//         }


//         const data =
//             await response.json();


//         if (!data.analytics) {
//             return;
//         }


//         const stats =
//             data.analytics;


//         const total =
//             Number(stats.total || 0);

//         const high =
//             Number(stats.high || 0);

//         const moderate =
//             Number(stats.moderate || 0);

//         const low =
//             Number(stats.low || 0);


//         document.getElementById(
//             "totalAssessments"
//         ).textContent =
//             total;


//         document.getElementById(
//             "highRiskCount"
//         ).textContent =
//             high;


//         document.getElementById(
//             "moderateRiskCount"
//         ).textContent =
//             moderate;


//         document.getElementById(
//             "lowRiskCount"
//         ).textContent =
//             low;


//         const average =
//             Number(
//                 stats.average_risk || 0
//             );


//         document.getElementById(
//             "averageRisk"
//         ).textContent =
//             average.toFixed(1) + "%";


//         const averageBar =
//             document.getElementById(
//                 "averageRiskBar"
//             );


//         if (averageBar) {

//             averageBar.style.width =
//                 Math.min(
//                     Math.max(
//                         average,
//                         0
//                     ),
//                     100
//                 ) + "%";
//         }


//         const distributionTotal =
//             total;


//         document.getElementById(
//             "distributionTotal"
//         ).textContent =
//             distributionTotal +
//             (
//                 distributionTotal === 1
//                     ? " assessment"
//                     : " assessments"
//             );


//         if (total === 0) {

//             setDistributionValue(
//                 "highRiskBar",
//                 "highRiskPercent",
//                 0
//             );

//             setDistributionValue(
//                 "moderateRiskBar",
//                 "moderateRiskPercent",
//                 0
//             );

//             setDistributionValue(
//                 "lowRiskBar",
//                 "lowRiskPercent",
//                 0
//             );

//         } else {

//             const highPercent =
//                 (high / total) * 100;

//             const moderatePercent =
//                 (moderate / total) * 100;

//             const lowPercent =
//                 (low / total) * 100;


//             setDistributionValue(
//                 "highRiskBar",
//                 "highRiskPercent",
//                 highPercent
//             );

//             setDistributionValue(
//                 "moderateRiskBar",
//                 "moderateRiskPercent",
//                 moderatePercent
//             );

//             setDistributionValue(
//                 "lowRiskBar",
//                 "lowRiskPercent",
//                 lowPercent
//             );
//         }


//     } catch (error) {

//         console.error(
//             "Analytics loading failed:",
//             error
//         );
//     }
// }


// function setDistributionValue(
//     barId,
//     textId,
//     percentage
// ) {

//     const bar =
//         document.getElementById(
//             barId
//         );

//     const text =
//         document.getElementById(
//             textId
//         );


//     const value =
//         Math.max(
//             0,
//             Math.min(
//                 Number(percentage) || 0,
//                 100
//             )
//         );


//     if (bar) {

//         requestAnimationFrame(
//             function () {

//                 bar.style.width =
//                     value + "%";

//             }
//         );
//     }


//     if (text) {

//         text.textContent =
//             value.toFixed(1) + "%";
//     }
// }


// /* =========================================================
//    STEP 14
//    DOWNLOADABLE PREDICTION REPORT
// ========================================================= */

// function setupReportDownload(
//     patientData,
//     predictionData
// ) {

//     const button =
//         document.getElementById(
//             "downloadReport"
//         );


//     if (!button) {
//         return;
//     }


//     button.addEventListener(
//         "click",
//         function () {

//             downloadPredictionReport(
//                 patientData,
//                 predictionData
//             );

//         }
//     );
// }


// function downloadPredictionReport(
//     patientData,
//     predictionData
// ) {

//     const userData =
//         localStorage.getItem(
//             "heartai_user"
//         );


//     let currentUser = {
//         name: "HeartAI User",
//         email: ""
//     };


//     if (userData) {

//         try {

//             currentUser =
//                 JSON.parse(userData);

//         } catch {

//             currentUser = {
//                 name: "HeartAI User",
//                 email: ""
//             };

//         }
//     }


//     const reportDate =
//         new Date()
//             .toLocaleString();


//     const risk =
//         Number(
//             predictionData.risk_percentage || 0
//         ).toFixed(1);


//     const prediction =
//         predictionData.prediction === 1
//             ? "Positive"
//             : "Negative";


//     const explanations =
//         Array.isArray(
//             predictionData.explanations
//         )
//             ? predictionData.explanations
//             : [];


//     const patientRows = [

//         ["Age", patientData.age],

//         [
//             "Sex",
//             patientData.sex === "1"
//                 ? "Male"
//                 : "Female"
//         ],

//         [
//             "Chest Pain Type",
//             getChestPainLabel(
//                 patientData.cp
//             )
//         ],

//         [
//             "Resting Blood Pressure",
//             patientData.trestbps + " mm Hg"
//         ],

//         [
//             "Cholesterol",
//             patientData.chol + " mg/dl"
//         ],

//         [
//             "Fasting Blood Sugar",
//             patientData.fbs === "1"
//                 ? "Yes"
//                 : "No"
//         ],

//         [
//             "Resting ECG",
//             getECGLabel(
//                 patientData.restecg
//             )
//         ],

//         [
//             "Maximum Heart Rate",
//             patientData.thalach + " BPM"
//         ],

//         [
//             "Exercise Induced Angina",
//             patientData.exang === "1"
//                 ? "Yes"
//                 : "No"
//         ],

//         [
//             "ST Depression",
//             patientData.oldpeak
//         ],

//         [
//             "ST Segment Slope",
//             getSlopeLabel(
//                 patientData.slope
//             )
//         ],

//         [
//             "Major Vessels",
//             patientData.ca
//         ],

//         [
//             "Thalassemia",
//             getThalLabel(
//                 patientData.thal
//             )
//         ]

//     ];


//     const patientTable =
//         patientRows
//             .map(
//                 function (row) {

//                     return `
//                         <tr>
//                             <td>${escapeHTML(row[0])}</td>
//                             <td>${escapeHTML(row[1])}</td>
//                         </tr>
//                     `;

//                 }
//             )
//             .join("");


//     const shapRows =
//         explanations.length

//             ? explanations
//                 .map(
//                     function (item) {

//                         const direction =
//                             item.impact >= 0
//                                 ? "Increases risk"
//                                 : "Decreases risk";

//                         return `
//                             <tr>
//                                 <td>
//                                     ${escapeHTML(item.label)}
//                                 </td>

//                                 <td>
//                                     ${direction}
//                                 </td>
//                             </tr>
//                         `;

//                     }
//                 )
//                 .join("")

//             : `
//                 <tr>
//                     <td colspan="2">
//                         Explainability data unavailable.
//                     </td>
//                 </tr>
//             `;


//     const reportHTML = `

// <!DOCTYPE html>

// <html lang="en">

// <head>

// <meta charset="UTF-8">

// <title>HeartAI Prediction Report</title>

// <style>

// * {
//     box-sizing: border-box;
// }

// body {
//     margin: 0;
//     padding: 35px;

//     font-family:
//         Arial,
//         Helvetica,
//         sans-serif;

//     color: #172033;

//     background: #eef6fb;
// }

// .report {
//     max-width: 850px;
//     margin: auto;

//     background: white;

//     border-radius: 22px;

//     padding: 35px;

//     box-shadow:
//         0 20px 50px
//         rgba(7, 31, 52, 0.14);
// }

// .header {
//     padding-bottom: 22px;

//     border-bottom:
//         2px solid #e3eef5;

//     margin-bottom: 25px;
// }

// .brand {
//     color: #218bc1;

//     font-size: 13px;

//     font-weight: 800;

//     letter-spacing: 1px;
// }

// h1 {
//     margin: 8px 0;

//     color: #092640;

//     font-size: 30px;
// }

// .subtitle {
//     color: #688397;

//     font-size: 13px;
// }

// .meta {
//     display: flex;
//     justify-content: space-between;

//     margin-top: 20px;

//     padding: 14px;

//     border-radius: 12px;

//     background: #f4faff;
// }

// .meta span {
//     color: #7892a5;

//     font-size: 11px;
// }

// .meta strong {
//     display: block;

//     margin-top: 4px;

//     color: #1a344b;

//     font-size: 13px;
// }

// .result {
//     padding: 25px;

//     margin-bottom: 25px;

//     text-align: center;

//     border-radius: 18px;

//     background:
//         linear-gradient(
//             135deg,
//             #effaff,
//             #f7fcff
//         );

//     border:
//         1px solid #d8edf8;
// }

// .risk {
//     font-size: 52px;

//     font-weight: 800;

//     color: #2495cc;
// }

// .risk-level {
//     margin-top: 7px;

//     color: #1a4561;

//     font-size: 18px;

//     font-weight: 700;
// }

// .score-text {
//     margin-top: 8px;

//     color: #7791a4;

//     font-size: 12px;
// }

// h2 {
//     margin-top: 28px;

//     color: #10304a;

//     font-size: 19px;
// }

// table {
//     width: 100%;

//     border-collapse: collapse;

//     margin-top: 12px;
// }

// th,
// td {
//     text-align: left;

//     padding: 11px 12px;

//     border-bottom:
//         1px solid #e5eef4;

//     font-size: 12px;
// }

// th {
//     color: #537187;

//     background: #f4faff;
// }

// td:first-child {
//     color: #668197;

//     font-weight: 600;
// }

// td:last-child {
//     color: #19354c;
// }

// .notice {
//     margin-top: 28px;

//     padding: 15px;

//     border-radius: 12px;

//     color: #597488;

//     background: #f6fafc;

//     border: 1px solid #e0ebf2;

//     font-size: 11px;

//     line-height: 1.7;
// }

// .footer {
//     margin-top: 25px;

//     text-align: center;

//     color: #8aa0af;

//     font-size: 10px;
// }

// @media print {

//     body {
//         padding: 0;
//         background: white;
//     }

//     .report {
//         box-shadow: none;
//     }

// }

// </style>

// </head>


// <body>

// <div class="report">

//     <div class="header">

//         <div class="brand">
//             HEARTAI
//         </div>

//         <h1>
//             Heart Disease Prediction Report
//         </h1>

//         <div class="subtitle">
//             AI-powered cardiovascular risk assessment
//         </div>

//         <div class="meta">

//             <div>
//                 <span>Patient</span>

//                 <strong>
//                     ${escapeHTML(currentUser.name)}
//                 </strong>
//             </div>

//             <div>
//                 <span>Generated</span>

//                 <strong>
//                     ${escapeHTML(reportDate)}
//                 </strong>
//             </div>

//         </div>

//     </div>


//     <div class="result">

//         <div class="risk">
//             ${escapeHTML(risk)}%
//         </div>

//         <div class="risk-level">
//             ${escapeHTML(
//                 predictionData.risk_level
//             )} Cardiovascular Risk
//         </div>

//         <div class="score-text">
//             Model-based estimated risk score
//         </div>

//     </div>


//     <h2>
//         Patient Clinical Information
//     </h2>


//     <table>

//         <thead>

//             <tr>

//                 <th>
//                     Parameter
//                 </th>

//                 <th>
//                     Value
//                 </th>

//             </tr>

//         </thead>

//         <tbody>

//             ${patientTable}

//         </tbody>

//     </table>


//     <h2>
//         Model Information
//     </h2>


//     <table>

//         <tbody>

//             <tr>
//                 <td>Prediction</td>
//                 <td>${prediction}</td>
//             </tr>

//             <tr>
//                 <td>Model</td>
//                 <td>
//                     ${escapeHTML(
//                         predictionData.model ||
//                         "Random Forest"
//                     )}
//                 </td>
//             </tr>

//             <tr>
//                 <td>ROC-AUC</td>
//                 <td>95.83%</td>
//             </tr>

//             <tr>
//                 <td>Risk Score</td>
//                 <td>${risk}%</td>
//             </tr>

//         </tbody>

//     </table>


//     <h2>
//         Explainable AI — Key Factors
//     </h2>


//     <table>

//         <thead>

//             <tr>
//                 <th>Factor</th>
//                 <th>Impact</th>
//             </tr>

//         </thead>

//         <tbody>

//             ${shapRows}

//         </tbody>

//     </table>


//     <div class="notice">

//         <strong>
//             Clinical Notice:
//         </strong>

//         This report contains an AI-generated risk estimate
//         for educational purposes. It is not a medical diagnosis
//         and should not replace evaluation or advice from a
//         qualified healthcare professional.

//     </div>


//     <div class="footer">

//         Generated by HeartAI —
//         AI-Powered Cardiovascular Risk Assessment

//     </div>

// </div>

// </body>

// </html>
// `;


//     const blob =
//         new Blob(
//             [reportHTML],
//             {
//                 type: "text/html"
//             }
//         );


//     const url =
//         URL.createObjectURL(
//             blob
//         );


//     const link =
//         document.createElement(
//             "a"
//         );


//     const date =
//         new Date()
//             .toISOString()
//             .slice(0, 10);


//     link.href = url;

//     link.download =
//         `HeartAI_Prediction_Report_${date}.html`;


//     document.body.appendChild(
//         link
//     );

//     link.click();

//     link.remove();


//     URL.revokeObjectURL(
//         url
//     );
// }


// /* =========================================================
//    REPORT HELPERS
// ========================================================= */

// function getChestPainLabel(value) {

//     const labels = {
//         "1": "Typical Angina",
//         "2": "Atypical Angina",
//         "3": "Non-anginal Pain",
//         "4": "Asymptomatic"
//     };

//     return labels[value] || value;
// }


// function getECGLabel(value) {

//     const labels = {
//         "0": "Normal",
//         "1": "ST-T Wave Abnormality",
//         "2": "Left Ventricular Hypertrophy"
//     };

//     return labels[value] || value;
// }


// function getSlopeLabel(value) {

//     const labels = {
//         "1": "Upsloping",
//         "2": "Flat",
//         "3": "Downsloping"
//     };

//     return labels[value] || value;
// }


// function getThalLabel(value) {

//     const labels = {
//         "3": "Normal",
//         "6": "Fixed Defect",
//         "7": "Reversible Defect"
//     };

//     return labels[value] || value;
// }


// function escapeHTML(value) {

//     return String(value)
//         .replaceAll("&", "&amp;")
//         .replaceAll("<", "&lt;")
//         .replaceAll(">", "&gt;")
//         .replaceAll('"', "&quot;")
//         .replaceAll("'", "&#039;");
// }


// /* =========================================================
//    INITIAL AUTH CHECK
// ========================================================= */

// async function initializeApp() {

//     const token =
//         getToken();


//     if (!token) {

//         showAuth();

//         updateAuthMode();

//         return;
//     }


//     try {

//         const response =
//             await fetch(
//                 API_URL + "/me",
//                 {
//                     headers: {
//                         "Authorization":
//                             "Bearer " + token
//                     }
//                 }
//             );


//         if (!response.ok) {

//             clearSession();

//             showAuth();

//             updateAuthMode();

//             return;
//         }


//         const data =
//             await response.json();


//         showApp(data.user);


//     } catch (error) {

//         const savedUser =
//             localStorage.getItem(
//                 "heartai_user"
//             );


//         if (savedUser) {

//             try {

//                 showApp(
//                     JSON.parse(
//                         savedUser
//                     )
//                 );

//             } catch {

//                 clearSession();

//                 showAuth();

//             }

//         } else {

//             showAuth();

//         }
//     }
// }


// initializeApp();







// /* =========================================================
//    STEP 15 - MODEL EVALUATION
// ========================================================= */

// /* =========================================================
//    STEP 15 - MODEL EVALUATION
// ========================================================= */

// async function loadModelEvaluation() {

//     try {

//         const response = await fetch(
//             "http://127.0.0.1:5000/model-metrics"
//         );


//         if (!response.ok) {

//             throw new Error(
//                 "Model metrics API failed"
//             );
//         }


//         const data =
//             await response.json();


//         /* ==============================
//            BEST MODEL
//         ============================== */

//         const bestModel =
//             data.best_model ||
//             "Random Forest";


//         const bestModelElement =
//             document.getElementById(
//                 "bestModelName"
//             );


//         if (bestModelElement) {

//             bestModelElement.textContent =
//                 bestModel;
//         }


//         /* ==============================
//            MAIN METRICS
//         ============================== */

//         const metrics =
//             data.metrics || {};


//         setEvaluationValue(
//             "accuracyMetric",
//             metrics.accuracy
//         );


//         setEvaluationValue(
//             "precisionMetric",
//             metrics.precision
//         );


//         setEvaluationValue(
//             "recallMetric",
//             metrics.recall
//         );


//         setEvaluationValue(
//             "f1Metric",
//             metrics.f1_score
//         );


//         setEvaluationValue(
//             "aucMetric",
//             metrics.roc_auc
//         );


//         /* ==============================
//            MODEL COMPARISON
//         ============================== */

//         const comparison =
//             data.model_comparison || {};


//         const comparisonContainer =
//             document.getElementById(
//                 "modelComparison"
//             );


//         if (comparisonContainer) {

//             comparisonContainer.innerHTML =
//                 Object.entries(comparison)
//                     .map(
//                         ([modelName, modelMetrics]) => {

//                             const isBest =
//                                 modelName === bestModel;


//                             return `
//                                 <div class="comparison-row">

//                                     <div class="comparison-model">

//                                         <strong>
//                                             ${modelName}
//                                         </strong>

//                                         ${
//                                             isBest
//                                                 ? `
//                                                     <span class="best-tag">
//                                                         BEST
//                                                     </span>
//                                                   `
//                                                 : ""
//                                         }

//                                     </div>


//                                     <div class="comparison-values">

//                                         <span>
//                                             Accuracy
//                                             <strong>
//                                                 ${formatMetric(
//                                                     modelMetrics.accuracy
//                                                 )}
//                                             </strong>
//                                         </span>


//                                         <span>
//                                             Precision
//                                             <strong>
//                                                 ${formatMetric(
//                                                     modelMetrics.precision
//                                                 )}
//                                             </strong>
//                                         </span>


//                                         <span>
//                                             Recall
//                                             <strong>
//                                                 ${formatMetric(
//                                                     modelMetrics.recall
//                                                 )}
//                                             </strong>
//                                         </span>


//                                         <span>
//                                             F1
//                                             <strong>
//                                                 ${formatMetric(
//                                                     modelMetrics.f1_score
//                                                 )}
//                                             </strong>
//                                         </span>


//                                         <span>
//                                             ROC-AUC
//                                             <strong>
//                                                 ${formatMetric(
//                                                     modelMetrics.roc_auc
//                                                 )}
//                                             </strong>
//                                         </span>

//                                     </div>

//                                 </div>
//                             `;

//                         }
//                     )
//                     .join("");
//         }


//         /* ==============================
//            CONFUSION MATRIX
//         ============================== */

//         const cm =
//             data.confusion_matrix || {};


//         setText(
//             "trueNegative",
//             cm.true_negative
//         );


//         setText(
//             "falsePositive",
//             cm.false_positive
//         );


//         setText(
//             "falseNegative",
//             cm.false_negative
//         );


//         setText(
//             "truePositive",
//             cm.true_positive
//         );


//         renderConfusionMatrix(cm);


//     } catch (error) {

//         console.error(
//             "Model evaluation loading failed:",
//             error
//         );


//         const comparisonContainer =
//             document.getElementById(
//                 "modelComparison"
//             );


//         if (comparisonContainer) {

//             comparisonContainer.innerHTML = `
//                 <div class="evaluation-error">
//                     Unable to load model evaluation data.
//                     Make sure Flask is running and
//                     train_model.py has been executed.
//                 </div>
//             `;
//         }
//     }
// }


// /* =========================================================
//    CONFUSION MATRIX VISUAL
// ========================================================= */

// function renderConfusionMatrix(cm) {

//     const container =
//         document.getElementById(
//             "confusionMatrixVisual"
//         );


//     if (!container) {
//         return;
//     }


//     const tn =
//         Number(cm.true_negative ?? 0);

//     const fp =
//         Number(cm.false_positive ?? 0);

//     const fn =
//         Number(cm.false_negative ?? 0);

//     const tp =
//         Number(cm.true_positive ?? 0);


//     container.innerHTML = `

//         <div class="cm-title">
//             Actual vs Predicted
//         </div>


//         <div class="cm-grid">

//             <div class="cm-corner"></div>

//             <div class="cm-axis">
//                 No Disease
//             </div>

//             <div class="cm-axis">
//                 Disease
//             </div>


//             <div class="cm-axis vertical">
//                 No Disease
//             </div>

//             <div class="cm-cell">
//                 <small>TN</small>
//                 <strong>${tn}</strong>
//             </div>

//             <div class="cm-cell">
//                 <small>FP</small>
//                 <strong>${fp}</strong>
//             </div>


//             <div class="cm-axis vertical">
//                 Disease
//             </div>

//             <div class="cm-cell">
//                 <small>FN</small>
//                 <strong>${fn}</strong>
//             </div>

//             <div class="cm-cell">
//                 <small>TP</small>
//                 <strong>${tp}</strong>
//             </div>

//         </div>

//     `;
// }


// /* =========================================================
//    HELPERS
// ========================================================= */

// function formatMetric(value) {

//     if (
//         value === null ||
//         value === undefined ||
//         Number.isNaN(Number(value))
//     ) {

//         return "--";
//     }


//     return (
//         Number(value) * 100
//     ).toFixed(2) + "%";
// }


// function setEvaluationValue(
//     elementId,
//     value
// ) {

//     const element =
//         document.getElementById(
//             elementId
//         );


//     if (!element) {
//         return;
//     }


//     if (
//         value === null ||
//         value === undefined
//     ) {

//         element.textContent = "--";

//         return;
//     }


//     element.textContent =
//         (
//             Number(value) * 100
//         ).toFixed(2) + "%";
// }


// function setText(
//     elementId,
//     value
// ) {

//     const element =
//         document.getElementById(
//             elementId
//         );


//     if (!element) {
//         return;
//     }


//     element.textContent =
//         value ?? "--";
// }


// /* Load evaluation */

// loadModelEvaluation();
















// const API_BASE_URL = "http://127.0.0.1:5000";
const API_BASE_URL = "https://heartai-backend-7m88.onrender.com";

const form = document.getElementById("heartForm");
const resultDiv = document.getElementById("result");

const authScreen = document.getElementById("authScreen");
const appScreen = document.getElementById("appScreen");

const authTitle =
    document.getElementById("authTitle");

const authSubtitle =
    document.getElementById("authSubtitle");

const authButton =
    document.getElementById("authButton");

const registerNameGroup =
    document.getElementById("registerNameGroup");

const authEmail =
    document.getElementById("authEmail");

const authPassword =
    document.getElementById("authPassword");

const registerName =
    document.getElementById("registerName");

const authMessage =
    document.getElementById("authMessage");

const switchAuth =
    document.getElementById("switchAuth");

const authSwitchText =
    document.getElementById("authSwitchText");

const logoutButton =
    document.getElementById("logoutButton");

const userNameElement =
    document.getElementById("userName");

const historyList =
    document.getElementById("historyList");

const refreshHistory =
    document.getElementById("refreshHistory");

let isRegisterMode = false;


/* =========================================================
   SESSION
========================================================= */

function getToken() {
    return localStorage.getItem("heartai_token");
}


function saveSession(data) {

    localStorage.setItem(
        "heartai_token",
        data.token
    );

    localStorage.setItem(
        "heartai_user",
        JSON.stringify(data.user)
    );
}


function clearSession() {

    localStorage.removeItem(
        "heartai_token"
    );

    localStorage.removeItem(
        "heartai_user"
    );
}


function showApp(user) {

    authScreen.classList.add("hidden");

    appScreen.classList.remove("hidden");

    userNameElement.textContent =
        user.name || "User";

    loadHistory();
    loadAnalytics();
}


function showAuth() {

    appScreen.classList.add("hidden");

    authScreen.classList.remove("hidden");
}


/* =========================================================
   AUTH MODE
========================================================= */

function updateAuthMode() {

    authMessage.innerHTML = "";

    authEmail.value = "";
    authPassword.value = "";

    if (isRegisterMode) {

        authTitle.textContent =
            "Create Your Account";

        authSubtitle.textContent =
            "Create a secure account to manage your health assessments.";

        authButton.textContent =
            "Create Account";

        registerNameGroup.classList.remove(
            "hidden"
        );

        authSwitchText.textContent =
            "Already have an account?";

        switchAuth.textContent =
            "Sign in";

    } else {

        authTitle.textContent =
            "Welcome Back";

        authSubtitle.textContent =
            "Sign in to access your cardiovascular risk dashboard.";

        authButton.textContent =
            "Sign In";

        registerNameGroup.classList.add(
            "hidden"
        );

        authSwitchText.textContent =
            "Don't have an account?";

        switchAuth.textContent =
            "Create account";
    }
}


switchAuth.addEventListener(
    "click",
    function () {

        isRegisterMode =
            !isRegisterMode;

        updateAuthMode();
    }
);


/* =========================================================
   LOGIN / REGISTER
========================================================= */

authButton.addEventListener(
    "click",
    async function () {

        const email =
            authEmail.value.trim();

        const password =
            authPassword.value;

        const name =
            registerName.value.trim();


        if (!email || !password) {

            authMessage.innerHTML = `
                <div class="auth-error">
                    Please enter your email and password.
                </div>
            `;

            return;
        }


        if (isRegisterMode && !name) {

            authMessage.innerHTML = `
                <div class="auth-error">
                    Please enter your full name.
                </div>
            `;

            return;
        }


        if (
            isRegisterMode &&
            password.length < 6
        ) {

            authMessage.innerHTML = `
                <div class="auth-error">
                    Password must contain at least 6 characters.
                </div>
            `;

            return;
        }


        authButton.disabled = true;

        authButton.textContent =
            isRegisterMode
                ? "Creating Account..."
                : "Signing In...";

        authMessage.innerHTML = "";


        try {

            const endpoint =
                isRegisterMode
                    ? "/register"
                    : "/login";


            const body =
                isRegisterMode
                    ? {
                        name,
                        email,
                        password
                    }
                    : {
                        email,
                        password
                    };


            const response =
                await fetch(
                    API_BASE_URL + endpoint,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify(body)
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                authMessage.innerHTML = `
                    <div class="auth-error">
                        ${data.error || "Authentication failed."}
                    </div>
                `;

                return;
            }


            saveSession(data);

            showApp(data.user);

        } catch (error) {

            authMessage.innerHTML = `
                <div class="auth-error">
                    Could not connect to the server.
                    Please make sure Flask is running.
                </div>
            `;

        } finally {

            authButton.disabled = false;

            authButton.textContent =
                isRegisterMode
                    ? "Create Account"
                    : "Sign In";
        }
    }
);


/* =========================================================
   LOGOUT
========================================================= */

logoutButton.addEventListener(
    "click",
    function () {

        clearSession();

        resultDiv.innerHTML = "";

        showAuth();

        authEmail.value = "";
        authPassword.value = "";
        registerName.value = "";

        isRegisterMode = false;

        updateAuthMode();
    }
);


/* =========================================================
   SMART VALIDATION
========================================================= */

function validateMedicalInputs() {

    const fields = {

        age: {
            label: "Age",
            min: 18,
            max: 100
        },

        trestbps: {
            label: "Resting Blood Pressure",
            min: 70,
            max: 250
        },

        chol: {
            label: "Cholesterol",
            min: 100,
            max: 700
        },

        thalach: {
            label: "Maximum Heart Rate",
            min: 60,
            max: 250
        },

        oldpeak: {
            label: "ST Depression",
            min: 0,
            max: 10
        }

    };


    for (
        const [id, rules]
        of Object.entries(fields)
    ) {

        const input =
            document.getElementById(id);


        if (!input) {
            continue;
        }


        const value =
            Number(input.value);


        if (
            input.value === "" ||
            Number.isNaN(value)
        ) {

            return `${rules.label} is required.`;
        }


        if (
            value < rules.min ||
            value > rules.max
        ) {

            return `${rules.label} must be between ${rules.min} and ${rules.max}.`;
        }
    }


    return null;
}


/* =========================================================
   PREDICTION
========================================================= */

form.addEventListener(
    "submit",
    async function (e) {

        e.preventDefault();


        const token =
            getToken();


        if (!token) {

            showAuth();

            return;
        }


        const validationError =
            validateMedicalInputs();


        if (validationError) {

            resultDiv.innerHTML = `
                <div class="error">

                    <strong>
                        Invalid Patient Information
                    </strong>

                    <br><br>

                    ${validationError}

                </div>
            `;

            return;
        }


        const data = {

            age:
                document.getElementById(
                    "age"
                ).value,

            sex:
                document.getElementById(
                    "sex"
                ).value,

            cp:
                document.getElementById(
                    "cp"
                ).value,

            trestbps:
                document.getElementById(
                    "trestbps"
                ).value,

            chol:
                document.getElementById(
                    "chol"
                ).value,

            fbs:
                document.getElementById(
                    "fbs"
                ).value,

            restecg:
                document.getElementById(
                    "restecg"
                ).value,

            thalach:
                document.getElementById(
                    "thalach"
                ).value,

            exang:
                document.getElementById(
                    "exang"
                ).value,

            oldpeak:
                document.getElementById(
                    "oldpeak"
                ).value,

            slope:
                document.getElementById(
                    "slope"
                ).value,

            ca:
                document.getElementById(
                    "ca"
                ).value,

            thal:
                document.getElementById(
                    "thal"
                ).value
        };


        resultDiv.innerHTML = `
            <div class="loading">

                <i class="fas fa-spinner fa-spin"></i>

                Analyzing clinical information...

            </div>
        `;


        try {

            const response =
                await fetch(
                    API_BASE_URL + "/predict",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",

                            "Authorization":
                                "Bearer " + token
                        },

                        body:
                            JSON.stringify(data)
                    }
                );


            const json =
                await response.json();


            if (
                response.status === 401
            ) {

                clearSession();

                showAuth();

                return;
            }


            if (!response.ok) {

                resultDiv.innerHTML = `
                    <div class="error">

                        <strong>
                            Prediction Error
                        </strong>

                        <br>

                        ${json.error || "Prediction failed"}

                    </div>
                `;

                return;
            }


            const riskPercentage =
                typeof json.risk_percentage === "number"

                    ? json.risk_percentage.toFixed(1)

                    : "N/A";


            let riskClass =
                "low-risk";


            if (
                json.risk_level === "Moderate"
            ) {

                riskClass =
                    "moderate-risk";
            }


            if (
                json.risk_level === "High"
            ) {

                riskClass =
                    "high-risk";
            }


            const explanations =
                Array.isArray(
                    json.explanations
                )

                    ? json.explanations

                    : [];


            const explanationHTML =
                explanations.length

                    ?

                    explanations
                        .map(
                            function (item) {

                                const magnitude =
                                    Math.min(
                                        Math.abs(
                                            item.impact
                                        ) * 100,
                                        100
                                    );


                                const positive =
                                    item.impact >= 0;


                                return `
                                    <div class="explanation-row">

                                        <div class="explanation-top">

                                            <span>
                                                ${item.label}
                                            </span>

                                            <strong
                                                class="${
                                                    positive
                                                        ? "impact-positive"
                                                        : "impact-negative"
                                                }"
                                            >

                                                ${
                                                    positive
                                                        ? "↑ Increases risk"
                                                        : "↓ Decreases risk"
                                                }

                                            </strong>

                                        </div>


                                        <div class="impact-track">

                                            <div
                                                class="impact-fill ${
                                                    positive
                                                        ? "impact-positive"
                                                        : "impact-negative"
                                                }"

                                                style="
                                                    width: ${Math.max(
                                                        magnitude,
                                                        8
                                                    )}%
                                                "
                                            ></div>

                                        </div>

                                    </div>
                                `;
                            }
                        )
                        .join("")


                    :

                    `
                        <div class="explanation-empty">
                            Explainability data is unavailable.
                        </div>
                    `;


            resultDiv.innerHTML = `

                <div
                    class="prediction-card ${riskClass}"
                >

                    <div class="result-header">

                        <div>

                            <span class="result-mini-label">
                                AI ASSESSMENT
                            </span>

                            <h2>
                                Prediction Result
                            </h2>

                        </div>

                        <span class="risk-badge">
                            ${json.risk_level} Risk
                        </span>

                    </div>


                    <div class="risk-dashboard">

                        <div class="risk-meter">

                            <svg
                                class="risk-circle"
                                viewBox="0 0 180 180"
                            >

                                <circle
                                    class="meter-bg"
                                    cx="90"
                                    cy="90"
                                    r="80"
                                ></circle>


                                <circle
                                    class="meter-progress"
                                    cx="90"
                                    cy="90"
                                    r="80"
                                ></circle>

                            </svg>


                            <div class="meter-content">

                                <span class="meter-value">
                                    ${riskPercentage}%
                                </span>

                                <span class="meter-label">
                                    Risk Score
                                </span>

                            </div>

                        </div>


                        <div class="risk-summary">

                            <span class="summary-label">
                                MODEL ASSESSMENT
                            </span>


                            <h3>

                                ${json.risk_level}
                                Cardiovascular Risk

                            </h3>


                            <p>

                                The Random Forest model analyzed
                                the provided cardiovascular
                                parameters and generated this
                                estimated risk score.

                            </p>


                            <div class="summary-stat">

                                <span>
                                    Model
                                </span>

                                <strong>
                                    ${json.model}
                                </strong>

                            </div>


                            <div class="summary-stat">

                                <span>
                                    ROC-AUC
                                </span>

                                <strong>
                                    95.83%
                                </strong>

                            </div>

                        </div>

                    </div>


                    <div class="result-details">

                        <div class="detail-box">

                            <span>
                                Prediction
                            </span>

                            <strong>

                                ${
                                    json.prediction === 1
                                        ? "Positive"
                                        : "Negative"
                                }

                            </strong>

                        </div>


                        <div class="detail-box">

                            <span>
                                Risk Level
                            </span>

                            <strong>
                                ${json.risk_level}
                            </strong>

                        </div>


                        <div class="detail-box">

                            <span>
                                Risk Score
                            </span>

                            <strong>
                                ${riskPercentage}%
                            </strong>

                        </div>

                    </div>


                    <div class="explanation-card">

                        <div
                            class="explanation-heading"
                        >

                            <div>

                                <span class="summary-label">
                                    EXPLAINABLE AI
                                </span>

                                <h3>
                                    Why this prediction?
                                </h3>

                            </div>


                            <span class="shap-badge">
                                SHAP
                            </span>

                        </div>


                        <p
                            class="explanation-description"
                        >

                            These are the strongest factors
                            influencing this model prediction.

                        </p>


                        <div
                            class="explanation-list"
                        >

                            ${explanationHTML}

                        </div>

                    </div>


                    <!-- DOWNLOAD REPORT -->

                    <div class="report-actions">

                        <button
                            type="button"
                            id="downloadReport"
                            class="download-report-button"
                        >

                            <i class="fas fa-file-arrow-down"></i>

                            Download Prediction Report

                        </button>

                    </div>


                    <div class="medical-note">

                        <strong>
                            Clinical Notice:
                        </strong>

                        This application provides an
                        AI-generated risk estimate for
                        educational purposes and is not a
                        medical diagnosis.

                    </div>

                </div>

            `;


            animateRiskMeter(
                riskPercentage
            );


            setupReportDownload(
                data,
                json
            );


            await loadHistory();

            await loadAnalytics();


            resultDiv.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });


        } catch (error) {

            resultDiv.innerHTML = `
                <div class="error">

                    <strong>
                        Connection Failed
                    </strong>

                    <br><br>

                    Could not connect to the
                    prediction server.

                    <br>

                    ${error.message}

                </div>
            `;
        }
    }
);


/* =========================================================
   RISK METER
========================================================= */

function animateRiskMeter(
    percentage
) {

    const progress =
        document.querySelector(
            ".meter-progress"
        );


    if (!progress) {
        return;
    }


    const circumference =
        502;


    const value =
        Math.min(
            Math.max(
                Number(percentage),
                0
            ),
            100
        );


    const offset =
        circumference -
        (value / 100) *
        circumference;


    progress.style.strokeDasharray =
        circumference;


    progress.style.strokeDashoffset =
        circumference;


    requestAnimationFrame(
        function () {

            progress.style.transition =
                "stroke-dashoffset 1.4s ease-out";

            progress.style.strokeDashoffset =
                offset;

        }
    );
}


/* =========================================================
   HISTORY
========================================================= */

async function loadHistory() {

    const token =
        getToken();


    if (!token) {

        historyList.innerHTML = `
            <div class="history-empty">
                Sign in to view your prediction history.
            </div>
        `;

        return;
    }


    try {

        const response =
            await fetch(
                API_BASE_URL + "/history",
                {
                    headers: {
                        "Authorization":
                            "Bearer " + token
                    }
                }
            );


        const data =
            await response.json();


        if (
            response.status === 401
        ) {

            clearSession();

            showAuth();

            return;
        }


        if (
            !data.history ||
            data.history.length === 0
        ) {

            historyList.innerHTML = `
                <div class="history-empty">
                    No prediction history yet.
                </div>
            `;

            return;
        }


        historyList.innerHTML =
            data.history
                .map(
                    function (item) {

                        const score =
                            Number(
                                item.risk_percentage
                            ).toFixed(1);


                        const date =
                            new Date(
                                item.created_at +
                                "Z"
                            ).toLocaleString();


                        return `
                            <div class="history-row">

                                <div class="history-info">

                                    <strong>
                                        Assessment #${item.id}
                                    </strong>

                                    <span>
                                        Patient Age: ${item.age}
                                    </span>

                                    <small>
                                        ${date}
                                    </small>

                                </div>


                                <div class="history-risk">

                                    <span class="history-score">
                                        ${score}%
                                    </span>

                                    <span class="history-level">
                                        ${item.risk_level} Risk
                                    </span>

                                </div>

                            </div>
                        `;
                    }
                )
                .join("");


    } catch (error) {

        historyList.innerHTML = `
            <div class="history-empty">
                Unable to load prediction history.
            </div>
        `;
    }
}


/* =========================================================
   ANALYTICS
========================================================= */

async function loadAnalytics() {

    const token =
        getToken();


    if (!token) {
        return;
    }


    try {

        const response =
            await fetch(
                API_BASE_URL + "/analytics",
                {
                    headers: {
                        "Authorization":
                            "Bearer " + token
                    }
                }
            );


        if (
            response.status === 401
        ) {

            clearSession();

            showAuth();

            return;
        }


        const data =
            await response.json();


        if (!data.analytics) {
            return;
        }


        const stats =
            data.analytics;


        const total =
            Number(stats.total || 0);

        const high =
            Number(stats.high || 0);

        const moderate =
            Number(stats.moderate || 0);

        const low =
            Number(stats.low || 0);


        document.getElementById(
            "totalAssessments"
        ).textContent =
            total;


        document.getElementById(
            "highRiskCount"
        ).textContent =
            high;


        document.getElementById(
            "moderateRiskCount"
        ).textContent =
            moderate;


        document.getElementById(
            "lowRiskCount"
        ).textContent =
            low;


        const average =
            Number(
                stats.average_risk || 0
            );


        document.getElementById(
            "averageRisk"
        ).textContent =
            average.toFixed(1) + "%";


        const averageBar =
            document.getElementById(
                "averageRiskBar"
            );


        if (averageBar) {

            averageBar.style.width =
                Math.min(
                    Math.max(
                        average,
                        0
                    ),
                    100
                ) + "%";
        }


        const distributionTotal =
            total;


        document.getElementById(
            "distributionTotal"
        ).textContent =
            distributionTotal +
            (
                distributionTotal === 1
                    ? " assessment"
                    : " assessments"
            );


        if (total === 0) {

            setDistributionValue(
                "highRiskBar",
                "highRiskPercent",
                0
            );

            setDistributionValue(
                "moderateRiskBar",
                "moderateRiskPercent",
                0
            );

            setDistributionValue(
                "lowRiskBar",
                "lowRiskPercent",
                0
            );

        } else {

            const highPercent =
                (high / total) * 100;

            const moderatePercent =
                (moderate / total) * 100;

            const lowPercent =
                (low / total) * 100;


            setDistributionValue(
                "highRiskBar",
                "highRiskPercent",
                highPercent
            );

            setDistributionValue(
                "moderateRiskBar",
                "moderateRiskPercent",
                moderatePercent
            );

            setDistributionValue(
                "lowRiskBar",
                "lowRiskPercent",
                lowPercent
            );
        }


    } catch (error) {

        console.error(
            "Analytics loading failed:",
            error
        );
    }
}


function setDistributionValue(
    barId,
    textId,
    percentage
) {

    const bar =
        document.getElementById(
            barId
        );

    const text =
        document.getElementById(
            textId
        );


    const value =
        Math.max(
            0,
            Math.min(
                Number(percentage) || 0,
                100
            )
        );


    if (bar) {

        requestAnimationFrame(
            function () {

                bar.style.width =
                    value + "%";

            }
        );
    }


    if (text) {

        text.textContent =
            value.toFixed(1) + "%";
    }
}


/* =========================================================
   STEP 14
   DOWNLOADABLE PREDICTION REPORT
========================================================= */

function setupReportDownload(
    patientData,
    predictionData
) {

    const button =
        document.getElementById(
            "downloadReport"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        function () {

            downloadPredictionReport(
                patientData,
                predictionData
            );

        }
    );
}


function downloadPredictionReport(
    patientData,
    predictionData
) {

    const userData =
        localStorage.getItem(
            "heartai_user"
        );


    let currentUser = {
        name: "HeartAI User",
        email: ""
    };


    if (userData) {

        try {

            currentUser =
                JSON.parse(userData);

        } catch {

            currentUser = {
                name: "HeartAI User",
                email: ""
            };

        }
    }


    const reportDate =
        new Date()
            .toLocaleString();


    const risk =
        Number(
            predictionData.risk_percentage || 0
        ).toFixed(1);


    const prediction =
        predictionData.prediction === 1
            ? "Positive"
            : "Negative";


    const explanations =
        Array.isArray(
            predictionData.explanations
        )
            ? predictionData.explanations
            : [];


    const patientRows = [

        ["Age", patientData.age],

        [
            "Sex",
            patientData.sex === "1"
                ? "Male"
                : "Female"
        ],

        [
            "Chest Pain Type",
            getChestPainLabel(
                patientData.cp
            )
        ],

        [
            "Resting Blood Pressure",
            patientData.trestbps + " mm Hg"
        ],

        [
            "Cholesterol",
            patientData.chol + " mg/dl"
        ],

        [
            "Fasting Blood Sugar",
            patientData.fbs === "1"
                ? "Yes"
                : "No"
        ],

        [
            "Resting ECG",
            getECGLabel(
                patientData.restecg
            )
        ],

        [
            "Maximum Heart Rate",
            patientData.thalach + " BPM"
        ],

        [
            "Exercise Induced Angina",
            patientData.exang === "1"
                ? "Yes"
                : "No"
        ],

        [
            "ST Depression",
            patientData.oldpeak
        ],

        [
            "ST Segment Slope",
            getSlopeLabel(
                patientData.slope
            )
        ],

        [
            "Major Vessels",
            patientData.ca
        ],

        [
            "Thalassemia",
            getThalLabel(
                patientData.thal
            )
        ]

    ];


    const patientTable =
        patientRows
            .map(
                function (row) {

                    return `
                        <tr>
                            <td>${escapeHTML(row[0])}</td>
                            <td>${escapeHTML(row[1])}</td>
                        </tr>
                    `;

                }
            )
            .join("");


    const shapRows =
        explanations.length

            ? explanations
                .map(
                    function (item) {

                        const direction =
                            item.impact >= 0
                                ? "Increases risk"
                                : "Decreases risk";

                        return `
                            <tr>
                                <td>
                                    ${escapeHTML(item.label)}
                                </td>

                                <td>
                                    ${direction}
                                </td>
                            </tr>
                        `;

                    }
                )
                .join("")

            : `
                <tr>
                    <td colspan="2">
                        Explainability data unavailable.
                    </td>
                </tr>
            `;


    const reportHTML = `

<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<title>HeartAI Prediction Report</title>

<style>

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 35px;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    color: #172033;

    background: #eef6fb;
}

.report {
    max-width: 850px;
    margin: auto;

    background: white;

    border-radius: 22px;

    padding: 35px;

    box-shadow:
        0 20px 50px
        rgba(7, 31, 52, 0.14);
}

.header {
    padding-bottom: 22px;

    border-bottom:
        2px solid #e3eef5;

    margin-bottom: 25px;
}

.brand {
    color: #218bc1;

    font-size: 13px;

    font-weight: 800;

    letter-spacing: 1px;
}

h1 {
    margin: 8px 0;

    color: #092640;

    font-size: 30px;
}

.subtitle {
    color: #688397;

    font-size: 13px;
}

.meta {
    display: flex;
    justify-content: space-between;

    margin-top: 20px;

    padding: 14px;

    border-radius: 12px;

    background: #f4faff;
}

.meta span {
    color: #7892a5;

    font-size: 11px;
}

.meta strong {
    display: block;

    margin-top: 4px;

    color: #1a344b;

    font-size: 13px;
}

.result {
    padding: 25px;

    margin-bottom: 25px;

    text-align: center;

    border-radius: 18px;

    background:
        linear-gradient(
            135deg,
            #effaff,
            #f7fcff
        );

    border:
        1px solid #d8edf8;
}

.risk {
    font-size: 52px;

    font-weight: 800;

    color: #2495cc;
}

.risk-level {
    margin-top: 7px;

    color: #1a4561;

    font-size: 18px;

    font-weight: 700;
}

.score-text {
    margin-top: 8px;

    color: #7791a4;

    font-size: 12px;
}

h2 {
    margin-top: 28px;

    color: #10304a;

    font-size: 19px;
}

table {
    width: 100%;

    border-collapse: collapse;

    margin-top: 12px;
}

th,
td {
    text-align: left;

    padding: 11px 12px;

    border-bottom:
        1px solid #e5eef4;

    font-size: 12px;
}

th {
    color: #537187;

    background: #f4faff;
}

td:first-child {
    color: #668197;

    font-weight: 600;
}

td:last-child {
    color: #19354c;
}

.notice {
    margin-top: 28px;

    padding: 15px;

    border-radius: 12px;

    color: #597488;

    background: #f6fafc;

    border: 1px solid #e0ebf2;

    font-size: 11px;

    line-height: 1.7;
}

.footer {
    margin-top: 25px;

    text-align: center;

    color: #8aa0af;

    font-size: 10px;
}

@media print {

    body {
        padding: 0;
        background: white;
    }

    .report {
        box-shadow: none;
    }

}

</style>

</head>


<body>

<div class="report">

    <div class="header">

        <div class="brand">
            HEARTAI
        </div>

        <h1>
            Heart Disease Prediction Report
        </h1>

        <div class="subtitle">
            AI-powered cardiovascular risk assessment
        </div>

        <div class="meta">

            <div>
                <span>Patient</span>

                <strong>
                    ${escapeHTML(currentUser.name)}
                </strong>
            </div>

            <div>
                <span>Generated</span>

                <strong>
                    ${escapeHTML(reportDate)}
                </strong>
            </div>

        </div>

    </div>


    <div class="result">

        <div class="risk">
            ${escapeHTML(risk)}%
        </div>

        <div class="risk-level">
            ${escapeHTML(
                predictionData.risk_level
            )} Cardiovascular Risk
        </div>

        <div class="score-text">
            Model-based estimated risk score
        </div>

    </div>


    <h2>
        Patient Clinical Information
    </h2>


    <table>

        <thead>

            <tr>

                <th>
                    Parameter
                </th>

                <th>
                    Value
                </th>

            </tr>

        </thead>

        <tbody>

            ${patientTable}

        </tbody>

    </table>


    <h2>
        Model Information
    </h2>


    <table>

        <tbody>

            <tr>
                <td>Prediction</td>
                <td>${prediction}</td>
            </tr>

            <tr>
                <td>Model</td>
                <td>
                    ${escapeHTML(
                        predictionData.model ||
                        "Random Forest"
                    )}
                </td>
            </tr>

            <tr>
                <td>ROC-AUC</td>
                <td>95.83%</td>
            </tr>

            <tr>
                <td>Risk Score</td>
                <td>${risk}%</td>
            </tr>

        </tbody>

    </table>


    <h2>
        Explainable AI — Key Factors
    </h2>


    <table>

        <thead>

            <tr>
                <th>Factor</th>
                <th>Impact</th>
            </tr>

        </thead>

        <tbody>

            ${shapRows}

        </tbody>

    </table>


    <div class="notice">

        <strong>
            Clinical Notice:
        </strong>

        This report contains an AI-generated risk estimate
        for educational purposes. It is not a medical diagnosis
        and should not replace evaluation or advice from a
        qualified healthcare professional.

    </div>


    <div class="footer">

        Generated by HeartAI —
        AI-Powered Cardiovascular Risk Assessment

    </div>

</div>

</body>

</html>
`;


    const blob =
        new Blob(
            [reportHTML],
            {
                type: "text/html"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    const date =
        new Date()
            .toISOString()
            .slice(0, 10);


    link.href = url;

    link.download =
        `HeartAI_Prediction_Report_${date}.html`;


    document.body.appendChild(
        link
    );

    link.click();

    link.remove();


    URL.revokeObjectURL(
        url
    );
}


/* =========================================================
   REPORT HELPERS
========================================================= */

function getChestPainLabel(value) {

    const labels = {
        "1": "Typical Angina",
        "2": "Atypical Angina",
        "3": "Non-anginal Pain",
        "4": "Asymptomatic"
    };

    return labels[value] || value;
}


function getECGLabel(value) {

    const labels = {
        "0": "Normal",
        "1": "ST-T Wave Abnormality",
        "2": "Left Ventricular Hypertrophy"
    };

    return labels[value] || value;
}


function getSlopeLabel(value) {

    const labels = {
        "1": "Upsloping",
        "2": "Flat",
        "3": "Downsloping"
    };

    return labels[value] || value;
}


function getThalLabel(value) {

    const labels = {
        "3": "Normal",
        "6": "Fixed Defect",
        "7": "Reversible Defect"
    };

    return labels[value] || value;
}


function escapeHTML(value) {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


/* =========================================================
   INITIAL AUTH CHECK
========================================================= */

async function initializeApp() {

    const token =
        getToken();


    if (!token) {

        showAuth();

        updateAuthMode();

        return;
    }


    try {

        const response =
            await fetch(
                API_BASE_URL + "/me",
                {
                    headers: {
                        "Authorization":
                            "Bearer " + token
                    }
                }
            );


        if (!response.ok) {

            clearSession();

            showAuth();

            updateAuthMode();

            return;
        }


        const data =
            await response.json();


        showApp(data.user);


    } catch (error) {

        const savedUser =
            localStorage.getItem(
                "heartai_user"
            );


        if (savedUser) {

            try {

                showApp(
                    JSON.parse(
                        savedUser
                    )
                );

            } catch {

                clearSession();

                showAuth();

            }

        } else {

            showAuth();

        }
    }
}


initializeApp();







/* =========================================================
   STEP 15 - MODEL EVALUATION
========================================================= */

/* =========================================================
   STEP 15 - MODEL EVALUATION
========================================================= */

async function loadModelEvaluation() {

    try {

        const response = await fetch(
            `${API_BASE_URL}/model-metrics`
        );


        if (!response.ok) {

            throw new Error(
                "Model metrics API failed"
            );
        }


        const data =
            await response.json();


        /* ==============================
           BEST MODEL
        ============================== */

        const bestModel =
            data.best_model ||
            "Random Forest";


        const bestModelElement =
            document.getElementById(
                "bestModelName"
            );


        if (bestModelElement) {

            bestModelElement.textContent =
                bestModel;
        }


        /* ==============================
           MAIN METRICS
        ============================== */

        const metrics =
            data.metrics || {};


        setEvaluationValue(
            "accuracyMetric",
            metrics.accuracy
        );


        setEvaluationValue(
            "precisionMetric",
            metrics.precision
        );


        setEvaluationValue(
            "recallMetric",
            metrics.recall
        );


        setEvaluationValue(
            "f1Metric",
            metrics.f1_score
        );


        setEvaluationValue(
            "aucMetric",
            metrics.roc_auc
        );


        /* ==============================
           MODEL COMPARISON
        ============================== */

        const comparison =
            data.model_comparison || {};


        const comparisonContainer =
            document.getElementById(
                "modelComparison"
            );


        if (comparisonContainer) {

            comparisonContainer.innerHTML =
                Object.entries(comparison)
                    .map(
                        ([modelName, modelMetrics]) => {

                            const isBest =
                                modelName === bestModel;


                            return `
                                <div class="comparison-row">

                                    <div class="comparison-model">

                                        <strong>
                                            ${modelName}
                                        </strong>

                                        ${
                                            isBest
                                                ? `
                                                    <span class="best-tag">
                                                        BEST
                                                    </span>
                                                  `
                                                : ""
                                        }

                                    </div>


                                    <div class="comparison-values">

                                        <span>
                                            Accuracy
                                            <strong>
                                                ${formatMetric(
                                                    modelMetrics.accuracy
                                                )}
                                            </strong>
                                        </span>


                                        <span>
                                            Precision
                                            <strong>
                                                ${formatMetric(
                                                    modelMetrics.precision
                                                )}
                                            </strong>
                                        </span>


                                        <span>
                                            Recall
                                            <strong>
                                                ${formatMetric(
                                                    modelMetrics.recall
                                                )}
                                            </strong>
                                        </span>


                                        <span>
                                            F1
                                            <strong>
                                                ${formatMetric(
                                                    modelMetrics.f1_score
                                                )}
                                            </strong>
                                        </span>


                                        <span>
                                            ROC-AUC
                                            <strong>
                                                ${formatMetric(
                                                    modelMetrics.roc_auc
                                                )}
                                            </strong>
                                        </span>

                                    </div>

                                </div>
                            `;

                        }
                    )
                    .join("");
        }


        /* ==============================
           CONFUSION MATRIX
        ============================== */

        const cm =
            data.confusion_matrix || {};


        setText(
            "trueNegative",
            cm.true_negative
        );


        setText(
            "falsePositive",
            cm.false_positive
        );


        setText(
            "falseNegative",
            cm.false_negative
        );


        setText(
            "truePositive",
            cm.true_positive
        );


        renderConfusionMatrix(cm);


    } catch (error) {

        console.error(
            "Model evaluation loading failed:",
            error
        );


        const comparisonContainer =
            document.getElementById(
                "modelComparison"
            );


        if (comparisonContainer) {

            comparisonContainer.innerHTML = `
                <div class="evaluation-error">
                    Unable to load model evaluation data.
                    Make sure Flask is running and
                    train_model.py has been executed.
                </div>
            `;
        }
    }
}


/* =========================================================
   CONFUSION MATRIX VISUAL
========================================================= */

function renderConfusionMatrix(cm) {

    const container =
        document.getElementById(
            "confusionMatrixVisual"
        );


    if (!container) {
        return;
    }


    const tn =
        Number(cm.true_negative ?? 0);

    const fp =
        Number(cm.false_positive ?? 0);

    const fn =
        Number(cm.false_negative ?? 0);

    const tp =
        Number(cm.true_positive ?? 0);


    container.innerHTML = `

        <div class="cm-title">
            Actual vs Predicted
        </div>


        <div class="cm-grid">

            <div class="cm-corner"></div>

            <div class="cm-axis">
                No Disease
            </div>

            <div class="cm-axis">
                Disease
            </div>


            <div class="cm-axis vertical">
                No Disease
            </div>

            <div class="cm-cell">
                <small>TN</small>
                <strong>${tn}</strong>
            </div>

            <div class="cm-cell">
                <small>FP</small>
                <strong>${fp}</strong>
            </div>


            <div class="cm-axis vertical">
                Disease
            </div>

            <div class="cm-cell">
                <small>FN</small>
                <strong>${fn}</strong>
            </div>

            <div class="cm-cell">
                <small>TP</small>
                <strong>${tp}</strong>
            </div>

        </div>

    `;
}


/* =========================================================
   HELPERS
========================================================= */

function formatMetric(value) {

    if (
        value === null ||
        value === undefined ||
        Number.isNaN(Number(value))
    ) {

        return "--";
    }


    return (
        Number(value) * 100
    ).toFixed(2) + "%";
}


function setEvaluationValue(
    elementId,
    value
) {

    const element =
        document.getElementById(
            elementId
        );


    if (!element) {
        return;
    }


    if (
        value === null ||
        value === undefined
    ) {

        element.textContent = "--";

        return;
    }


    element.textContent =
        (
            Number(value) * 100
        ).toFixed(2) + "%";
}


function setText(
    elementId,
    value
) {

    const element =
        document.getElementById(
            elementId
        );


    if (!element) {
        return;
    }


    element.textContent =
        value ?? "--";
}


/* Load evaluation */

loadModelEvaluation();