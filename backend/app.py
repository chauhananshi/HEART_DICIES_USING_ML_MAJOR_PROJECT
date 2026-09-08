# # backend/app.py
# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import joblib
# import numpy as np
# import os

# app = Flask(__name__)
# CORS(app)

# MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")

# model = None
# if os.path.exists(MODEL_PATH):
#     model = joblib.load(MODEL_PATH)
#     print("Model loaded from", MODEL_PATH)
# else:
#     print("Warning: model.pkl not found at", MODEL_PATH)

# @app.route("/")
# def hello():
#     return "Heart Disease Prediction API is running."

# @app.route("/predict", methods=["POST"])
# def predict():
#     if model is None:
#         return jsonify({"error": "Model not loaded. Put model.pkl in backend/ folder."}), 500

#     data = request.get_json()
#     if not data:
#         return jsonify({"error": "No JSON payload received"}), 400

#     # Expecting features in specific order; match frontend
#     try:
#         features = [
#             float(data.get("age", 0)),
#             float(data.get("sex", 0)),
#             float(data.get("cp", 0)),
#             float(data.get("trestbps", 0)),
#             float(data.get("chol", 0)),
#             float(data.get("fbs", 0)),
#             float(data.get("restecg", 0)),
#             float(data.get("thalach", 0)),
#             float(data.get("exang", 0)),
#         ]
#     except Exception as e:
#         return jsonify({"error": "Invalid input values", "details": str(e)}), 400

#     X = np.array(features).reshape(1, -1)
#     try:
#         pred = model.predict(X)[0]
#         # if classifier supports predict_proba:
#         proba = None
#         if hasattr(model, "predict_proba"):
#             proba = model.predict_proba(X).max().item()
#         result = {
#             "prediction": int(pred),
#             "probability": proba
#         }
#         # Interpret prediction (depends on how model was trained)
#         result["label"] = "No Heart Disease" if int(pred) == 0 else "Heart Disease"
#         return jsonify(result)
#     except Exception as e:
#         return jsonify({"error": "Prediction failed", "details": str(e)}), 500

# if __name__ == "__main__":
#     app.run(debug=True, port=5000)

































# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import joblib
# import numpy as np
# import os

# app = Flask(__name__)
# CORS(app)

# MODEL_PATH = os.path.join(
#     os.path.dirname(__file__),
#     "model.pkl"
# )

# model = None

# # Load trained model
# if os.path.exists(MODEL_PATH):
#     try:
#         model = joblib.load(MODEL_PATH)
#         print("✅ Model loaded successfully")
#     except Exception as e:
#         print("❌ Model loading failed:", e)
# else:
#     print("❌ model.pkl not found")


# @app.route("/")
# def home():
#     return jsonify({
#         "message": "Heart Disease Prediction API is running",
#         "status": "success"
#     })


# @app.route("/health", methods=["GET"])
# def health():
#     return jsonify({
#         "status": "healthy",
#         "model_loaded": model is not None
#     })


# @app.route("/predict", methods=["POST"])
# def predict():

#     if model is None:
#         return jsonify({
#             "error": "Model is not loaded"
#         }), 500

#     data = request.get_json()

#     if not data:
#         return jsonify({
#             "error": "No JSON data received"
#         }), 400

#     required_features = [
#         "age",
#         "sex",
#         "cp",
#         "trestbps",
#         "chol",
#         "fbs",
#         "restecg",
#         "thalach",
#         "exang",
#         "oldpeak",
#         "slope",
#         "ca",
#         "thal"
#     ]

#     # Check missing fields
#     missing = [
#         feature
#         for feature in required_features
#         if feature not in data
#     ]

#     if missing:
#         return jsonify({
#             "error": "Missing required fields",
#             "missing_fields": missing
#         }), 400

#     try:

#         features = [
#             float(data["age"]),
#             float(data["sex"]),
#             float(data["cp"]),
#             float(data["trestbps"]),
#             float(data["chol"]),
#             float(data["fbs"]),
#             float(data["restecg"]),
#             float(data["thalach"]),
#             float(data["exang"]),
#             float(data["oldpeak"]),
#             float(data["slope"]),
#             float(data["ca"]),
#             float(data["thal"])
#         ]

#     except (TypeError, ValueError) as e:

#         return jsonify({
#             "error": "All feature values must be numeric",
#             "details": str(e)
#         }), 400

#     try:

#         X = np.array(features).reshape(1, -1)

#         prediction = int(model.predict(X)[0])

#         # Probability of heart disease (class 1)
#         probability = None

#         if hasattr(model, "predict_proba"):

#             probabilities = model.predict_proba(X)[0]

#             classes = model.classes_

#             if 1 in classes:
#                 disease_index = list(classes).index(1)
#                 probability = float(probabilities[disease_index])

#         if prediction == 1:
#             label = "Heart Disease Risk"
#         else:
#             label = "Low Heart Disease Risk"

#         # Risk category
#         if probability is not None:

#             risk_percentage = probability * 100

#             if risk_percentage < 30:
#                 risk_level = "Low"

#             elif risk_percentage < 60:
#                 risk_level = "Moderate"

#             else:
#                 risk_level = "High"

#         else:

#             risk_percentage = None
#             risk_level = "Unknown"

#         return jsonify({

#             "success": True,

#             "prediction": prediction,

#             "label": label,

#             "probability": probability,

#             "risk_percentage": risk_percentage,

#             "risk_level": risk_level

#         })

#     except Exception as e:

#         return jsonify({
#             "error": "Prediction failed",
#             "details": str(e)
#         }), 500


# if __name__ == "__main__":
#     app.run(
#         debug=True,
#         host="0.0.0.0",
#         port=5000
#     )


















# from flask import Flask, request, jsonify
# from flask_cors import CORS

# import joblib
# import numpy as np
# import os
# import shap

# app = Flask(__name__)
# CORS(app)

# MODEL_PATH = os.path.join(
#     os.path.dirname(__file__),
#     "model.pkl"
# )

# FEATURES = [
#     "age",
#     "sex",
#     "cp",
#     "trestbps",
#     "chol",
#     "fbs",
#     "restecg",
#     "thalach",
#     "exang",
#     "oldpeak",
#     "slope",
#     "ca",
#     "thal"
# ]

# FEATURE_LABELS = {
#     "age": "Age",
#     "sex": "Sex",
#     "cp": "Chest Pain Type",
#     "trestbps": "Resting Blood Pressure",
#     "chol": "Cholesterol",
#     "fbs": "Fasting Blood Sugar",
#     "restecg": "Resting ECG",
#     "thalach": "Maximum Heart Rate",
#     "exang": "Exercise Induced Angina",
#     "oldpeak": "ST Depression",
#     "slope": "ST Segment Slope",
#     "ca": "Major Vessels",
#     "thal": "Thalassemia"
# }

# model = None

# # -----------------------------
# # LOAD MODEL
# # -----------------------------
# if os.path.exists(MODEL_PATH):
#     try:
#         model = joblib.load(MODEL_PATH)
#         print("✅ Model loaded successfully")
#     except Exception as e:
#         print("❌ Model loading failed:", e)
# else:
#     print("❌ model.pkl not found")


# # -----------------------------
# # HEALTH CHECK
# # -----------------------------
# @app.route("/")
# def home():
#     return jsonify({
#         "message": "Heart Disease Prediction API is running",
#         "status": "success"
#     })


# @app.route("/health", methods=["GET"])
# def health():
#     return jsonify({
#         "status": "healthy",
#         "model_loaded": model is not None
#     })


# # -----------------------------
# # SHAP EXPLANATION
# # -----------------------------
# def generate_explanation(X_original):
#     """
#     Generate SHAP explanations for the positive
#     heart-disease class.

#     X_original:
#         numpy array containing the 13 original features.
#     """

#     try:
#         if model is None:
#             return []

#         # Our saved model is a pipeline:
#         # imputer -> RandomForest
#         if not hasattr(model, "named_steps"):
#             return []

#         imputer = model.named_steps.get("imputer")
#         classifier = model.named_steps.get("model")

#         if imputer is None or classifier is None:
#             return []

#         # Apply same preprocessing used during training
#         X_transformed = imputer.transform(X_original)

#         # Create SHAP explainer for Random Forest
#         explainer = shap.TreeExplainer(classifier)

#         shap_values = explainer.shap_values(X_transformed)

#         # SHAP version compatibility
#         if isinstance(shap_values, list):

#             if len(shap_values) >= 2:
#                 values = np.asarray(shap_values[1])[0]
#             else:
#                 values = np.asarray(shap_values[0])[0]

#         else:

#             values_array = np.asarray(shap_values)

#             if values_array.ndim == 3:
#                 # [samples, features, classes]
#                 values = values_array[0, :, 1]
#             else:
#                 values = values_array[0]

#         values = np.asarray(values).reshape(-1)

#         explanations = []

#         for index, feature in enumerate(FEATURES):

#             if index >= len(values):
#                 continue

#             impact = float(values[index])

#             explanations.append({
#                 "feature": feature,
#                 "label": FEATURE_LABELS[feature],
#                 "impact": impact,
#                 "direction": (
#                     "increases risk"
#                     if impact > 0
#                     else "decreases risk"
#                 )
#             })

#         # Strongest factors first
#         explanations.sort(
#             key=lambda item: abs(item["impact"]),
#             reverse=True
#         )

#         # Return top 5 most influential factors
#         return explanations[:5]

#     except Exception as e:
#         print("⚠️ SHAP explanation failed:", e)
#         return []


# # -----------------------------
# # PREDICTION
# # -----------------------------
# @app.route("/predict", methods=["POST"])
# def predict():

#     if model is None:
#         return jsonify({
#             "error": "Model is not loaded"
#         }), 500

#     data = request.get_json()

#     if not data:
#         return jsonify({
#             "error": "No JSON data received"
#         }), 400

#     # Check all required fields
#     missing = [
#         feature
#         for feature in FEATURES
#         if feature not in data
#         or data[feature] == ""
#         or data[feature] is None
#     ]

#     if missing:
#         return jsonify({
#             "error": "Missing required fields",
#             "missing_fields": missing
#         }), 400

#     try:

#         features = [
#             float(data["age"]),
#             float(data["sex"]),
#             float(data["cp"]),
#             float(data["trestbps"]),
#             float(data["chol"]),
#             float(data["fbs"]),
#             float(data["restecg"]),
#             float(data["thalach"]),
#             float(data["exang"]),
#             float(data["oldpeak"]),
#             float(data["slope"]),
#             float(data["ca"]),
#             float(data["thal"])
#         ]

#     except (TypeError, ValueError) as e:

#         return jsonify({
#             "error": "All feature values must be numeric",
#             "details": str(e)
#         }), 400

#     try:

#         X = np.array(features, dtype=float).reshape(1, -1)

#         # Prediction
#         prediction = int(model.predict(X)[0])

#         # Probability for class 1
#         probabilities = model.predict_proba(X)[0]
#         classes = list(model.classes_)

#         if 1 in classes:
#             disease_index = classes.index(1)
#             probability = float(probabilities[disease_index])
#         else:
#             probability = float(probabilities[-1])

#         risk_percentage = probability * 100

#         # Risk level
#         if risk_percentage < 30:
#             risk_level = "Low"
#         elif risk_percentage < 60:
#             risk_level = "Moderate"
#         else:
#             risk_level = "High"

#         label = (
#             "Heart Disease Risk Detected"
#             if prediction == 1
#             else "Lower Heart Disease Risk"
#         )

#         # SHAP explanations
#         explanations = generate_explanation(X)

#         return jsonify({

#             "success": True,

#             "prediction": prediction,

#             "label": label,

#             "probability": probability,

#             "risk_percentage": risk_percentage,

#             "risk_level": risk_level,

#             "model": "Random Forest",

#             "roc_auc": 0.9583,

#             "explanations": explanations

#         })

#     except Exception as e:

#         print("❌ Prediction error:", e)

#         return jsonify({
#             "error": "Prediction failed",
#             "details": str(e)
#         }), 500


# # -----------------------------
# # START SERVER
# # -----------------------------
# if __name__ == "__main__":
#     app.run(
#         debug=True,
#         host="0.0.0.0",
#         port=5000
#     )


























# from flask import Flask, request, jsonify
# from flask_cors import CORS

# import joblib
# import numpy as np
# import os
# import sqlite3
# import shap

# app = Flask(__name__)
# CORS(app)

# MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")
# DB_PATH = os.path.join(os.path.dirname(__file__), "predictions.db")

# FEATURES = [
#     "age", "sex", "cp", "trestbps", "chol",
#     "fbs", "restecg", "thalach", "exang",
#     "oldpeak", "slope", "ca", "thal"
# ]

# FEATURE_LABELS = {
#     "age": "Age",
#     "sex": "Sex",
#     "cp": "Chest Pain Type",
#     "trestbps": "Resting Blood Pressure",
#     "chol": "Cholesterol",
#     "fbs": "Fasting Blood Sugar",
#     "restecg": "Resting ECG",
#     "thalach": "Maximum Heart Rate",
#     "exang": "Exercise Induced Angina",
#     "oldpeak": "ST Depression",
#     "slope": "ST Segment Slope",
#     "ca": "Major Vessels",
#     "thal": "Thalassemia"
# }

# model = None

# # =========================
# # LOAD MODEL
# # =========================

# if os.path.exists(MODEL_PATH):
#     try:
#         model = joblib.load(MODEL_PATH)
#         print("✅ Model loaded successfully")
#     except Exception as e:
#         print("❌ Model loading failed:", e)
# else:
#     print("❌ model.pkl not found")


# # =========================
# # DATABASE
# # =========================

# def init_db():
#     conn = sqlite3.connect(DB_PATH)

#     conn.execute("""
#         CREATE TABLE IF NOT EXISTS predictions (
#             id INTEGER PRIMARY KEY AUTOINCREMENT,
#             age REAL NOT NULL,
#             sex INTEGER NOT NULL,
#             cp INTEGER NOT NULL,
#             trestbps REAL NOT NULL,
#             chol REAL NOT NULL,
#             fbs INTEGER NOT NULL,
#             restecg INTEGER NOT NULL,
#             thalach REAL NOT NULL,
#             exang INTEGER NOT NULL,
#             oldpeak REAL NOT NULL,
#             slope INTEGER NOT NULL,
#             ca INTEGER NOT NULL,
#             thal INTEGER NOT NULL,
#             prediction INTEGER NOT NULL,
#             risk_percentage REAL NOT NULL,
#             risk_level TEXT NOT NULL,
#             created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
#         )
#     """)

#     conn.commit()
#     conn.close()

#     print("✅ Database initialized")


# init_db()


# # =========================
# # SHAP
# # =========================

# def generate_explanation(X_original):

#     try:
#         if model is None:
#             return []

#         if not hasattr(model, "named_steps"):
#             return []

#         imputer = model.named_steps.get("imputer")
#         classifier = model.named_steps.get("model")

#         if imputer is None or classifier is None:
#             return []

#         X_transformed = imputer.transform(X_original)

#         explainer = shap.TreeExplainer(classifier)
#         shap_values = explainer.shap_values(X_transformed)

#         if isinstance(shap_values, list):

#             if len(shap_values) >= 2:
#                 values = np.asarray(shap_values[1])[0]
#             else:
#                 values = np.asarray(shap_values[0])[0]

#         else:

#             values_array = np.asarray(shap_values)

#             if values_array.ndim == 3:
#                 values = values_array[0, :, 1]
#             else:
#                 values = values_array[0]

#         values = np.asarray(values).reshape(-1)

#         explanations = []

#         for index, feature in enumerate(FEATURES):

#             if index >= len(values):
#                 continue

#             impact = float(values[index])

#             explanations.append({
#                 "feature": feature,
#                 "label": FEATURE_LABELS[feature],
#                 "impact": impact,
#                 "direction": (
#                     "increases risk"
#                     if impact > 0
#                     else "decreases risk"
#                 )
#             })

#         explanations.sort(
#             key=lambda item: abs(item["impact"]),
#             reverse=True
#         )

#         return explanations[:5]

#     except Exception as e:
#         print("⚠️ SHAP explanation failed:", e)
#         return []


# # =========================
# # HOME
# # =========================

# @app.route("/")
# def home():
#     return jsonify({
#         "message": "Heart Disease Prediction API is running",
#         "status": "success"
#     })


# # =========================
# # HEALTH
# # =========================

# @app.route("/health")
# def health():
#     return jsonify({
#         "status": "healthy",
#         "model_loaded": model is not None,
#         "database": os.path.exists(DB_PATH)
#     })


# # =========================
# # PREDICT
# # =========================

# @app.route("/predict", methods=["POST"])
# def predict():

#     if model is None:
#         return jsonify({
#             "error": "Model is not loaded"
#         }), 500

#     data = request.get_json()

#     if not data:
#         return jsonify({
#             "error": "No JSON data received"
#         }), 400

#     missing = [
#         feature for feature in FEATURES
#         if feature not in data
#         or data[feature] == ""
#         or data[feature] is None
#     ]

#     if missing:
#         return jsonify({
#             "error": "Missing required fields",
#             "missing_fields": missing
#         }), 400

#     try:

#         features = [
#             float(data["age"]),
#             float(data["sex"]),
#             float(data["cp"]),
#             float(data["trestbps"]),
#             float(data["chol"]),
#             float(data["fbs"]),
#             float(data["restecg"]),
#             float(data["thalach"]),
#             float(data["exang"]),
#             float(data["oldpeak"]),
#             float(data["slope"]),
#             float(data["ca"]),
#             float(data["thal"])
#         ]

#     except (TypeError, ValueError) as e:

#         return jsonify({
#             "error": "All values must be numeric",
#             "details": str(e)
#         }), 400

#     try:

#         X = np.array(features, dtype=float).reshape(1, -1)

#         prediction = int(model.predict(X)[0])

#         probabilities = model.predict_proba(X)[0]
#         classes = list(model.classes_)

#         disease_index = classes.index(1)
#         probability = float(probabilities[disease_index])

#         risk_percentage = probability * 100

#         if risk_percentage < 30:
#             risk_level = "Low"
#         elif risk_percentage < 60:
#             risk_level = "Moderate"
#         else:
#             risk_level = "High"

#         label = (
#             "Heart Disease Risk Detected"
#             if prediction == 1
#             else "Lower Heart Disease Risk"
#         )

#         explanations = generate_explanation(X)

#         # =========================
#         # SAVE PREDICTION
#         # =========================

#         conn = sqlite3.connect(DB_PATH)

#         conn.execute("""
#             INSERT INTO predictions (
#                 age, sex, cp, trestbps, chol,
#                 fbs, restecg, thalach, exang,
#                 oldpeak, slope, ca, thal,
#                 prediction, risk_percentage, risk_level
#             )
#             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
#         """, (
#             features[0],
#             features[1],
#             features[2],
#             features[3],
#             features[4],
#             features[5],
#             features[6],
#             features[7],
#             features[8],
#             features[9],
#             features[10],
#             features[11],
#             features[12],
#             prediction,
#             risk_percentage,
#             risk_level
#         ))

#         conn.commit()
#         conn.close()

#         return jsonify({
#             "success": True,
#             "prediction": prediction,
#             "label": label,
#             "probability": probability,
#             "risk_percentage": risk_percentage,
#             "risk_level": risk_level,
#             "model": "Random Forest",
#             "roc_auc": 0.9583,
#             "explanations": explanations
#         })

#     except Exception as e:

#         print("❌ Prediction failed:", e)

#         return jsonify({
#             "error": "Prediction failed",
#             "details": str(e)
#         }), 500


# # =========================
# # HISTORY
# # =========================

# @app.route("/history", methods=["GET"])
# def history():

#     try:

#         conn = sqlite3.connect(DB_PATH)
#         conn.row_factory = sqlite3.Row

#         rows = conn.execute("""
#             SELECT
#                 id,
#                 age,
#                 prediction,
#                 risk_percentage,
#                 risk_level,
#                 created_at
#             FROM predictions
#             ORDER BY id DESC
#             LIMIT 20
#         """).fetchall()

#         conn.close()

#         history_data = [dict(row) for row in rows]

#         return jsonify({
#             "success": True,
#             "history": history_data
#         })

#     except Exception as e:

#         return jsonify({
#             "error": "Unable to load prediction history",
#             "details": str(e)
#         }), 500


# # =========================
# # RUN SERVER
# # =========================

# if __name__ == "__main__":
#     app.run(
#         debug=True,
#         host="0.0.0.0",
#         port=5000
#     )




















from flask import Flask, request, jsonify
from flask_cors import CORS

import joblib
import numpy as np
import os
import sqlite3
import shap
import jwt
import os
import json
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
METRICS_PATH = os.path.join(
    BASE_DIR,
    "..",
    "frontend",
    "model_metrics.json"
)

from datetime import datetime, timedelta, timezone
from werkzeug.security import generate_password_hash, check_password_hash


app = Flask(__name__)
CORS(app)

# =========================================================
# CONFIG
# =========================================================

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "model.pkl"
)

DB_PATH = os.path.join(
    os.path.dirname(__file__),
    "predictions.db"
)

JWT_SECRET = os.getenv(
    "JWT_SECRET",
    "heart-disease-ai-secret-change-this"
)

JWT_EXPIRATION_HOURS = 24


# =========================================================
# FEATURES
# =========================================================

FEATURES = [
    "age",
    "sex",
    "cp",
    "trestbps",
    "chol",
    "fbs",
    "restecg",
    "thalach",
    "exang",
    "oldpeak",
    "slope",
    "ca",
    "thal"
]

FEATURE_LABELS = {
    "age": "Age",
    "sex": "Sex",
    "cp": "Chest Pain Type",
    "trestbps": "Resting Blood Pressure",
    "chol": "Cholesterol",
    "fbs": "Fasting Blood Sugar",
    "restecg": "Resting ECG",
    "thalach": "Maximum Heart Rate",
    "exang": "Exercise Induced Angina",
    "oldpeak": "ST Depression",
    "slope": "ST Segment Slope",
    "ca": "Major Vessels",
    "thal": "Thalassemia"
}


# =========================================================
# LOAD MODEL
# =========================================================

model = None

if os.path.exists(MODEL_PATH):
    try:
        model = joblib.load(MODEL_PATH)
        print("✅ Model loaded successfully")
    except Exception as e:
        print("❌ Model loading failed:", e)
else:
    print("❌ model.pkl not found")


# =========================================================
# DATABASE
# =========================================================

def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():

    conn = get_connection()

    # -------------------------
    # Users table
    # -------------------------

    conn.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # -------------------------
    # Predictions table
    # -------------------------

    conn.execute("""
        CREATE TABLE IF NOT EXISTS predictions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,

            user_id INTEGER,

            age REAL NOT NULL,
            sex INTEGER NOT NULL,
            cp INTEGER NOT NULL,
            trestbps REAL NOT NULL,
            chol REAL NOT NULL,
            fbs INTEGER NOT NULL,
            restecg INTEGER NOT NULL,
            thalach REAL NOT NULL,
            exang INTEGER NOT NULL,
            oldpeak REAL NOT NULL,
            slope INTEGER NOT NULL,
            ca INTEGER NOT NULL,
            thal INTEGER NOT NULL,

            prediction INTEGER NOT NULL,
            risk_percentage REAL NOT NULL,
            risk_level TEXT NOT NULL,

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY (user_id)
                REFERENCES users(id)
        )
    """)

    # -------------------------
    # Migration for old DB
    # -------------------------
    # Your old predictions table did not have user_id.
    # Add it automatically if the table already exists.

    columns = conn.execute(
        "PRAGMA table_info(predictions)"
    ).fetchall()

    column_names = [column["name"] for column in columns]

    if "user_id" not in column_names:

        conn.execute("""
            ALTER TABLE predictions
            ADD COLUMN user_id INTEGER
        """)

        print("✅ Existing predictions table upgraded")

    conn.commit()
    conn.close()

    print("✅ Database initialized")


init_db()


# =========================================================
# JWT HELPERS
# =========================================================

def create_token(user_id, name, email):

    now = datetime.now(timezone.utc)

    payload = {
        "user_id": user_id,
        "name": name,
        "email": email,
        "iat": now,
        "exp": now + timedelta(
            hours=JWT_EXPIRATION_HOURS
        )
    }

    return jwt.encode(
        payload,
        JWT_SECRET,
        algorithm="HS256"
    )


def get_current_user():

    auth_header = request.headers.get("Authorization", "")

    if not auth_header.startswith("Bearer "):
        return None

    token = auth_header.split(" ", 1)[1].strip()

    if not token:
        return None

    try:

        payload = jwt.decode(
            token,
            JWT_SECRET,
            algorithms=["HS256"]
        )

        return payload

    except jwt.ExpiredSignatureError:
        return None

    except jwt.InvalidTokenError:
        return None


# =========================================================
# REGISTER
# =========================================================

@app.route("/register", methods=["POST"])
def register():

    data = request.get_json() or {}

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if not name or not email or not password:

        return jsonify({
            "error": "Name, email and password are required"
        }), 400

    if len(password) < 6:

        return jsonify({
            "error": "Password must contain at least 6 characters"
        }), 400

    conn = get_connection()

    try:

        existing_user = conn.execute(
            "SELECT id FROM users WHERE email = ?",
            (email,)
        ).fetchone()

        if existing_user:

            return jsonify({
                "error": "An account with this email already exists"
            }), 409

        password_hash = generate_password_hash(
            password
        )

        cursor = conn.execute(
            """
            INSERT INTO users (
                name,
                email,
                password
            )
            VALUES (?, ?, ?)
            """,
            (
                name,
                email,
                password_hash
            )
        )

        conn.commit()

        user_id = cursor.lastrowid

        token = create_token(
            user_id,
            name,
            email
        )

        return jsonify({
            "success": True,
            "message": "Registration successful",
            "token": token,
            "user": {
                "id": user_id,
                "name": name,
                "email": email
            }
        }), 201

    except sqlite3.IntegrityError:

        return jsonify({
            "error": "Email is already registered"
        }), 409

    except Exception as e:

        return jsonify({
            "error": "Registration failed",
            "details": str(e)
        }), 500

    finally:

        conn.close()


# =========================================================
# LOGIN
# =========================================================

@app.route("/login", methods=["POST"])
def login():

    data = request.get_json() or {}

    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if not email or not password:

        return jsonify({
            "error": "Email and password are required"
        }), 400

    conn = get_connection()

    try:

        user = conn.execute(
            """
            SELECT
                id,
                name,
                email,
                password
            FROM users
            WHERE email = ?
            """,
            (email,)
        ).fetchone()

        if not user:

            return jsonify({
                "error": "Invalid email or password"
            }), 401

        if not check_password_hash(
            user["password"],
            password
        ):

            return jsonify({
                "error": "Invalid email or password"
            }), 401

        token = create_token(
            user["id"],
            user["name"],
            user["email"]
        )

        return jsonify({
            "success": True,
            "message": "Login successful",
            "token": token,
            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"]
            }
        })

    except Exception as e:

        return jsonify({
            "error": "Login failed",
            "details": str(e)
        }), 500

    finally:

        conn.close()


# =========================================================
# CURRENT USER
# =========================================================

@app.route("/me", methods=["GET"])
def me():

    user = get_current_user()

    if not user:

        return jsonify({
            "authenticated": False
        }), 401

    return jsonify({
        "authenticated": True,
        "user": {
            "id": user["user_id"],
            "name": user["name"],
            "email": user["email"]
        }
    })


# =========================================================
# HOME
# =========================================================

@app.route("/")
def home():

    return jsonify({
        "message": "Heart Disease Prediction API is running",
        "status": "success"
    })


# =========================================================
# HEALTH
# =========================================================

@app.route("/health")
def health():

    return jsonify({
        "status": "healthy",
        "model_loaded": model is not None,
        "database": os.path.exists(DB_PATH)
    })













@app.route("/model-metrics", methods=["GET"])
def model_metrics():

    try:

        if not os.path.exists(METRICS_PATH):

            return jsonify({
                "error": "Model metrics file not found. Run train_model.py first."
            }), 404


        with open(
            METRICS_PATH,
            "r",
            encoding="utf-8"
        ) as file:

            data = json.load(file)


        return jsonify(data), 200


    except Exception as e:

        print("Model metrics error:", str(e))

        return jsonify({
            "error": "Could not load model metrics"
        }), 500

# =========================================================
# SHAP
# =========================================================

def generate_explanation(X_original):

    try:

        if model is None:
            return []

        if not hasattr(model, "named_steps"):
            return []

        imputer = model.named_steps.get("imputer")
        classifier = model.named_steps.get("model")

        if imputer is None or classifier is None:
            return []

        X_transformed = imputer.transform(
            X_original
        )

        explainer = shap.TreeExplainer(
            classifier
        )

        shap_values = explainer.shap_values(
            X_transformed
        )

        if isinstance(shap_values, list):

            if len(shap_values) >= 2:
                values = np.asarray(
                    shap_values[1]
                )[0]
            else:
                values = np.asarray(
                    shap_values[0]
                )[0]

        else:

            values_array = np.asarray(
                shap_values
            )

            if values_array.ndim == 3:

                values = values_array[
                    0, :, 1
                ]

            else:

                values = values_array[0]

        values = np.asarray(
            values
        ).reshape(-1)

        explanations = []

        for index, feature in enumerate(FEATURES):

            if index >= len(values):
                continue

            impact = float(values[index])

            explanations.append({
                "feature": feature,
                "label": FEATURE_LABELS[feature],
                "impact": impact,
                "direction": (
                    "increases risk"
                    if impact > 0
                    else "decreases risk"
                )
            })

        explanations.sort(
            key=lambda item: abs(item["impact"]),
            reverse=True
        )

        return explanations[:5]

    except Exception as e:

        print(
            "⚠️ SHAP explanation failed:",
            e
        )

        return []


# =========================================================
# PREDICT
# =========================================================

@app.route("/predict", methods=["POST"])
def predict():

    if model is None:

        return jsonify({
            "error": "Model is not loaded"
        }), 500

    # Require login for predictions
    user = get_current_user()

    if not user:

        return jsonify({
            "error": "Please login before making a prediction"
        }), 401

    data = request.get_json() or {}

    missing = [
        feature
        for feature in FEATURES
        if feature not in data
        or data[feature] == ""
        or data[feature] is None
    ]

    if missing:

        return jsonify({
            "error": "Missing required fields",
            "missing_fields": missing
        }), 400

    try:

        features = [
            float(data["age"]),
            float(data["sex"]),
            float(data["cp"]),
            float(data["trestbps"]),
            float(data["chol"]),
            float(data["fbs"]),
            float(data["restecg"]),
            float(data["thalach"]),
            float(data["exang"]),
            float(data["oldpeak"]),
            float(data["slope"]),
            float(data["ca"]),
            float(data["thal"])
        ]

    except (TypeError, ValueError) as e:

        return jsonify({
            "error": "All values must be numeric",
            "details": str(e)
        }), 400

    try:

        X = np.array(
            features,
            dtype=float
        ).reshape(1, -1)

        # Prediction
        prediction = int(
            model.predict(X)[0]
        )

        # Probability of class 1
        probabilities = model.predict_proba(X)[0]

        classes = list(
            model.classes_
        )

        disease_index = classes.index(1)

        probability = float(
            probabilities[disease_index]
        )

        risk_percentage = probability * 100

        if risk_percentage < 30:
            risk_level = "Low"

        elif risk_percentage < 60:
            risk_level = "Moderate"

        else:
            risk_level = "High"

        label = (
            "Heart Disease Risk Detected"
            if prediction == 1
            else "Lower Heart Disease Risk"
        )

        explanations = generate_explanation(
            X
        )

        # =====================================================
        # SAVE PREDICTION FOR LOGGED-IN USER
        # =====================================================

        conn = get_connection()

        conn.execute(
            """
            INSERT INTO predictions (
                user_id,
                age,
                sex,
                cp,
                trestbps,
                chol,
                fbs,
                restecg,
                thalach,
                exang,
                oldpeak,
                slope,
                ca,
                thal,
                prediction,
                risk_percentage,
                risk_level
            )
            VALUES (
                ?, ?, ?, ?, ?, ?, ?, ?, ?,
                ?, ?, ?, ?, ?, ?, ?, ?
            )
            """,
            (
                user["user_id"],
                features[0],
                features[1],
                features[2],
                features[3],
                features[4],
                features[5],
                features[6],
                features[7],
                features[8],
                features[9],
                features[10],
                features[11],
                features[12],
                prediction,
                risk_percentage,
                risk_level
            )
        )

        conn.commit()
        conn.close()

        return jsonify({

            "success": True,

            "prediction": prediction,

            "label": label,

            "probability": probability,

            "risk_percentage": risk_percentage,

            "risk_level": risk_level,

            "model": "Random Forest",

            "roc_auc": 0.9583,

            "explanations": explanations

        })

    except Exception as e:

        print(
            "❌ Prediction failed:",
            e
        )

        return jsonify({
            "error": "Prediction failed",
            "details": str(e)
        }), 500


# =========================================================
# USER HISTORY
# =========================================================

@app.route("/history", methods=["GET"])
def history():

    user = get_current_user()

    if not user:

        return jsonify({
            "error": "Please login to view prediction history"
        }), 401

    try:

        conn = get_connection()

        rows = conn.execute(
            """
            SELECT
                id,
                age,
                prediction,
                risk_percentage,
                risk_level,
                created_at
            FROM predictions
            WHERE user_id = ?
            ORDER BY id DESC
            LIMIT 20
            """,
            (user["user_id"],)
        ).fetchall()

        conn.close()

        history_data = [
            dict(row)
            for row in rows
        ]

        return jsonify({
            "success": True,
            "history": history_data
        })

    except Exception as e:

        return jsonify({
            "error": "Unable to load prediction history",
            "details": str(e)
        }), 500
















# =========================================================
# USER ANALYTICS
# =========================================================

@app.route("/analytics", methods=["GET"])
def analytics():

    user = get_current_user()

    if not user:
        return jsonify({
            "error": "Please login to view analytics"
        }), 401

    try:
        conn = get_connection()

        stats = conn.execute("""
            SELECT
                COUNT(*) AS total,
                SUM(
                    CASE
                        WHEN risk_level = 'High'
                        THEN 1 ELSE 0
                    END
                ) AS high,
                SUM(
                    CASE
                        WHEN risk_level = 'Moderate'
                        THEN 1 ELSE 0
                    END
                ) AS moderate,
                SUM(
                    CASE
                        WHEN risk_level = 'Low'
                        THEN 1 ELSE 0
                    END
                ) AS low,
                COALESCE(
                    AVG(risk_percentage),
                    0
                ) AS average_risk
            FROM predictions
            WHERE user_id = ?
        """, (user["user_id"],)).fetchone()

        conn.close()

        return jsonify({
            "success": True,
            "analytics": {
                "total": int(stats["total"] or 0),
                "high": int(stats["high"] or 0),
                "moderate": int(stats["moderate"] or 0),
                "low": int(stats["low"] or 0),
                "average_risk": round(
                    float(stats["average_risk"] or 0),
                    1
                )
            }
        })

    except Exception as e:

        return jsonify({
            "error": "Unable to load analytics",
            "details": str(e)
        }), 500
# =========================================================
# RUN
# =========================================================

if __name__ == "__main__":

    app.run(
        debug=True,
        host="0.0.0.0",
        port=5000
    )