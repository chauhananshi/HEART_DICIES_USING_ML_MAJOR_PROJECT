# # # backend/train_model.py
# # import pandas as pd
# # from sklearn.model_selection import train_test_split
# # from sklearn.ensemble import RandomForestClassifier
# # import joblib
# # import os

# # # Example: expect a CSV with columns matching features:
# # # ['age','sex','cp','trestbps','chol','fbs','restecg','thalach','exang','target']
# # DATA_CSV = "heart.csv"  # change to your dataset path

# # if not os.path.exists(DATA_CSV):
# #     raise FileNotFoundError(f"{DATA_CSV} not found. Put your dataset here or use your notebook to create model.pkl")

# # df = pd.read_csv(DATA_CSV)
# # X = df[['age','sex','cp','trestbps','chol','fbs','restecg','thalach','exang']]
# # y = df['target']

# # X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# # model = RandomForestClassifier(n_estimators=100, random_state=42)
# # model.fit(X_train, y_train)

# # print("Train score:", model.score(X_train, y_train))
# # print("Test score:", model.score(X_test, y_test))

# # joblib.dump(model, "model.pkl")
# # print("Saved model to model.pkl")




# import pandas as pd
# from sklearn.ensemble import RandomForestClassifier
# import joblib

# # Simple sample dataset (Heart Disease)
# data = {
#     "age":[52,54,63,44,55,60,50,41,62,58,57,45],
#     "sex":[1,0,1,1,1,0,0,1,1,0,1,0],
#     "cp":[0,1,2,1,2,1,0,1,1,0,1,2],
#     "trestbps":[130,140,145,120,130,135,128,124,138,136,142,129],
#     "chol":[250,260,240,200,220,230,210,190,260,250,240,220],
#     "fbs":[0,0,0,1,0,0,1,0,0,0,0,0],
#     "restecg":[1,0,1,1,0,1,0,1,1,0,1,1],
#     "thalach":[160,155,150,170,180,175,165,172,158,159,160,161],
#     "exang":[0,1,0,0,1,1,0,0,1,1,0,0],
#     "target":[1,0,1,0,1,1,0,0,1,1,0,0]
# }

# df = pd.DataFrame(data)

# X = df[['age','sex','cp','trestbps','chol','fbs','restecg','thalach','exang']]
# y = df['target']

# model = RandomForestClassifier()
# model.fit(X, y)

# joblib.dump(model, "model.pkl")
# print("✔ model.pkl created successfully!")


























# import pandas as pd
# import joblib

# from sklearn.model_selection import train_test_split
# from sklearn.pipeline import Pipeline
# from sklearn.impute import SimpleImputer
# from sklearn.preprocessing import StandardScaler
# from sklearn.linear_model import LogisticRegression
# from sklearn.ensemble import RandomForestClassifier
# from sklearn.svm import SVC

# from sklearn.metrics import (
#     accuracy_score,
#     precision_score,
#     recall_score,
#     f1_score,
#     roc_auc_score,
#     classification_report,
# )

# DATA_PATH = "processed.cleveland.data"
# MODEL_PATH = "model.pkl"


# # UCI Cleveland dataset column names
# columns = [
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
#     "thal",
#     "target",
# ]


# print("Loading dataset...")

# df = pd.read_csv(
#     DATA_PATH,
#     header=None,
#     names=columns,
#     na_values="?"
# )

# print(f"Dataset loaded: {df.shape[0]} rows, {df.shape[1]} columns")

# # Convert all columns to numeric
# for column in columns:
#     df[column] = pd.to_numeric(df[column], errors="coerce")

# # Convert target:
# # 0 = no disease
# # 1,2,3,4 = disease
# df["target"] = (df["target"] > 0).astype(int)

# X = df.drop("target", axis=1)
# y = df["target"]

# print("\nMissing values:")
# print(X.isnull().sum())

# # Train/test split
# X_train, X_test, y_train, y_test = train_test_split(
#     X,
#     y,
#     test_size=0.20,
#     random_state=42,
#     stratify=y
# )

# models = {
#     "Logistic Regression": Pipeline([
#         ("imputer", SimpleImputer(strategy="median")),
#         ("scaler", StandardScaler()),
#         ("model", LogisticRegression(max_iter=2000))
#     ]),

#     "Random Forest": Pipeline([
#         ("imputer", SimpleImputer(strategy="median")),
#         ("model", RandomForestClassifier(
#             n_estimators=300,
#             random_state=42,
#             class_weight="balanced"
#         ))
#     ]),

#     "SVM": Pipeline([
#         ("imputer", SimpleImputer(strategy="median")),
#         ("scaler", StandardScaler()),
#         ("model", SVC(
#             probability=True,
#             random_state=42,
#             class_weight="balanced"
#         ))
#     ])
# }


# best_model = None
# best_model_name = None
# best_auc = 0


# print("\n========== MODEL COMPARISON ==========")

# for name, model in models.items():

#     model.fit(X_train, y_train)

#     predictions = model.predict(X_test)
#     probabilities = model.predict_proba(X_test)[:, 1]

#     accuracy = accuracy_score(y_test, predictions)
#     precision = precision_score(y_test, predictions, zero_division=0)
#     recall = recall_score(y_test, predictions, zero_division=0)
#     f1 = f1_score(y_test, predictions, zero_division=0)
#     auc = roc_auc_score(y_test, probabilities)

#     print(f"\n{name}")
#     print(f"Accuracy : {accuracy:.4f}")
#     print(f"Precision: {precision:.4f}")
#     print(f"Recall   : {recall:.4f}")
#     print(f"F1 Score : {f1:.4f}")
#     print(f"ROC-AUC  : {auc:.4f}")

#     if auc > best_auc:
#         best_auc = auc
#         best_model = model
#         best_model_name = name


# print("\n======================================")
# print(f"BEST MODEL: {best_model_name}")
# print(f"BEST ROC-AUC: {best_auc:.4f}")
# print("======================================")

# # Save best model
# joblib.dump(best_model, MODEL_PATH)

# print(f"\n✅ Model saved successfully as: {MODEL_PATH}")















import os
import json
import joblib
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    confusion_matrix
)


# =========================================================
# PATHS
# =========================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DATA_PATH = os.path.join(
    BASE_DIR,
    "processed.cleveland.data"
)

MODEL_PATH = os.path.join(
    BASE_DIR,
    "model.pkl"
)

FRONTEND_DIR = os.path.join(
    BASE_DIR,
    "..",
    "frontend"
)

METRICS_PATH = os.path.join(
    FRONTEND_DIR,
    "model_metrics.json"
)

CONFUSION_MATRIX_PATH = os.path.join(
    FRONTEND_DIR,
    "confusion_matrix.png"
)


# =========================================================
# DATASET COLUMNS
# =========================================================

columns = [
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
    "thal",
    "target"
]


print("Loading dataset...")

df = pd.read_csv(
    DATA_PATH,
    header=None,
    names=columns,
    na_values="?"
)


print(
    f"Dataset loaded: "
    f"{df.shape[0]} rows, "
    f"{df.shape[1]} columns"
)


# =========================================================
# DATA PREPROCESSING
# =========================================================

for column in columns:

    df[column] = pd.to_numeric(
        df[column],
        errors="coerce"
    )


# UCI target:
# 0 = no disease
# 1-4 = disease
df["target"] = (
    df["target"] > 0
).astype(int)


X = df.drop(
    "target",
    axis=1
)

y = df["target"]


print("\nMissing values:")
print(X.isnull().sum())


# =========================================================
# TRAIN TEST SPLIT
# =========================================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)


# =========================================================
# MODELS
# =========================================================

models = {

    "Logistic Regression": Pipeline([
        (
            "imputer",
            SimpleImputer(
                strategy="median"
            )
        ),

        (
            "scaler",
            StandardScaler()
        ),

        (
            "model",
            LogisticRegression(
                max_iter=2000
            )
        )
    ]),


    "Random Forest": Pipeline([
        (
            "imputer",
            SimpleImputer(
                strategy="median"
            )
        ),

        (
            "model",
            RandomForestClassifier(
                n_estimators=300,
                random_state=42,
                class_weight="balanced"
            )
        )
    ]),


    "SVM": Pipeline([
        (
            "imputer",
            SimpleImputer(
                strategy="median"
            )
        ),

        (
            "scaler",
            StandardScaler()
        ),

        (
            "model",
            SVC(
                probability=True,
                random_state=42,
                class_weight="balanced"
            )
        )
    ])
}


# =========================================================
# MODEL TRAINING
# =========================================================

results = {}

best_model = None
best_model_name = None
best_auc = -1

best_predictions = None
best_y_test = None


print("\n========== MODEL COMPARISON ==========")


for name, model in models.items():

    print(f"\nTraining {name}...")

    model.fit(
        X_train,
        y_train
    )


    predictions = model.predict(
        X_test
    )


    probabilities = model.predict_proba(
        X_test
    )[:, 1]


    accuracy = accuracy_score(
        y_test,
        predictions
    )

    precision = precision_score(
        y_test,
        predictions,
        zero_division=0
    )

    recall = recall_score(
        y_test,
        predictions,
        zero_division=0
    )

    f1 = f1_score(
        y_test,
        predictions,
        zero_division=0
    )

    auc = roc_auc_score(
        y_test,
        probabilities
    )


    results[name] = {

        "accuracy": round(
            float(accuracy),
            4
        ),

        "precision": round(
            float(precision),
            4
        ),

        "recall": round(
            float(recall),
            4
        ),

        "f1_score": round(
            float(f1),
            4
        ),

        "roc_auc": round(
            float(auc),
            4
        )
    }


    print(
        f"{name}\n"
        f"Accuracy : {accuracy:.4f}\n"
        f"Precision: {precision:.4f}\n"
        f"Recall   : {recall:.4f}\n"
        f"F1 Score : {f1:.4f}\n"
        f"ROC-AUC  : {auc:.4f}"
    )


    if auc > best_auc:

        best_auc = auc

        best_model = model

        best_model_name = name

        best_predictions = predictions

        best_y_test = y_test


# =========================================================
# CONFUSION MATRIX
# =========================================================

cm = confusion_matrix(
    best_y_test,
    best_predictions
)


tn, fp, fn, tp = cm.ravel()


print("\n======================================")

print(
    f"BEST MODEL: {best_model_name}"
)

print(
    f"BEST ROC-AUC: {best_auc:.4f}"
)

print("======================================")


print("\nConfusion Matrix:")
print(cm)


# =========================================================
# SAVE BEST MODEL
# =========================================================

joblib.dump(
    best_model,
    MODEL_PATH
)


print(
    f"\n✅ Model saved successfully: "
    f"{MODEL_PATH}"
)


# =========================================================
# SAVE METRICS JSON
# =========================================================

best_metrics = results[
    best_model_name
]


metrics_data = {

    "dataset": {

        "name":
            "UCI Heart Disease - Cleveland",

        "total_records":
            int(df.shape[0]),

        "features":
            13,

        "test_size":
            0.20,

        "random_state":
            42

    },


    "best_model":
        best_model_name,


    "metrics":
        best_metrics,


    "model_comparison":
        results,


    "confusion_matrix": {

        "true_negative":
            int(tn),

        "false_positive":
            int(fp),

        "false_negative":
            int(fn),

        "true_positive":
            int(tp)
    }

}


os.makedirs(
    FRONTEND_DIR,
    exist_ok=True
)


with open(
    METRICS_PATH,
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        metrics_data,
        file,
        indent=4
    )


print(
    f"✅ Metrics saved: "
    f"{METRICS_PATH}"
)


# =========================================================
# CONFUSION MATRIX IMAGE
# =========================================================

plt.figure(
    figsize=(5, 4)
)

plt.imshow(cm)

plt.title(
    "Random Forest Confusion Matrix"
)

plt.xlabel(
    "Predicted Label"
)

plt.ylabel(
    "Actual Label"
)

plt.xticks(
    [0, 1],
    ["No Disease", "Disease"]
)

plt.yticks(
    [0, 1],
    ["No Disease", "Disease"]
)


for i in range(2):

    for j in range(2):

        plt.text(
            j,
            i,
            str(cm[i, j]),
            ha="center",
            va="center"
        )


plt.tight_layout()

plt.savefig(
    CONFUSION_MATRIX_PATH,
    dpi=150
)

plt.close()


print(
    f"✅ Confusion matrix saved: "
    f"{CONFUSION_MATRIX_PATH}"
)


print("\n✅ MODEL EVALUATION COMPLETE")